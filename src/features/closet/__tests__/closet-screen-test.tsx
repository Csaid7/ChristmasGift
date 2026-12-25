import { fireEvent, render, screen } from '@testing-library/react-native';

import { ClosetScreen } from '../closet-screen';
import { SAMPLE_CLOSET } from '../sample-closet';

const press = async (name: string) =>
  fireEvent.press(screen.getByRole('button', { name }));

describe('ClosetScreen', () => {
  beforeEach(async () => {
    await render(<ClosetScreen />);
  });

  it('labels the closet as a demo and every item as a sample', () => {
    expect(screen.getByText('Demo')).toBeTruthy();
    expect(screen.getAllByText('Sample')).toHaveLength(SAMPLE_CLOSET.length);
  });

  it('narrows by category and marks it as selected', async () => {
    await press('Shoes');
    expect(screen.getByRole('button', { name: 'Shoes', selected: true })).toBeTruthy();
    expect(screen.getByText('Mary Janes')).toBeTruthy();
    expect(screen.queryByText('Striped tee')).toBeNull();
  });

  it('combines category, color and style, then clears color and style', async () => {
    await press('Tops');
    await press('Color filter');
    await press('Pink');
    await press('Style filter');
    await press('Preppy');
    expect(screen.getByText('1 sample piece')).toBeTruthy();
    expect(screen.getByText('Pink cardigan')).toBeTruthy();

    await press('Clear filters');
    expect(screen.getByText('4 sample pieces')).toBeTruthy();
  });

  it('offers a way back when nothing matches', async () => {
    await press('Shoes');
    await press('Color filter');
    await press('Pink');
    expect(screen.getByText('Nothing matches that mix')).toBeTruthy();

    await press('Show everything');
    expect(screen.getByText(`${SAMPLE_CLOSET.length} sample pieces`)).toBeTruthy();
  });

  it('says plainly that adding clothes is not ready', async () => {
    await press('Add clothing');
    expect(screen.getByText('Your own clothes are coming soon')).toBeTruthy();
    await press('Got it');
    expect(screen.queryByText('Your own clothes are coming soon')).toBeNull();
  });
});
