import { fireEvent, render, screen, within } from '@testing-library/react-native';
import { router } from 'expo-router';
import { View } from 'react-native';

import { OutfitsProvider } from '@/features/outfits/outfits-context';
import { SavedScreen } from '@/features/saved/saved-screen';

import { BuildScreen } from '../build-screen';

jest.mock('expo-router', () => ({ router: { navigate: jest.fn() }, useIsFocused: () => true }));

const inBuild = () => within(screen.getByTestId('build'));
const inSaved = () => within(screen.getByTestId('saved'));
const press = async (scope: ReturnType<typeof within>, name: string | RegExp) =>
  fireEvent.press(scope.getByRole('button', { name }));
const nameIt = async (name: string) =>
  fireEvent.changeText(inBuild().getByLabelText('Outfit name'), name);

/** Builds and saves an outfit made of one top. */
const saveTee = async (name: string) => {
  await press(inBuild(), 'Striped tee, sample');
  await nameIt(name);
  await press(inBuild(), 'Save outfit');
};

beforeEach(async () => {
  jest.mocked(router.navigate).mockClear();
  // Both tabs share one provider, as they do in the app.
  await render(
    <OutfitsProvider>
      <View testID="build">
        <BuildScreen />
      </View>
      <View testID="saved">
        <SavedScreen />
      </View>
    </OutfitsProvider>
  );
});

describe('building', () => {
  it('starts empty, labeled as a demo', () => {
    expect(inBuild().getByText('Demo')).toBeTruthy();
    expect(inBuild().getByText('Pick a piece to begin')).toBeTruthy();
    expect(inBuild().queryByRole('button', { name: 'Clear outfit' })).toBeNull();
  });

  it('adds, replaces and removes a piece', async () => {
    await press(inBuild(), 'Striped tee, sample');
    expect(inBuild().getByLabelText('Outfit preview: Striped tee')).toBeTruthy();
    expect(inBuild().getByRole('button', { name: 'Tops, Striped tee chosen' })).toBeTruthy();

    await press(inBuild(), 'Bow blouse, sample');
    expect(inBuild().getByLabelText('Outfit preview: Bow blouse')).toBeTruthy();

    await press(inBuild(), 'Remove Bow blouse');
    expect(inBuild().getByText('Pick a piece to begin')).toBeTruthy();
  });

  it('removes a piece when it is pressed again', async () => {
    await press(inBuild(), 'Striped tee, sample');
    await press(inBuild(), 'Striped tee, sample');
    expect(inBuild().getByText('Pick a piece to begin')).toBeTruthy();
  });

  it('warns that a dress replaces the top and bottom, then swaps them', async () => {
    await press(inBuild(), 'Striped tee, sample');
    await press(inBuild(), 'Bottoms');
    await press(inBuild(), 'Wide-leg jeans, sample');
    await press(inBuild(), 'Dresses');
    expect(
      inBuild().getByText('Choosing a dress will take off the Striped tee and Wide-leg jeans.')
    ).toBeTruthy();

    await press(inBuild(), 'Sage slip dress, sample');
    expect(inBuild().getByLabelText('Outfit preview: Sage slip dress')).toBeTruthy();
  });

  it('clears the outfit', async () => {
    await press(inBuild(), 'Striped tee, sample');
    await nameIt('Coffee');
    await press(inBuild(), 'Clear outfit');
    expect(inBuild().getByText('Pick a piece to begin')).toBeTruthy();
    expect(inBuild().getByLabelText('Outfit name').props.value).toBe('');
  });
});

describe('saving', () => {
  it('explains what is missing, and only after trying to save', async () => {
    expect(inBuild().queryByText('Give this outfit a name.')).toBeNull();
    await press(inBuild(), 'Save outfit');
    expect(inBuild().getByText('Choose at least one piece first.')).toBeTruthy();
    expect(inBuild().getByText('Give this outfit a name.')).toBeTruthy();
    expect(router.navigate).not.toHaveBeenCalled();
    expect(inSaved().getByText('Your lookbook is waiting')).toBeTruthy();

    await nameIt('Coffee');
    expect(inBuild().queryByText('Give this outfit a name.')).toBeNull();
  });

  it('shows the outfit in Saved, labeled as a sample, and empties the builder', async () => {
    await saveTee('Coffee');
    expect(router.navigate).toHaveBeenCalledWith('/saved');
    expect(inSaved().getByText('Coffee')).toBeTruthy();
    expect(inSaved().getByText('Sample outfit')).toBeTruthy();
    expect(inSaved().getByLabelText('Outfit preview: Striped tee')).toBeTruthy();
    expect(inBuild().getByText('Pick a piece to begin')).toBeTruthy();
  });

  it('says that demo outfits do not last', async () => {
    await saveTee('Coffee');
    expect(inSaved().getByText(/until you close or refresh/)).toBeTruthy();
  });
});

describe('saved outfits', () => {
  beforeEach(async () => {
    await saveTee('Coffee');
    jest.mocked(router.navigate).mockClear();
  });

  it('reopens one, and saving updates it instead of adding a copy', async () => {
    await press(inSaved(), 'Open Coffee');
    expect(router.navigate).toHaveBeenCalledWith('/build');
    expect(inBuild().getByLabelText('Outfit name').props.value).toBe('Coffee');

    await nameIt('Tea');
    await press(inBuild(), 'Save changes');
    expect(inSaved().getByText('Tea')).toBeTruthy();
    expect(inSaved().queryByText('Coffee')).toBeNull();
  });

  it('stops editing at once when nothing changed', async () => {
    await press(inSaved(), 'Open Coffee');
    await press(inBuild(), 'Stop editing');
    expect(inBuild().getByRole('button', { name: 'Save outfit' })).toBeTruthy();
  });

  it('asks before discarding edits, and leaves the saved outfit alone', async () => {
    await press(inSaved(), 'Open Coffee');
    await press(inBuild(), 'Bow blouse, sample');
    await press(inBuild(), 'Stop editing');
    await press(screen, 'Keep editing');
    expect(inBuild().getByLabelText('Outfit preview: Bow blouse')).toBeTruthy();

    await press(inBuild(), 'Stop editing');
    await press(screen, 'Discard changes');
    expect(inBuild().getByText('Pick a piece to begin')).toBeTruthy();
    expect(inSaved().getByLabelText('Outfit preview: Striped tee')).toBeTruthy();
  });

  it('asks before replacing unsaved work', async () => {
    await press(inBuild(), 'Bow blouse, sample');
    await press(inSaved(), 'Open Coffee');
    expect(router.navigate).not.toHaveBeenCalled();

    await press(screen, 'Keep building');
    expect(inBuild().getByLabelText('Outfit preview: Bow blouse')).toBeTruthy();

    await press(inSaved(), 'Open Coffee');
    await press(screen, 'Open it instead');
    expect(router.navigate).toHaveBeenCalledWith('/build');
    expect(inBuild().getByLabelText('Outfit preview: Striped tee')).toBeTruthy();
  });

  it('returns to an outfit already being edited without losing changes', async () => {
    await press(inSaved(), 'Open Coffee');
    await press(inBuild(), 'Bow blouse, sample');
    await press(inSaved(), 'Open Coffee');
    expect(router.navigate).toHaveBeenLastCalledWith('/build');
    expect(inBuild().getByLabelText('Outfit preview: Bow blouse')).toBeTruthy();
  });

  it('mentions unsaved changes when deleting the outfit being edited', async () => {
    await press(inSaved(), 'Open Coffee');
    await press(inBuild(), 'Bow blouse, sample');
    await press(inSaved(), 'Delete Coffee');
    expect(screen.getByText(/changes you haven’t saved/)).toBeTruthy();
  });

  it('deletes only after confirmation', async () => {
    await press(inSaved(), 'Delete Coffee');
    await press(screen, 'Keep it');
    expect(inSaved().getByText('Coffee')).toBeTruthy();

    await press(inSaved(), 'Delete Coffee');
    await press(screen, 'Delete outfit');
    expect(inSaved().queryByText('Coffee')).toBeNull();
    expect(inSaved().getByText('Your lookbook is waiting')).toBeTruthy();
  });
});
