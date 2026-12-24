"""Makes every spoken clip in the app, and keeps only takes that pass a check.

Single words: several takes are recorded, the pitch of each is measured, and the
take closest to the textbook tone wins. A word whose takes all miss is left out.
Phrases: a speech recogniser writes down what it hears, and that must match.

Single syllables among the phrases can have a second go with --only retry, longer lines with --only again.
Lines still silent can be offered to other voices with --only others (see fallback_voices.json).

Usage: python tools/audio/generate.py --dialect south [--only words|phrases|retry]
Needs ffmpeg and tools/audio/requirements.txt.
"""

import argparse
import difflib
import json
import re
import subprocess
import tempfile
import unicodedata
from pathlib import Path

import numpy as np
import parselmouth
import soundfile as sf
from vieneu import Vieneu

ROOT = Path(__file__).resolve().parents[2]
DATA = ROOT / "src/content/data"
OUT = ROOT / "public/audio"
REPORTS = ROOT / "tools/audio/reports"
RATE = 48_000
WORD_TAKES = 10
PHRASE_TAKES = 2
PHRASE_MATCH = 0.8
AGAIN_ROUNDS = 2
MARKS = {"\u0300": "huyen", "\u0301": "sac", "\u0309": "hoi", "\u0303": "nga", "\u0323": "nang"}


def load(name):
    return json.loads((DATA / f"{name}.json").read_text("utf8"))


def tone_of(word):
    return next((MARKS[c] for c in unicodedata.normalize("NFD", word) if c in MARKS), "ngang")


def contour(wave):
    """Pitch in semitones at ten even steps, without the unsteady first and last moments."""
    pitch = parselmouth.Sound(wave.astype(float), RATE).to_pitch_ac(
        time_step=0.01, pitch_floor=65, pitch_ceiling=500
    ).selected_array["frequency"]
    voiced = pitch[pitch > 0]
    if len(voiced) < 9:
        return None, 0.0
    voiced = voiced[1:-1]
    steps = np.interp(np.linspace(0, len(voiced) - 1, 10), np.arange(len(voiced)), voiced)
    return 12 * np.log2(steps), len(voiced) / 100


def tone_score(tone, dialect, st, seconds, middle):
    """0 to 1. How well a measured contour fits the tone; 0 means it breaks a hard rule."""
    st = st - middle
    start, end, low = st[:2].mean(), st[-2:].mean(), st.min()
    change, rise, drop = end - start, end - low, start - low
    dip_inside = 2 <= int(st.argmin()) <= 7
    near = lambda value, target, width: float(np.exp(-(((value - target) / width) ** 2)))
    if tone == "ngang":
        return near(change, 0, 2) * near(np.ptp(st), 0.8, 2.5) if abs(change) < 2 and np.ptp(st) < 3 else 0
    if tone == "huyen":
        return near(change, -4, 2.5) if change < -1.5 and rise < 1 else 0
    if tone == "sac":
        return near(change, 6, 4) * near(drop, 0.3, 2) if change > 2.5 and drop < 2.5 else 0
    if tone == "hoi" and dialect == "north":
        return near(drop, 5, 3) if drop > 2.5 and change < 0 else 0
    if tone == "nga" and dialect == "north":
        return near(change, 6, 4) if change > 2.5 else 0
    if tone in ("hoi", "nga"):
        return near(drop, 2.5, 2) * near(rise, 6, 4) if dip_inside and drop > 1 and rise > 2 else 0
    if dialect == "north":
        return near(seconds, 0.2, 0.12) * near(change, -2.5, 3) if change < -0.5 and seconds < 0.32 else 0
    return near(drop, 3.5, 2) * near(rise, 1, 1.5) if drop > 1.5 and rise < 2.5 and end < start else 0


def save(wave, path):
    """Trim silence, even out loudness, and leave a short pad so nothing clicks."""
    path.parent.mkdir(parents=True, exist_ok=True)
    loud = np.abs(wave) > 0.012 * np.abs(wave).max()
    first, last = int(loud.argmax()), len(loud) - int(loud[::-1].argmax())
    wave = wave[max(0, first - int(0.03 * RATE)) : last + int(0.06 * RATE)].astype(float)
    fade = int(0.008 * RATE)
    wave[:fade] *= np.linspace(0, 1, fade)
    wave[-fade:] *= np.linspace(1, 0, fade)
    speech = wave[np.abs(wave) > 0.05 * np.abs(wave).max()]
    wave *= 0.11 / np.sqrt((speech**2).mean())
    wave = np.tanh(wave / 0.9) * 0.9
    wave = np.concatenate([np.zeros(int(0.03 * RATE)), wave, np.zeros(int(0.05 * RATE))])
    with tempfile.NamedTemporaryFile(suffix=".wav") as tmp:
        sf.write(tmp.name, wave, RATE)
        subprocess.run(
            ["ffmpeg", "-y", "-loglevel", "error", "-i", tmp.name, "-ac", "1", "-ar", "44100", "-b:a", "64k", str(path)],
            check=True,
        )
    return round(len(wave) / RATE * 1000)


def plain(text):
    return " ".join(re.findall(r"\w+", unicodedata.normalize("NFC", text).lower()))


DIGITS = ["không", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín"]


def number_words(n, south):
    """A number the recogniser wrote in figures, back in words."""
    if n >= 1000:
        rest = n % 1000
        head = f"{number_words(n // 1000, south)} {'ngàn' if south else 'nghìn'}"
        return head if not rest else f"{head} {'không trăm ' if rest < 100 else ''}{number_words(rest, south)}"
    if n >= 100:
        rest = n % 100
        head = f"{DIGITS[n // 100]} trăm"
        if not rest:
            return head
        return f"{head} {('lẻ ' if south else 'linh ') + DIGITS[rest] if rest < 10 else number_words(rest, south)}"
    if n < 10:
        return DIGITS[n]
    tens, unit = divmod(n, 10)
    head = "mười" if tens == 1 else f"{DIGITS[tens]} mươi"
    if not unit:
        return head
    last = "lăm" if unit == 5 else "mốt" if unit == 1 and tens > 1 else DIGITS[unit]
    return f"{head} {last}"


def likeness(text, heard):
    """How close what was heard is to the line, with figures read out either way."""
    spellings = [re.sub(r"\d{1,6}", lambda m: number_words(int(m[0]), south), heard) for south in (False, True)]
    return max(difflib.SequenceMatcher(None, plain(text), plain(s)).ratio() for s in [heard, *spellings])


def record_words(tts, voices, shard):
    words = load("words")
    report = {}
    for dialect, speaker, name in voices:
        takes = {}
        for word in words:
            takes[word["id"]] = []
            print(dialect, speaker, word["id"], flush=True)
            for _ in range(WORD_TAKES):
                wave = np.asarray(tts.infer(f"{word['text']}.", voice=name, temperature=0.7)).squeeze()
                st, seconds = contour(wave)
                if st is not None:
                    takes[word["id"]].append((wave, st, seconds))
        middle = np.median(np.concatenate([st for group in takes.values() for _, st, _ in group]))
        for word in words:
            tone = tone_of(word["text"])
            scored = [(tone_score(tone, dialect, st, sec, middle), i) for i, (_, st, sec) in enumerate(takes[word["id"]])]
            score, best = max(scored, default=(0, 0))
            key = f"{dialect}/{speaker}/{word['id']}"
            if score < 0.2:
                report[key] = {"score": round(score, 2), "kept": False}
                continue
            wave, st, _ = takes[word["id"]][best]
            ms = save(wave, OUT / f"{key}.mp3")
            report[key] = {"score": round(score, 2), "kept": True, "ms": ms, "pitch": [round(float(x), 1) for x in st - middle]}
    write_report(f"words-{shard}", report)


def spoken_lines(dialect):
    """Every line that is spoken whole, as (speaker, clip id, text)."""
    for lesson in load("lessons-a0") + load("lessons-a1") + load("lessons-a2") + load("lessons-b1") + load("lessons-b2") + load("lessons-c1") + load("lessons-c2"):
        for w in lesson["words"]:
            yield "f", w["id"], w["south"] if dialect == "south" and "south" in w else w["text"]
        for build in lesson["builds"]:
            yield "f", build["id"], " ".join(build["parts"])
    for test in load("tests-a0") + load("tests-a1") + load("tests-a2") + load("tests-b1") + load("tests-b2") + load("tests-c1") + load("tests-c2"):
        for turn in test["turns"]:
            yield "f", turn["id"], turn["vi"]
    for number in load("numbers"):
        yield "f", f"number-{number['n']}", number[dialect]
    for index, face in enumerate(["bầu", "cua", "tôm", "cá", "gà", "nai"]):
        yield "f", f"baucua-{index}", face
    for line in load("spoken"):
        yield "f", line["id"], line[dialect]
    for p in load("phrases"):
        yield "f", p["id"], p[dialect]
    for p in load("proverbs"):
        yield "f", f"proverb-{p['id']}", p["text"]
    for story in load("stories"):
        for w in story["words"]:
            yield "f", w["id"], w["text"]
    for w in load("vocab")["words"]:
        yield "f", w["id"], w["south"] if dialect == "south" and "south" in w else w["text"]
    for group in ("sentences", "readings"):
        items = load(group) if group == "sentences" else [s for r in load(group) for s in r["sentences"]]
        for item in items:
            yield "f", item["id"], " ".join(p["vi"] for p in item["parts"])
    for episode in load("episodes"):
        for line in episode["lines"]:
            yield line["speaker"], line["id"], line["vi"]
    for scene in load("talk"):
        answer = "m" if scene["speaker"] == "f" else "f"
        for turn in scene["turns"]:
            yield scene["speaker"], turn["id"], turn["vi"]
            yield answer, turn["replies"][0]["id"], turn["replies"][0]["vi"]


def record_phrases(tts, voices, shard, only_missing, again=False):
    from faster_whisper import WhisperModel

    listener = WhisperModel("small", device="cpu", compute_type="int8", cpu_threads=2)
    have = set(json.loads((DATA / "clips.json").read_text("utf8")))
    names = {speaker: name for _, speaker, name in voices}
    dialect = shard
    path = REPORTS / f"phrases-{shard}.json"
    tried = set(json.loads(path.read_text("utf8"))) if only_missing and path.exists() else set()
    report = {}
    old = json.loads(path.read_text("utf8")) if again else {}
    # A second go at longer lines that failed, those heard with figures first.
    lines = list(spoken_lines(dialect))
    if again:
        lines = [line for line in lines if (e := old.get(f"{dialect}/{line[0]}/{line[1]}")) and not e["kept"] and int(e.get("again", 0)) < AGAIN_ROUNDS and len(plain(e["text"]).split()) > 1]
        lines.sort(key=lambda line: not re.search(r"\d", old[f"{dialect}/{line[0]}/{line[1]}"]["heard"]))
    for speaker, clip, text in lines:
        key = f"{dialect}/{speaker}/{clip}"
        if speaker not in names or (only_missing and (key in have or key in tried)):
            continue
        print(key, flush=True)
        best = (-1.0, None, "")
        for _ in range(PHRASE_TAKES):
            wave = np.asarray(tts.infer(text, voice=names[speaker], temperature=0.6)).squeeze()
            heard16 = parselmouth.Sound(wave.astype(float), RATE).resample(16_000).values[0].astype(np.float32)
            heard = " ".join(s.text for s in listener.transcribe(heard16, language="vi", beam_size=5)[0]).strip()
            match = likeness(text, heard)
            if match > best[0]:
                best = (match, wave, heard)
            if match == 1:
                break
        match, wave, heard = best
        report[key] = {"score": round(match, 2), "kept": match >= PHRASE_MATCH, "text": text, "heard": heard}
        if again:
            report[key]["again"] = int(old[key].get("again", 0)) + 1
        if match >= PHRASE_MATCH:
            report[key]["ms"] = save(wave, OUT / f"{key}.mp3")
        if len(report) % 5 == 0:
            write_report(f"phrases-{shard}", report)
    write_report(f"phrases-{shard}", report)


def toneless(text):
    """The letters without tone marks, keeping the marks that make a different letter."""
    split = unicodedata.normalize("NFD", plain(text))
    return unicodedata.normalize("NFC", "".join(c for c in split if c not in MARKS))


def retry_words(tts, voices, shard):
    """A second check for single syllables, which the recogniser often gets wrong in tone only.

    A take is kept when the recogniser hears the right letters and the measured pitch fits the tone."""
    from faster_whisper import WhisperModel

    listener = WhisperModel("small", device="cpu", compute_type="int8", cpu_threads=2)
    names = {speaker: name for _, speaker, name in voices}
    path = REPORTS / f"phrases-{shard}.json"
    failed = {
        key: entry
        for key, entry in json.loads(path.read_text("utf8")).items()
        if not entry["kept"] and "retried" not in entry and len(plain(entry["text"]).split()) == 1
    }
    report, heard_pitch = {}, []
    for key, entry in failed.items():
        speaker = key.split("/")[1]
        if speaker not in names:
            continue
        print(key, flush=True)
        best = (0.0, None)
        for _ in range(WORD_TAKES // 2):
            wave = np.asarray(tts.infer(f"{entry['text']}.", voice=names[speaker], temperature=0.7)).squeeze()
            st, seconds = contour(wave)
            if st is None:
                continue
            heard_pitch.append(st)
            score = tone_score(tone_of(entry["text"]), shard, st, seconds, np.median(heard_pitch))
            if score < 0.4 or score <= best[0]:
                continue
            heard16 = parselmouth.Sound(wave.astype(float), RATE).resample(16_000).values[0].astype(np.float32)
            heard = " ".join(s.text for s in listener.transcribe(heard16, language="vi", beam_size=5)[0])
            if toneless(heard) == toneless(entry["text"]):
                best = (score, wave)
        score, wave = best
        report[key] = entry | {"retried": True, "tone": round(score, 2)}
        if wave is not None:
            report[key] |= {"kept": True, "ms": save(wave, OUT / f"{key}.mp3")}
        if len(report) % 5 == 0:
            write_report(f"phrases-{shard}", report)
    write_report(f"phrases-{shard}", report)


def piper_voice(model):
    """A voice from a different model, at the app's sample rate."""
    from piper import PiperVoice

    voice = PiperVoice.load(ROOT / "tools/audio/models" / f"{model}.onnx")

    def say(text):
        chunks = list(voice.synthesize(text))
        wave = np.concatenate([chunk.audio_float_array for chunk in chunks])
        return parselmouth.Sound(wave.astype(float), chunks[0].sample_rate).resample(RATE).values[0]

    return say


def other_voices(tts, shard):
    """Lines the usual speaker never got right are offered to other speakers, and another model, in turn.

    The bar is the same: the recogniser must hear the line, or for a single syllable
    hear its letters while the measured pitch fits the tone."""
    from faster_whisper import WhisperModel

    listener = WhisperModel("small", device="cpu", compute_type="int8", cpu_threads=2)
    fallbacks = json.loads((ROOT / "tools/audio/fallback_voices.json").read_text("utf8"))[shard]
    path = REPORTS / f"phrases-{shard}.json"
    old = json.loads(path.read_text("utf8"))
    lines = [(s, c, t) for s, c, t in spoken_lines(shard) if (e := old.get(f"{shard}/{s}/{c}")) and not e["kept"] and "others" not in e]
    pipers, pitches, report = {}, {}, {}
    for speaker, clip, text in lines:
        key = f"{shard}/{speaker}/{clip}"
        print(key, flush=True)
        single = len(plain(text).split()) == 1
        entry = old[key] | {"others": True}
        for name in fallbacks[speaker]:
            if name.startswith("piper:"):
                if name not in pipers:
                    pipers[name] = piper_voice(name.removeprefix("piper:"))
                wave = pipers[name](f"{text}." if single else text)
            else:
                wave = np.asarray(tts.infer(f"{text}." if single else text, voice=name, temperature=0.6)).squeeze()
            heard16 = parselmouth.Sound(wave.astype(float), RATE).resample(16_000).values[0].astype(np.float32)
            heard = " ".join(s.text for s in listener.transcribe(heard16, language="vi", beam_size=5)[0]).strip()
            match = likeness(text, heard)
            tone = 0.0
            if single:
                st, seconds = contour(wave)
                if st is not None:
                    heard_so_far = pitches.setdefault(name, [])
                    heard_so_far.append(st)
                    # A speaker's middle pitch is only trustworthy once several syllables are in.
                    if len(heard_so_far) >= 8:
                        tone = tone_score(tone_of(text), shard, st, seconds, np.median(heard_so_far))
            if match >= PHRASE_MATCH or (tone >= 0.4 and toneless(heard) == toneless(text)):
                entry |= {"kept": True, "voice": name, "heard": heard, "score": round(match, 2), "ms": save(wave, OUT / f"{key}.mp3")}
                break
        report[key] = entry
        if len(report) % 5 == 0:
            write_report(f"phrases-{shard}", report)
    write_report(f"phrases-{shard}", report)


def write_report(name, report):
    """Adds to what is there, so one speaker can be redone without the others."""
    REPORTS.mkdir(parents=True, exist_ok=True)
    path = REPORTS / f"{name}.json"
    if path.exists():
        report = json.loads(path.read_text("utf8")) | report
    path.write_text(json.dumps(report, ensure_ascii=False, indent=1) + "\n", "utf8")


def write_manifest(dialect):
    """The list the app reads. A clip that failed its check is not in it, and its file is removed.

    Only this dialect's files, because the other one may still be recording."""
    clips = {}
    for path in sorted(REPORTS.glob("*.json")):
        clips |= {key: entry["ms"] for key, entry in json.loads(path.read_text("utf8")).items() if entry["kept"]}
    for path in (OUT / dialect).rglob("*.mp3"):
        if path.relative_to(OUT).with_suffix("").as_posix() not in clips:
            path.unlink()
    (DATA / "clips.json").write_text(json.dumps(clips, indent=1, sort_keys=True) + "\n", "utf8")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--only", choices=["words", "phrases", "retry", "again", "others"])
    parser.add_argument("--dialect", choices=["north", "south"], default="south")
    parser.add_argument("--speaker", choices=["f", "m"], help="only this speaker")
    parser.add_argument("--missing", action="store_true", help="skip lines that already have a clip")
    parser.add_argument("--manifest", action="store_true", help="only rebuild the list of clips")
    args = parser.parse_args()
    if args.manifest:
        write_manifest(args.dialect)
        raise SystemExit
    chosen = [(args.dialect, speaker, name) for speaker, name in load("voices")[args.dialect].items() if args.speaker in (None, speaker)]
    engine = Vieneu()
    if args.only == "retry":
        retry_words(engine, chosen, args.dialect)
    elif args.only == "others":
        other_voices(engine, args.dialect)
    elif args.only == "again":
        record_phrases(engine, chosen, args.dialect, False, again=True)
    else:
        if args.only != "phrases":
            record_words(engine, chosen, args.dialect)
        if args.only != "words":
            record_phrases(engine, chosen, args.dialect, args.missing)
    write_manifest(args.dialect)
