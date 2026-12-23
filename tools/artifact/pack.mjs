// Finishes `npm run build:artifact`: an artifact takes at most 256 files at a time, so the
// clips go into one file, and a small script hands them to the app when it asks for them.
import { readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = 'dist-artifact';
const clips = readdirSync(join(out, 'audio'), { recursive: true, encoding: 'utf8' }).filter((file) => file.endsWith('.mp3'));
// Split into parts, because one file in an artifact may not pass 32 MiB.
const PART = 12 * 1024 * 1024;
const parts = [{}];
const where = {};
let size = 0;
for (const file of clips.sort()) {
  const data = readFileSync(join(out, 'audio', file), 'base64');
  if (size + data.length > PART) {
    parts.push({});
    size = 0;
  }
  const key = `audio/${file.replaceAll('\\', '/')}`;
  parts.at(-1)[key] = data;
  where[key] = parts.length - 1;
  size += data.length;
}
parts.forEach((part, i) => writeFileSync(join(out, `clips-${i}.json`), JSON.stringify(part)));
writeFileSync(
  join(out, 'clips.js'),
  `(function () {
  var direct = window.fetch.bind(window);
  var where = ${JSON.stringify(where)};
  var parts = {};
  window.fetch = function (input, init) {
    var match = typeof input === 'string' && input.match(/audio\\/.+\\.mp3$/);
    if (!match || !(match[0] in where)) return direct(input, init);
    var n = where[match[0]];
    parts[n] = parts[n] || direct('./clips-' + n + '.json').then(function (r) { return r.json(); });
    return parts[n].then(function (all) {
      var bytes = Uint8Array.from(atob(all[match[0]]), function (c) { return c.charCodeAt(0); });
      return new Response(new Blob([bytes], { type: 'audio/mpeg' }));
    });
  };
})();
`,
);
const page = join(out, 'index.html');
writeFileSync(page, readFileSync(page, 'utf8').replace('<script src="./theme.js"></script>', '<script src="./theme.js"></script>\n    <script src="./clips.js"></script>'));
for (const extra of ['audio', 'icon-192.png', 'icon-512.png', 'robots.txt']) rmSync(join(out, extra), { recursive: true, force: true });
for (const file of readdirSync(join(out, 'assets'))) if (file.endsWith('.woff')) rmSync(join(out, 'assets', file));
