import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { AppState, type AppStateStatus, Pressable } from 'react-native';

import { SAMPLE_CLOSET } from '@/features/closet/sample-closet';
import { OutfitsProvider, useOutfits } from '@/features/outfits/outfits-context';

import { UpdateNotice } from '../update-notice';

let goTo: (status: AppStateStatus) => void;
const check = jest.fn<Promise<boolean>, []>();
const reload = jest.fn();

/** Stands in for the builder. */
function PickPiece() {
  const { dispatch } = useOutfits();
  return <Pressable role="button" aria-label="Pick" onPress={() => dispatch({ type: 'place', item: SAMPLE_CLOSET[0] })} />;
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
      <PickPiece />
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

it('asks when she starts an outfit while the check is still running', async () => {
  let finish!: (outdated: boolean) => void;
  check.mockReturnValue(new Promise((resolve) => (finish = resolve)));
  await reopen();
  await fireEvent.press(screen.getByRole('button', { name: 'Pick' }));
  await act(async () => finish(true));
  expect(reload).not.toHaveBeenCalled();
  expect(screen.getByText('A new version is ready')).toBeTruthy();
});
