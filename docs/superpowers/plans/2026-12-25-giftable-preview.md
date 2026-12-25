# Milestone 2: Giftable preview

**Goal:** a polished welcome screen, four tabs and a filterable sample closet that works without any account.

**Approach:** sample items live in code. A pure function filters them, and screens only display the result. Clothing art is original SVG shown with `expo-image`. No new runtime dependencies.

## Files

| Path | Responsibility |
|---|---|
| `src/constants/theme.ts` | Color, font, spacing and radius tokens |
| `src/features/closet/types.ts` | Clothing vocabulary and the `ClothingItem` type |
| `src/features/closet/filter-clothes.ts` | Pure filter logic |
| `src/features/closet/sample-closet.ts` | 18 sample items |
| `src/features/closet/*.tsx` | Closet screen and its parts |
| `src/features/welcome/`, `match/`, `build/`, `saved/` | One screen each |
| `src/components/ui/` | Shared text, button, icon, tag, screen and dialog |
| `src/app/index.tsx`, `src/app/(tabs)/` | Thin routes |

## Tasks

- [x] Filter logic, test first: category; any of the chosen colors; any of the chosen styles; all groups combined
- [x] Sample data test: at least 12 items, unique IDs, every category, all marked `sample`
- [x] Tokens, fonts and shared UI
- [x] Original illustrations and icons
- [x] Welcome, Closet, and the Match, Build and Saved placeholders
- [x] Closet screen test: filtering, clearing, sample labels, honest add dialog
- [x] App name and icon; remove starter code
- [x] Check at 360, 390, 430 and 1280px; run all checks and a web export
- [x] Independent review
