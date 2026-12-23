# VietLearn Pro

Learn Vietnamese from the first tone to real conversation, with the food, history and everyday life behind the words. Northern and Southern accents, no account, works offline.

**Working now:** the six tones, 42 recorded words, 17 first phrases, Tone Sniper, four culture stories, streaks and ranks.
**Still to come:** the A0 to C2 lessons, conversations, flashcards and more games. [PROJECT_NOTES.md](PROJECT_NOTES.md) has the plan and what is done.

## Run it

Needs Node 22.12 or newer.

```sh
npm install
npm run dev        # develop
npm run check      # types, lint, unit tests, production build
npm run e2e        # browser and accessibility tests, after a build
```

## Where things are

| Folder | What is in it |
|---|---|
| `src/content` | Everything a learner reads or hears, as data |
| `src/engine` | Rules with no interface: tones, streaks, practice rounds |
| `src/services` | Audio, storage, backup |
| `src/features` | One folder per area of the app |
| `src/design` | Colours, type, illustrations, shared components |
| `tools/audio` | Makes and checks the recordings |

## Recordings

`tools/audio/generate.py` makes every clip with [VieNeu-TTS](https://github.com/pnnbao97/VieNeu-TTS) (Apache 2.0) and keeps only takes that pass a check. Run it again after changing words or phrases:

```sh
python3 -m venv .venv && .venv/bin/pip install -r tools/audio/requirements.txt
.venv/bin/python tools/audio/generate.py --dialect south
.venv/bin/python tools/audio/generate.py --dialect north
```

## Deploy

Vercel builds it with the settings in `vercel.json`, which also sets the security headers. No environment variables are needed.
