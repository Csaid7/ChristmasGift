/** Checks the exported website in dist/ before it can be deployed. Run by `npm run build:web`. */
const fs = require('node:fs');
const path = require('node:path');

const dist = path.join(__dirname, '..', 'dist');
const problems = [];
const expect = (ok, problem) => ok || problems.push(problem);
const read = (file) => fs.readFileSync(path.join(dist, file));
const exists = (url) => fs.existsSync(path.join(dist, url));

const html = read('index.html').toString();
const urls = [...html.matchAll(/(?:src|href)="(\/[^"]*)"/g)].map(([, url]) => url);
urls.forEach((url) => expect(exists(url), `index.html points to a missing file: ${url}`));
for (const needed of ['rel="manifest"', 'rel="apple-touch-icon"', 'viewport-fit=cover', 'name="theme-color"']) {
  expect(html.includes(needed), `index.html is missing ${needed}`);
}

const manifest = JSON.parse(read('manifest.json'));
expect(manifest.display === 'standalone', 'The manifest must open the app standalone');
for (const { src, sizes } of manifest.icons) {
  if (!exists(src)) {
    problems.push(`Missing icon: ${src}`);
    continue;
  }
  // A PNG stores its width and height at bytes 16 and 20.
  const png = read(src);
  const actual = `${png.readUInt32BE(16)}x${png.readUInt32BE(20)}`;
  expect(actual === sizes, `${src} is ${actual}, but the manifest says ${sizes}`);
}

const files = fs.readdirSync(dist, { recursive: true }).map((file) => file.replaceAll('\\', '/'));
const scripts = files.filter((file) => file.endsWith('.js'));
// Every script must load with the page: a tab's separate file would vanish on the next deployment.
scripts.forEach((file) => expect(html.includes(`/${file}`), `Not loaded by index.html: ${file}`));
files.forEach((file) => expect(!/(^|\/)\.env|\.map$/.test(file), `Must not be published: ${file}`));
// File names are cached for a year, so each must change with its contents.
files
  .filter((file) => /^(assets|_expo\/static)\/.*\.\w+$/.test(file))
  .forEach((file) => expect(/[.-][0-9a-f]{32}(@\dx)?\.\w+$/.test(file), `No content hash in the name: ${file}`));

const secret = /sb_secret_\w+|service_role|AIza[\w-]{35}|sk-[\w-]{20,}|-----BEGIN [A-Z ]*PRIVATE KEY/;
[...scripts, 'index.html'].forEach((file) =>
  expect(!secret.test(read(file).toString()), `Looks like a secret in ${file}`)
);

if (problems.length > 0) {
  console.error(`The export has problems:\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
console.log(`Export checked: ${files.length} files, no problems.`);
