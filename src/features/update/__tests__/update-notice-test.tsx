import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { AppState, type AppStateStatus, Pressable } from 'react-native';

import { SAMPLE_CLOSET } from '@/features/closet/sample-closet';
import { OutfitsProvider, useOutfits } from '@/features/outfits/outfits-context';

import { checkLivePage, UpdateNotice } from '../update-notice';

let goTo: (status: AppStateStatus) => void;
const check = jest.fn<Promise<boolean>, []>();
const reload = jest.fn();

/** Stands in for the builder. */
function Builder() {
  const { dispatch } = useOutfits();
  const pick = () => dispatch({ type: 'place', item: SAMPLE_CLOSET[0] });
  const pickAndSave = () => {
    pick();
    dispatch({ type: 'rename', name: 'Coffee' });
    dispatch({ type: 'save' });
  };
  return (
    <>
      <Pressable role="button" aria-label="Pick" onPress={pick} />
      <Pressable role="button" aria-label="Pick and save" onPress={pickAndSave} />
    </>
  );
}

// The braces matter: returning goTo's result would wait for the check to finish.
const reopen = async () =>
  act(async () => {
    goTo('active');
  });

beforeEach(async () => {
  check.mockReset().mockResolvedValue(true);
  reload.mockReset();
  jest.spyOn(AppState, 'addEventListener').mockImplementation((_type, listener) => {
    goTo = listener as typeof goTo;
    return { remove: jest.fn() } as never;
  });
  await render(
    <OutfitsProvider>
      <Builder />
      <UpdateNotice check={check} reload={reload} />
    </OutfitsProvider>
  );
});

it('refreshes at once when she has made nothing yet', async () => {
  await reopen();
  expect(reload).toHaveBeenCalledTimes(1);
});

it('does nothing when the app is up to date', async () => {
  check.mockResolvedValue(false);
  await reopen();
  expect(reload).not.toHaveBeenCalled();
});

it('does not check while the app goes to the background', async () => {
  await act(async () => goTo('background'));
  expect(check).not.toHaveBeenCalled();
});

it('asks first when a refresh would clear her outfits', async () => {
  await fireEvent.press(screen.getByRole('button', { name: 'Pick' }));
  await reopen();
  expect(reload).not.toHaveBeenCalled();
  expect(screen.getByText('A new version is ready')).toBeTruthy();

  await fireEvent.press(screen.getByRole('button', { name: 'Later' }));
  expect(reload).not.toHaveBeenCalled();

  await reopen();
  await fireEvent.press(screen.getByRole('button', { name: 'Refresh now' }));
  expect(reload).toHaveBeenCalledTimes(1);
});

it('asks first when the builder is empty but she has saved an outfit', async () => {
  await fireEvent.press(screen.getByRole('button', { name: 'Pick and save' }));
  await reopen();
  expect(reload).not.toHaveBeenCalled();
  expect(screen.getByText('A new version is ready')).toBeTruthy();
});

it('asks when she starts an outfit while the check is still running', async () => {
  let finish!: (outdated: boolean) => void;
  check.mockReturnValue(new Promise((resolve) => (finish = resolve)));
  await reopen();
  await fireEvent.press(screen.getByRole('button', { name: 'Pick' }));
  await act(async () => finish(true));
  expect(reload).not.toHaveBeenCalled();
  expect(screen.getByText('A new version is ready')).toBeTruthy();
});

describe('checkLivePage', () => {
  const page = (name: string) => `<script src="/_expo/static/js/web/${name}.js"></script>`;
  const running = { getAttribute: (key: string) => (key === 'src' ? '/_expo/static/js/web/entry-a.js' : null) };
  const original = { fetch: globalThis.fetch, document: globalThis.document };
  const serve = (response: () => Promise<{ ok: boolean; text: () => Promise<string> }>) =>
    Object.assign(globalThis, { fetch: response, __DEV__: false, document: { querySelectorAll: () => [running] } });

  afterEach(() => Object.assign(globalThis, original, { __DEV__: true }));

  it.each([
    ['the same version', page('entry-a'), true, false],
    ['a new version', page('entry-b'), true, true],
    ['a server error', page('entry-b'), false, false],
  ])('handles %s', async (_case, html, ok, expected) => {
    serve(async () => ({ ok, text: async () => html }));
    expect(await checkLivePage()).toBe(expected);
  });

  it('treats having no connection as up to date', async () => {
    serve(async () => Promise.reject(new Error('offline')));
    expect(await checkLivePage()).toBe(false);
  });
});
