// Finishes `npm run build:artifact`: an artifact takes at most 256 files at a time, so the
// clips go into one file, and a small script hands them to the app when it asks for them.
import { readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = 'dist-artifact';
const clips = readdirSync(join(out, 'audio'), { recursive: true, encoding: 'utf8' }).filter((file) => file.endsWith('.mp3'));
const pack = Object.fromEntries(clips.map((file) => [`audio/${file.replaceAll('\\', '/')}`, readFileSync(join(out, 'audio', file), 'base64')]));
writeFileSync(join(out, 'clips.json'), JSON.stringify(pack));
writeFileSync(
  join(out, 'clips.js'),
  `(function () {
  var direct = window.fetch.bind(window);
  var pack;
  window.fetch = function (input, init) {
    var match = typeof input === 'string' && input.match(/audio\\/.+\\.mp3$/);
    if (!match) return direct(input, init);
    pack = pack || direct('./clips.json').then(function (r) { return r.json(); });
    return pack.then(function (all) {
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
