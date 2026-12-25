# Tasks: Laylah's Closet

Work top to bottom. Each milestone gets one plan in `docs/superpowers/plans/`, an independent review, a passing `npm run check`, and the owner's approval before the next begins.

## 1. Foundation
- [x] Project documents and AI instructions
- [x] Environment-file rules and `.env.example`
- [x] Linting, type checking, tests and a CI workflow
- [x] Single-page web output
- [x] Foundation pull request open, CI passing, merged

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
- [x] Slot rules and outfit state (test first)
- [x] Outfit builder: choose, replace, remove, clear
- [x] Name, save, reopen, edit and delete outfits for the session
- [x] Check at 360, 375, 390, 430 and 1280px, with a keyboard and with enlarged text
- [x] Independent review, with findings fixed

## 4. Demo inspiration matching
- [x] Bundled sample inspiration images (original art)
- [x] `InspirationAnalyzer` interface with the mock
- [x] Attribute validation and matching logic (test first)
- [x] Results, including missing pieces
- [x] Send matches to Build
- [x] The app says plainly that the analysis is simulated
- [x] Check at 360, 375, 390, 430 and 1280px, with a keyboard and with enlarged text
- [ ] Independent review, with findings fixed

## Initial Christmas release: installable iPhone web app
Starts after milestone 4. Deployment needs approval. See "Delivery" in ARCHITECTURE.md.
- [ ] Web app manifest, home-screen icons, standalone display and iOS metadata
- [ ] Safe areas, touch targets, scrolling and keyboard checked on a real iPhone
- [ ] Caching and updates: a new deployment reaches an installed app
- [ ] Vercel deployment over HTTPS, with all paths sent to `index.html`
- [ ] Short Safari "Add to Home Screen" instructions

## 5. Private closet
Needs approval to create a Supabase project.
- [ ] Tables, row-level security and private storage
- [ ] Two-account tests proving one user cannot reach another's data
- [ ] Sign-in, with public sign-up off
- [ ] Add, edit and delete clothing, with photos resized before upload
- [ ] Deleting or replacing a photo removes the old file (tested)
- [ ] Build and Saved work with owned items, and outfits persist

## 6. Real AI matching
Needs approval of the provider and its cost.
- [ ] Verify privacy terms, pricing and image support; record the findings
- [ ] Edge Function with user check, input limits, cost limits and response validation
- [ ] Remote analyzer; keep the mock for tests and demo mode
- [ ] Suggested attributes when adding clothing
- [ ] Match works with uploaded inspiration (such as Pinterest screenshots) and owned items

## 7. Final release
- [ ] End-to-end tests
- [ ] Security, privacy, performance and accessibility checks
- [ ] Decide whether a native iOS release is worthwhile
