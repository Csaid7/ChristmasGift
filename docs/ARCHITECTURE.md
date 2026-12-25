# Architecture: Laylah's Closet

Status: this describes the target. TASKS.md shows what is built.

## Overview

```text
Expo app (web first)
  src/app        routes only
  src/features   welcome, closet, outfits, match, build, saved
        |
        |  signed-in requests, limited by row-level security
        v
Supabase
  Auth               one invited user
  PostgreSQL         clothing_items, outfits, outfit_items
  Private Storage    clothing photos
  Edge Function      analyze-inspiration --> AI provider
```

## Code layout

- `src/app/`: thin screens and layouts.
- `src/features/<name>/`: components, hooks, types and logic for one feature.
- `src/features/closet/` and `src/features/outfits/` also hold the clothing and outfit rules that other features use.
- `src/components/`, `src/hooks/`, `src/constants/`: code shared by two or more features.
- `src/lib/`: shared service setup, such as the Supabase client.
- `supabase/`: migrations and Edge Functions.
- Tests: `__tests__/*-test.ts(x)` beside the code, never inside `src/app/`.

Create a folder only when it has something to hold.

## Demo mode and owned clothing

The closet has two sources: bundled samples, or the signed-in user's database rows. The current mode chooses one source for the whole app.

- Samples live in code, never in the database, so an ownership query cannot return one.
- Every item carries `source: 'sample' | 'owned'`, which drives the "Sample" label.
- Matching receives one closet as input and can only return items from it. It rejects a closet that mixes sources.

**Why:** separating the data is safer than relying on every screen to remember a filter.

## Outfits

An outfit is `{ id, name, slots }`, where `slots` maps a slot to an item ID, like the `outfit_items` table below. Screens look the items up in the current closet, so a missing item simply leaves an empty slot.

- `outfit.ts`: slot rules and validation, as pure functions.
- `outfits-reducer.ts`: every change to the outfit being built (`draft`) and the saved list, as one pure function.
- `outfits-context.tsx`: holds that state in memory at the app root. Build and Saved read it and send actions; neither knows about the other.

The draft shares its ID with a saved outfit while that one is being edited, so saving replaces it. In milestone 5, My closet replaces the in-memory list with database rows; the slot rules stay.

## Data model

| Table | Main columns |
|---|---|
| `clothing_items` | id, user_id, name, category, type, color, pattern, style, image_path, created_at |
| `outfits` | id, user_id, name, created_at |
| `outfit_items` | outfit_id, clothing_item_id, user_id, slot |

- The six categories are `top`, `bottom`, `dress`, `shoes`, `outerwear` and `accessory`. They are also the six outfit slots.
- `outfit_items` allows one item per slot in each outfit, and the slot must equal the item's category. The database enforces both.
- A dress cannot be combined with a top or bottom. The outfit builder's logic enforces this, with tests.
- Deleting an outfit or clothing item deletes its `outfit_items` rows. The outfit stays visible with an empty slot, even if it was the only item.

## Security rules

1. Row-level security is on for every table: users can only touch rows where `user_id` is their own ID.
2. An `outfit_items` row must reference an outfit and a clothing item owned by the same user. The database enforces this.
3. The photo bucket is private. Files sit under `<user_id>/`, and storage policies check that folder. The app displays them with short-lived signed URLs.
4. Only the Supabase URL and publishable key reach the app. Secret and AI keys exist only as Edge Function secrets.
5. The Edge Function verifies the user, limits image size and type, and validates the AI response.
6. Hiding a screen behind sign-in is navigation, not protection. Rules 1 to 3 are the protection.
7. Deleting a database row does not delete its photo. Deleting an item or replacing its photo must also remove the old file through the Storage API, and report a failure so it can be retried.

A signed URL works for anyone who has it until it expires. The Supabase project owner can also see stored photos, and she should know that.

## AI image analysis

The rest of the app depends on one small interface, not on a provider:

```ts
interface InspirationAnalyzer {
  analyze(image: InspirationImage): Promise<ClothingAttributes[]>;
}
```

- **Mock:** a fixed response for each bundled sample inspiration image, for development, tests and demo mode. No network, key or cost. It is never used on an uploaded photo or in My closet, because its answers would be made up.
- **Remote:** calls our Edge Function. Provider-specific code (Gemini or another) stays inside that function and returns the same `ClothingAttributes`.

AI output is untrusted input. Screens call `analyzeInspiration`, which runs any analyzer and validates the answer against our own lists of categories, types, colors, patterns and styles. An attribute the analyzer cannot tell is `null`. Any other value outside the lists rejects the whole answer, and the app offers a retry. Inspiration images are analyzed and not stored.

**Privacy gate:** the remote analyzer stays off until we have verified the provider's terms and pricing and the owner has approved it. Gemini's unpaid tier is ruled out for personal photos: its terms allow product-improvement use and human review.

## Matching

A pure function takes attributes and a closet, and returns results. It knows nothing about AI, Supabase or React, so it is easy to test and explain.

1. The category must match exactly.
2. Score: type 40, color 30, pattern 15, style 15 (total 100). An exact match earns full points; a different or unknown value earns zero.
3. 75 or more is a strong match; 50 to 74 is an alternative; if nothing reaches 50, the piece is missing.
4. Break ties by item ID, so results are repeatable.

The flow is: picture → analyzer → validated attributes → matcher → results → Build. The best strong match for each piece starts selected; alternatives are the user's choice. The selection follows the same slot rules as any outfit, and Build receives it through the `start` action.

## Delivery

The first release is an installable web app for iPhone, built for Vercel. `docs/RELEASE.md` covers the pipeline, installation and updates.

- **Layout:** every tab uses `Screen` (`src/components/ui/screen.tsx`). Only its content scrolls; the navigation sits outside it.
- **Safe areas:** use `useSafeArea`, never the library's insets directly. Expo Router reports zero insets on web, so web needs CSS `env()` values.
- **Heights:** use `useAppHeight` for sizing. On web, `useWindowDimensions().height` shrinks when the iPhone keyboard opens.
- **Installing:** `public/manifest.json`, the icons and the iOS tags in `public/index.html`. Native builds ignore them.
- **Updating:** `src/features/update/` compares the running scripts with the live page when the app is reopened. It never clears outfits without asking.

## Decisions

| Decision | Why | Trade-off |
|---|---|---|
| `web.output: "single"` | All data is private and loads after sign-in; plain files need no server | No search-engine pages; the host must send all paths to `index.html` |
| Supabase instead of Expo API routes | Auth, database, storage and functions share one security model | Free projects pause after a week of low activity |
| Code scores matches, not AI | Repeatable, testable and cannot invent clothing | Less flexible than an AI's judgment |
| Demo outfits in memory | Simple, and nothing is stored | A refresh loses them, so the app says so |
| Installable web app first | Opens from her home screen without the App Store | Fewer device features than a native app |
| No service worker | The usual reason installed apps get stuck on old versions | No offline use |
| One script for the whole web app (`asyncRoutes` off) | Separate tab files vanish on each deployment, which would break an app left open | About 85 KB more to load at the start |
| Samples in code | Cannot be mistaken for owned rows | Changing samples needs a new release |
| ESLint 9, not 10 | Plugins used by Expo's config do not list support for 10 | Revisit when Expo updates |
