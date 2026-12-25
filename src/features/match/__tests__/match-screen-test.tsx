import { act, fireEvent, render, screen, within } from '@testing-library/react-native';
import { router } from 'expo-router';
import { View } from 'react-native';

import { BuildScreen } from '@/features/build/build-screen';
import { OutfitsProvider } from '@/features/outfits/outfits-context';

import type { InspirationAnalyzer } from '../analyzer';
import type { ClothingAttributes } from '../attributes';
import { INSPIRATION_IMAGES } from '../inspiration-images';
import { MatchScreen } from '../match-screen';

jest.mock('expo-router', () => ({ router: { navigate: jest.fn() }, useIsFocused: () => true }));

const [first, second] = INSPIRATION_IMAGES;

const tee: ClothingAttributes = {
  category: 'top',
  type: 'tee',
  color: 'cream',
  pattern: 'striped',
  style: 'casual',
};
const blouse: ClothingAttributes = {
  category: 'top',
  type: 'blouse',
  color: 'cream',
  pattern: 'solid',
  style: 'classic',
};
const scarf: ClothingAttributes = {
  category: 'accessory',
  type: 'scarf',
  color: 'blue',
  pattern: 'plaid',
  style: 'casual',
};

const slipDress: ClothingAttributes = {
  category: 'dress',
  type: 'slip dress',
  color: 'black',
  pattern: 'solid',
  style: 'party',
};

/** An analyzer whose answers arrive only when the test says so. */
function controlledAnalyzer() {
  const calls: { resolve: (pieces: ClothingAttributes[]) => void; reject: (error: Error) => void }[] = [];
  const analyzer: InspirationAnalyzer = {
    analyze: () => new Promise((resolve, reject) => calls.push({ resolve, reject })),
  };
  return { analyzer, calls };
}

const inMatch = () => within(screen.getByTestId('match'));
const inBuild = () => within(screen.getByTestId('build'));
const press = async (scope: Pick<typeof screen, 'getByRole'>, name: string | RegExp) =>
  fireEvent.press(scope.getByRole('button', { name }));

let calls: ReturnType<typeof controlledAnalyzer>['calls'];
const answer = async (pieces: ClothingAttributes[], call = calls.length - 1) =>
  act(async () => calls[call].resolve(pieces));
const fail = async () => act(async () => calls[calls.length - 1].reject(new Error('offline')));

beforeEach(async () => {
  jest.mocked(router.navigate).mockClear();
  const controlled = controlledAnalyzer();
  calls = controlled.calls;
  await render(
    <OutfitsProvider>
      <View testID="match">
        <MatchScreen analyzer={controlled.analyzer} />
      </View>
      <View testID="build">
        <BuildScreen />
      </View>
    </OutfitsProvider>
  );
});

describe('choosing a picture', () => {
  it('offers every bundled picture and says the analysis is simulated', () => {
    expect(INSPIRATION_IMAGES.length).toBeGreaterThanOrEqual(3);
    for (const { name } of INSPIRATION_IMAGES) {
      expect(inMatch().getByRole('button', { name: new RegExp(name) })).toBeTruthy();
    }
    expect(inMatch().getByText('Simulated AI')).toBeTruthy();
    expect(inMatch().getByText(/no real AI/i)).toBeTruthy();
  });

  it('shows a loading message, still marked as simulated', async () => {
    await press(inMatch(), new RegExp(first.name));
    expect(inMatch().getByText('Simulating the analysis…')).toBeTruthy();
    expect(inMatch().getByText('Simulated AI')).toBeTruthy();
  });
});

describe('results', () => {
  beforeEach(async () => press(inMatch(), new RegExp(first.name)));

  it('sorts pieces into strong, alternative and missing, using samples', async () => {
    await answer([tee, scarf]);
    expect(inMatch().getByText('2 pieces found: 1 strong match, 1 missing')).toBeTruthy();
    expect(inMatch().getByText('Missing')).toBeTruthy();
    expect(inMatch().getByRole('button', { name: /^Striped tee, sample/, selected: true })).toBeTruthy();
  });

  it('puts each item under the right label, marked as a sample', async () => {
    await answer([tee, blouse, blouse, scarf]);
    expect(
      inMatch().getByText('4 pieces found: 1 strong match, 2 with alternatives, 1 missing')
    ).toBeTruthy();

    const strong = within(inMatch().getByLabelText('Strong match'));
    expect(strong.getByText('Striped tee')).toBeTruthy();
    expect(strong.queryByText('Bow blouse')).toBeNull();
    expect(strong.getAllByText('Sample')).toHaveLength(strong.getAllByRole('button').length);

    const close = inMatch().getAllByLabelText('Alternatives').map((group) => within(group));
    expect(close.some((group) => group.queryByText('Bow blouse'))).toBe(true);
    expect(close.some((group) => group.queryByText('Striped tee'))).toBe(false);
  });

  it('warns that a dress will replace the top', async () => {
    await answer([tee, slipDress]);
    const hint = 'Choosing a dress will take off the Striped tee.';
    expect(inMatch().getByText(hint)).toBeTruthy();
    await press(inMatch(), /^Sage slip dress, sample/);
    expect(inMatch().queryByText(hint)).toBeNull();
    expect(inMatch().getByText('Choosing a top will take off the Sage slip dress.')).toBeTruthy();
  });

  it('leaves alternatives for her to choose', async () => {
    await answer([blouse]);
    const name = /^Bow blouse, sample/;
    expect(inMatch().getByRole('button', { name, selected: false })).toBeTruthy();
    await press(inMatch(), name);
    expect(inMatch().getByRole('button', { name, selected: true })).toBeTruthy();
    expect(inMatch().getByRole('button', { name: 'Send 1 piece to Build' })).toBeTruthy();
  });

  it('keeps one piece per slot when two pieces share a category', async () => {
    await answer([tee, blouse]);
    await press(inMatch(), /^Bow blouse, sample/);
    expect(inMatch().getByRole('button', { name: /^Striped tee, sample/, selected: false })).toBeTruthy();
    expect(inMatch().getByRole('button', { name: 'Send 1 piece to Build' })).toBeTruthy();
  });

  it('says so when no clothing is found', async () => {
    await answer([]);
    expect(inMatch().getByText('No clothing found')).toBeTruthy();
    expect(inMatch().queryByRole('button', { name: /to Build/ })).toBeNull();
  });

  it('offers nothing to send when everything is missing', async () => {
    await answer([scarf]);
    expect(inMatch().getByText('1 piece found: 1 missing')).toBeTruthy();
    expect(inMatch().queryByRole('button', { name: /to Build/ })).toBeNull();
  });

  it('explains when nothing is chosen', async () => {
    await answer([blouse]);
    await press(inMatch(), 'Send to Build');
    expect(inMatch().getByText('Choose at least one piece first.')).toBeTruthy();
    expect(router.navigate).not.toHaveBeenCalled();
  });
});

describe('when something goes wrong', () => {
  it('offers a retry that works', async () => {
    await press(inMatch(), new RegExp(first.name));
    await fail();
    expect(inMatch().getByText('That didn’t work')).toBeTruthy();

    await press(inMatch(), 'Try again');
    expect(inMatch().getByText('Simulating the analysis…')).toBeTruthy();
    await answer([tee]);
    expect(inMatch().getByRole('button', { name: /^Striped tee, sample/ })).toBeTruthy();
  });

  it('treats a malformed answer as a failure', async () => {
    await press(inMatch(), new RegExp(first.name));
    await answer([{ ...tee, color: 'teal' } as unknown as ClothingAttributes]);
    expect(inMatch().getByText('That didn’t work')).toBeTruthy();
  });

  it('ignores a late answer for a picture she has left', async () => {
    await press(inMatch(), new RegExp(first.name));
    await press(inMatch(), 'Choose another look');
    await press(inMatch(), new RegExp(second.name));
    await answer([tee], 0);
    expect(inMatch().getByText('Simulating the analysis…')).toBeTruthy();
    await answer([scarf], 1);
    expect(inMatch().getByText('1 piece found: 1 missing')).toBeTruthy();
  });
});

describe('sending to Build', () => {
  it('fills the builder with the chosen pieces', async () => {
    await press(inMatch(), new RegExp(first.name));
    await answer([tee, scarf]);
    await press(inMatch(), 'Send 1 piece to Build');
    expect(router.navigate).toHaveBeenCalledWith('/build');
    expect(inBuild().getByLabelText('Outfit preview: Striped tee')).toBeTruthy();
  });

  it('asks before replacing unsaved work', async () => {
    await press(inBuild(), /^Pink cardigan, sample/);
    await press(inMatch(), new RegExp(first.name));
    await answer([tee]);
    await press(inMatch(), 'Send 1 piece to Build');
    expect(router.navigate).not.toHaveBeenCalled();

    await press(screen, 'Keep building');
    expect(inBuild().getByLabelText('Outfit preview: Pink cardigan')).toBeTruthy();

    await press(inMatch(), 'Send 1 piece to Build');
    await press(screen, 'Replace it');
    expect(router.navigate).toHaveBeenCalledWith('/build');
    expect(inBuild().getByLabelText('Outfit preview: Striped tee')).toBeTruthy();
  });
});
