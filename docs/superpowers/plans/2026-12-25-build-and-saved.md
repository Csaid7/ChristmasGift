# Demo Build and Saved: Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build outfits from the 18 samples, save them to a lookbook, and reopen, edit or delete them during the session.

**Architecture:** Pure outfit rules and a pure reducer live in `src/features/outfits/`. One React context at the app root holds the state, so Build and Saved share it. Screens dispatch actions and draw the result.

**Tech Stack:** Existing dependencies only.

**Spec:** `docs/PRD.md` (Build, Saved), `docs/ARCHITECTURE.md`, `docs/DESIGN.md`

## Global constraints

- An item's slot is always its category. One item per slot. A dress never shares an outfit with a top or bottom.
- Saving needs a name (trimmed, 40 characters at most) and at least one item.
- Everything is labeled "Demo" or "Sample". Outfits stay in memory only, and the app says so.
- No Supabase, AI, deployment or new dependencies.

## Decisions

- An outfit stores item IDs by slot: `{ id, name, slots: { top: 'sample-striped-tee' } }`. This mirrors the planned `outfit_items` table.
- The outfit being built is an ordinary `Outfit` with its own ID. Saving adds it, or replaces the saved outfit with that ID.
- Clearing starts a new outfit. It never changes a saved one.

## Review focus

- Reopening an outfit while another has unsaved work: ask before replacing it.
- Deleting the outfit that is open in Build: Build starts fresh, so saving cannot bring it back.
- A name made only of spaces: rejected.
- Editing without saving: the saved copy does not change.
- An item missing from the closet: the outfit still opens, with that slot empty.

## Tasks

### 1. Outfit rules and state (test first)
Files: `src/features/outfits/outfit.ts`, `outfits-reducer.ts`, and tests for both.
- [x] `placeItem(slots, item)`, `removeItem(slots, slot)`, `conflictingSlots(slots, category)`, `itemsInOutfit(slots, closet)`, `outfitErrors(outfit)`
- [x] `outfitsReducer(state, action)` with `place`, `remove`, `rename`, `clear`, `save`, `open`, `delete`; `isEditing(state)`, `hasUnsavedChanges(state)`

### 2. Shared pieces
- [x] `OutfitsProvider` and `useOutfits()`, mounted in the root layout
- [x] `OutfitCollage` for both screens; `CategoryTile` taken out of `CategoryPicker`
- [x] `Button` gains a secondary variant; `NoticeDialog` becomes `Dialog` with an optional confirm action

### 3. Build and Saved screens (test first)
Test: `src/features/build/__tests__/build-and-save-test.tsx`, which drives both screens under one provider.
- [x] Build: preview, slot tiles, item grid, remove, clear, name, save, messages
- [x] Saved: empty state, taped lookbook, open, delete with confirmation

### 4. Verify and document
- [x] `npm run check`, Expo Doctor, web export, Chrome at 360, 390, 430 and 1280px, keyboard, enlarged text
- [x] Independent review; fix the findings
- [x] Update TASKS.md, PRD.md, ARCHITECTURE.md and README.md with the new roadmap and iPhone-first delivery
