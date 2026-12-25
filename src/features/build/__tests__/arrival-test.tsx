import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { useIsFocused } from 'expo-router';

import { OutfitsProvider } from '@/features/outfits/outfits-context';

import { BuildScreen } from '../build-screen';

jest.mock('expo-router', () => ({ router: { navigate: jest.fn() }, useIsFocused: jest.fn() }));

const app = () => (
  <OutfitsProvider>
    <BuildScreen />
  </OutfitsProvider>
);
const pressTee = async () =>
  fireEvent.press(screen.getByRole('button', { name: 'Striped tee, sample', includeHiddenElements: true }));

beforeEach(() => jest.useFakeTimers());
afterEach(() => jest.useRealTimers());

it('ignores the second half of a double tap that opened Build', async () => {
  jest.mocked(useIsFocused).mockReturnValue(true);
  await render(app());
  jest.mocked(useIsFocused).mockReturnValue(false);
  await screen.rerender(app());
  jest.mocked(useIsFocused).mockReturnValue(true);
  await screen.rerender(app());

  await pressTee();
  expect(screen.queryByLabelText('Outfit preview: Striped tee')).toBeNull();

  await act(async () => jest.advanceTimersByTime(500));
  await pressTee();
  expect(screen.getByLabelText('Outfit preview: Striped tee')).toBeTruthy();
});
