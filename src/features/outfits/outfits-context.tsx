import { createContext, type Dispatch, type ReactNode, use, useReducer } from 'react';

import { INITIAL_OUTFITS, type OutfitsAction, outfitsReducer, type OutfitsState } from './outfits-reducer';

const OutfitsContext = createContext<{ state: OutfitsState; dispatch: Dispatch<OutfitsAction> } | null>(null);

/** Holds demo outfits in memory, so they last until the app is closed or refreshed. */
export function OutfitsProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(outfitsReducer, INITIAL_OUTFITS);
  return <OutfitsContext value={{ state, dispatch }}>{children}</OutfitsContext>;
}

export function useOutfits() {
  const outfits = use(OutfitsContext);
  if (!outfits) {
    throw new Error('useOutfits must be used inside OutfitsProvider');
  }
  return outfits;
}
