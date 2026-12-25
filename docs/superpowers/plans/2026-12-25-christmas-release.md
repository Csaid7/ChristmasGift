# Initial Christmas Release: Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task by task.

**Goal:** A web app that installs to an iPhone home screen, keeps a steady layout, and picks up new versions, ready to deploy to Vercel.

**Architecture:** Expo's single-page export, served as static files. One shared `Screen` component owns page scrolling. A small `update` feature compares the running app with the deployed one. No service worker.

**Tech Stack:** Existing dependencies only.

**Spec:** `docs/PRD.md` (Delivery), `docs/ARCHITECTURE.md` (Delivery), `docs/DESIGN.md`

## Root causes found (WebKit and Chrome, eight window sizes)

| What was seen | Cause | Fix |
|---|---|---|
| iPhone tabs sit under the home indicator | Since SDK 58, Expo Router reports zero safe-area insets on web, and our layout used them | CSS `env()` values through `useSafeArea` |
| Long Match and Build pages end half empty on wide screens | The short left column scrolls away beside a long right one | Keep the left column in view (`position: sticky`) |
| Content sits 7px further left on long pages when scrollbars are visible | The scrollbar takes width only on pages that scroll | Always reserve its space |
| The app frame, with its navigation, can be pulled past the end in Safari | Nothing limited overscroll. Inferred from the styles: Windows browsers do not bounce | Contain overscroll |
| The outfit preview resizes when the iPhone keyboard opens | Its size used the visible height, which the keyboard reduces | Size it with the page's height (`useAppHeight`) |
| Side tabs are 42px tall | `minHeight` was on the wrapper, not the link inside it | Pad the link |

## Global constraints

- No deployment before the owner approves. No Supabase, real AI, purchases or new dependencies.
- Do not claim offline use. Native builds must keep working.
- Never discard her outfits to install an update without asking.

## Decisions

- **No service worker.** It would add offline use, but it is also the usual reason installed apps stay on old versions.
- **One JavaScript bundle on web** (`asyncRoutes: { web: false }`). Separate route files vanish on the next deployment, and an app left open would then fail to load a tab.
- **Update check:** when the app returns to the foreground, fetch the live page and compare its script names with the running ones. Refresh at once if there is nothing to lose; otherwise ask.
- **CI on GitHub, deployment on Vercel.** `master` accepts only pull requests that pass CI.

## Tasks

### 1. Layout
- [x] `src/components/ui/screen.tsx`, used by all four tabs
- [x] Sticky columns, reserved scrollbar space, contained overscroll, 44px side tabs, steady preview

### 2. Installable app
- [x] `public/manifest.json`, icons, iOS metadata, colors that follow the screen
- [x] `src/features/update/`: `isOutdated` (test first), `UpdateNotice` (test first)

### 3. Delivery
- [x] `vercel.json`: build, routing, caching, security headers
- [x] CI: web export and `scripts/check-export.js`

### 4. Verify and document
- [x] Code checks, Expo Doctor, export; WebKit and Chrome at phone, tablet and desktop sizes; full Match → Build → Saved flow; a simulated new deployment
- [ ] Independent review; fix the findings
- [x] `docs/RELEASE.md`, TASKS.md, ARCHITECTURE.md, README.md
