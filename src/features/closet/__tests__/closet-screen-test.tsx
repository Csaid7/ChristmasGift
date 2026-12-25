import { fireEvent, render, screen } from '@testing-library/react-native';

import { ClosetScreen } from '../closet-screen';
import { SAMPLE_CLOSET } from '../sample-closet';

const press = async (role: 'button' | 'radio' | 'checkbox', name: string) =>
  fireEvent.press(screen.getByRole(role, { name }));

describe('ClosetScreen', () => {
  beforeEach(async () => {
    await render(<ClosetScreen />);
  });

  it('labels the closet as a demo and every item as a sample', () => {
    expect(screen.getByText('Demo')).toBeTruthy();
    expect(screen.getAllByText('Sample')).toHaveLength(SAMPLE_CLOSET.length);
  });

  it('narrows by category and marks it as selected', async () => {
    await press('radio', 'Shoes');
    expect(screen.getByRole('radio', { name: 'Shoes', checked: true })).toBeTruthy();
    expect(screen.getByText('Mary Janes')).toBeTruthy();
    expect(screen.queryByText('Striped tee')).toBeNull();
  });

  it('combines category, color and style, then clears color and style', async () => {
    await press('radio', 'Tops');
    await press('button', 'Color filter');
    await press('checkbox', 'Pink');
    await press('button', 'Style filter');
    await press('checkbox', 'Preppy');
    expect(screen.getByText('1 sample piece')).toBeTruthy();
    expect(screen.getByText('Pink cardigan')).toBeTruthy();

    await press('button', 'Clear filters');
    expect(screen.getByText('4 sample pieces')).toBeTruthy();
  });

  it('offers a way back when nothing matches', async () => {
    await press('radio', 'Shoes');
    await press('button', 'Color filter');
    await press('checkbox', 'Pink');
    expect(screen.getByText('Nothing matches that mix')).toBeTruthy();

    await press('button', 'Show everything');
    expect(screen.getByText(`${SAMPLE_CLOSET.length} sample pieces`)).toBeTruthy();
  });

  it('says plainly that adding clothes is not ready', async () => {
    await press('button', 'Add clothing');
    expect(screen.getByText('Your own clothes are coming soon')).toBeTruthy();
    await press('button', 'Got it');
    expect(screen.queryByText('Your own clothes are coming soon')).toBeNull();
  });
});
