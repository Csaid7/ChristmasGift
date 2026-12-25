# Release guide: Laylah's Closet

How the web app gets from a code change to her iPhone home screen.

## The pipeline

```text
branch --> pull request --> GitHub Actions "check" --> merge to master --> Vercel production --> installed app
                       \--> Vercel preview link
```

- **CI (continuous integration)** answers "is this change safe to merge?" GitHub Actions installs the exact dependency versions, then runs lint, types, tests and the production export. See `.github/workflows/ci.yml`.
- **CD (continuous deployment)** answers "how does merged code reach people?" Vercel watches the repository, builds each branch as a preview, and builds `master` as production. There are no deployment keys in GitHub.
- Both run `npm run build:web`, so a build that would fail on Vercel fails in CI first. It exports the site, then `scripts/check-export.js` checks files, icons and file names, and looks for common kinds of secrets.

## First deployment (owner only)

1. Merge the release pull request once its check is green.
2. Create a free Hobby account at [vercel.com](https://vercel.com/signup) with **Continue with GitHub**. Hobby is for personal, non-commercial use.
3. Choose **Add New > Project** and import `ChristmasGift`. Give Vercel access to this repository only.
4. Change no build settings; `vercel.json` has them. Add no environment variables; the demo needs none.
5. Press **Deploy**. This publishes the site.
6. Open the production address and work through the checks below.

From then on, every branch gets a preview link and every merge to `master` goes live (except after a rollback; see Updates). Previews may ask for a Vercel sign-in; the production address must not.

Anyone with the production address can open the demo. It holds no private data, and it asks search engines not to list it.

## Protect master

On GitHub: **Settings > Rules > Rulesets > New ruleset > New branch ruleset**.

1. Name it `Protect master` and set enforcement to **Active**.
2. Under target branches, add the default branch.
3. Turn on **Require a pull request before merging**, with 0 required approvals. You cannot approve your own pull request.
4. Turn on **Require status checks to pass** and add `check`.
5. Keep **Block force pushes** and **Restrict deletions** on.

Optional: in the Vercel project settings, look for **Deployment Checks** and select the same `check`, so production also waits for the run on `master`.

## Install on an iPhone

1. Open the production address in **Safari**.
2. Tap **Share** (it may be behind the **...** button), then **Add to Home Screen**.
3. If there is an **Open as Web App** switch, leave it on. Tap **Add**.
4. Open **Laylah's Closet** from the home screen.

Remove any older icon first. An icon points at the address it was added from, so one added from a computer on your Wi-Fi will not work elsewhere.

## Updates

- Safari checks for a new `index.html` every time the app starts. Scripts, fonts and pictures have names based on their contents, so they can be cached for a year and never go stale.
- An installed app can also stay in memory for days. When it is reopened, it compares itself with the live site. If its scripts or styles have changed, it refreshes at once, or asks first if that would clear outfits. Smaller changes, such as the page title, arrive the next time the app starts.
- iOS keeps the icon and name from the day the app was added. To change those, remove it and add it again.
- **There is no offline mode.** Opening the app needs a connection.

To undo a bad release, use **Instant Rollback** in Vercel. The Hobby plan can return only to the previous deployment. Then:

1. Revert the change on `master` through a pull request.
2. **Promote the new deployment to production in Vercel.** A rollback turns automatic releases off, so until you do this, later merges will not go live.

## Checks on real devices

Automated checks use desktop builds of WebKit and Chrome. They cannot prove how a real iPhone behaves.

**iPhone, in Safari and again from the home screen**
- [ ] The icon and name look right; the home-screen app opens without Safari's bars
- [ ] The clock is readable on the welcome screen and in the closet
- [ ] The tabs sit above the home indicator, on all four tabs, on short and long pages
- [ ] Pulling past the top or bottom moves only the page, not the tabs
- [ ] Swiping up from the category tiles scrolls the page
- [ ] Match > Send to Build > name it > Save > open it from Saved
- [ ] Typing a name does not zoom the page, and the layout returns to normal when the keyboard closes
- [ ] Turning the phone sideways and back leaves nothing under the notch
- [ ] After a new deployment, reopening the app shows the new version

**Mac, in Safari and Chrome**
- [ ] The side navigation stays still while long Match and Build pages scroll
- [ ] The picture (Match) and preview (Build) stay in view beside the long column
- [ ] Titles do not shift sideways between tabs
- [ ] A short window and a narrow window both look right
