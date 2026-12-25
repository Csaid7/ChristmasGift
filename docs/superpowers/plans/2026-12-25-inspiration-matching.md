# Demo Inspiration Matching: Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task by task.

**Goal:** Choose a bundled inspiration picture, see which sample clothes match it, and send the chosen pieces to Build.

**Architecture:** picture → `InspirationAnalyzer` → `parseAttributes` → `matchCloset` → results → `start` action → Build. The analyzer knows nothing about the closet, and the matcher knows nothing about AI or React.

**Tech Stack:** Existing dependencies only.

**Spec:** `docs/PRD.md` (Match), `docs/ARCHITECTURE.md` (AI image analysis, Matching), `docs/DESIGN.md`

## Global constraints

- Category must be equal. Type 40, color 30, pattern 15, style 15. 75 or more is strong, 50 to 74 is an alternative, otherwise missing. Ties go by item ID.
- The matcher returns only items from the closet it is given, and rejects a closet that mixes samples and owned items.
- The mock answers only for the bundled pictures. The screen always says the analysis is simulated and the clothes are samples.
- No real AI, network, Supabase, deployment or new dependencies.

## Decisions

- An attribute the analyzer cannot tell is `null` and scores zero. Any value outside our lists makes the whole answer invalid: show an error, never guess.
- Strong matches start selected. Alternatives are the user's choice.
- The selection is an ordinary `OutfitSlots`, so the outfit rules (one item per slot, no dress with a top or bottom) already apply.
- Build receives items through one new action, `{ type: 'start', items }`, which begins a new outfit and leaves saved ones alone.

## Review focus

- Leaving a picture while it is still being analyzed: its late answer must not appear on the next one.
- Analysis fails, or returns something malformed: show a message with a retry that works.
- No clothing found, or nothing matches: say so, and offer another picture.
- Two pieces of one category (a necklace and a bag): only one can go to Build.
- Unsaved work in Build: ask before replacing it.

## Tasks

### 1. Rules (test first), in `src/features/match/`
- [x] `TYPES` by category in `closet/types.ts`; `ClothingItem.type` uses it
- [x] `attributes.ts`: `ClothingAttributes`, `parseAttributes(data: unknown)`
- [x] `match-closet.ts`: `matchCloset(pieces, closet): PieceMatch[]`, `strongestOutfit(matches): OutfitSlots`
- [x] `outfitsReducer`: `start`

### 2. Analyzer (test first)
- [x] `analyzer.ts`: `InspirationImage`, `InspirationAnalyzer`, `analyzeInspiration(analyzer, image)`, which always validates
- [x] `inspiration-images.ts` (four original pictures) and `mock-analyzer.ts`

### 3. Match screen (test first)
- [x] Picture picker, loading, error, empty and results states; send to Build with confirmation
- [x] Compact selectable row (`match-option.tsx`), built on the same `ToggleButton` as Build; delete `PlaceholderScreen`

### 4. Verify and document
- [x] All code checks, Expo Doctor, web export, Chrome at 360, 375, 390, 430 and 1280px, keyboard, enlarged text
- [x] Independent review; fix the findings
- [x] Update TASKS.md, ARCHITECTURE.md and README.md
