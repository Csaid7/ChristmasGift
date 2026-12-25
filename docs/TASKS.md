# Tasks: Laylah's Closet

Work top to bottom. Each milestone gets one plan in `docs/superpowers/plans/`, an independent review, a passing `npm run check`, and the owner's approval before the next begins.

## 1. Foundation
- [x] Project documents and AI instructions
- [x] Environment-file rules and `.env.example`
- [x] Linting, type checking, tests and a CI workflow
- [x] Single-page web output
- [ ] First CI run passes on GitHub

## 2. Giftable preview (no accounts needed)
- [x] Theme: colors, fonts, spacing; light mode only
- [x] Welcome screen
- [x] Four tabs: Closet, Match, Build, Saved
- [x] Clothing types and sample closet, labeled "Demo" and "Sample"
- [x] Closet grid with categories and filters
- [x] Friendly placeholder screens for Match, Build and Saved
- [x] App name and icon; remove starter-template screens and assets
- [x] Check on a phone-sized screen

## 3. Demo Build and Saved
- [ ] Slot rules (test first)
- [ ] Outfit builder
- [ ] Name, save, reopen and delete outfits for the session

## 4. Demo Match
- [ ] Attribute validation and matching logic (test first)
- [ ] `InspirationAnalyzer` interface with the mock and sample inspiration images
- [ ] Match screen, and transfer to Build

## 5. Private closet
Needs approval to create a Supabase project.
- [ ] Tables, row-level security and private storage
- [ ] Two-account tests proving one user cannot reach another's data
- [ ] Sign-in, with public sign-up off
- [ ] Add, edit and delete clothing, with photos resized before upload
- [ ] Deleting or replacing a photo removes the old file (tested)
- [ ] Build and Saved work with owned items

## 6. Real AI analysis
Needs approval of the provider and its cost.
- [ ] Verify privacy terms, pricing and image support; record the findings
- [ ] Edge Function with user check, input limits and response validation
- [ ] Remote analyzer; keep the mock for tests and demo mode
- [ ] Match works with uploaded inspiration and owned items

## 7. Release
- [ ] Phone, accessibility and privacy checks
- [ ] Vercel deployment (needs approval), including the rule that sends all paths to `index.html`

If a gift link is needed sooner, a demo-only version can be deployed after milestone 2, with approval. It holds no personal data.
