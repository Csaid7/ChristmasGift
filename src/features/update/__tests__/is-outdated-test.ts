import { isOutdated } from '../is-outdated';

const page = (hash: string) => `<body><script src="/_expo/static/js/web/entry-${hash}.js" defer></script></body>`;
const running = ['/_expo/static/js/web/entry-aaa.js'];

it('is up to date while the live page uses the scripts that are running', () => {
  expect(isOutdated(running, page('aaa'))).toBe(false);
});

it('is outdated once the live page uses different scripts', () => {
  expect(isOutdated(running, page('bbb'))).toBe(true);
});

it('ignores a page that is not this app, such as a Wi-Fi sign-in page', () => {
  expect(isOutdated(running, '<h1>Welcome to Hotel Wi-Fi</h1>')).toBe(false);
});
