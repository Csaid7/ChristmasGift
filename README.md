# Laylah's Closet

A private digital wardrobe, made as a Christmas gift. Built with Expo, React Native and TypeScript.

The current version is a demo. You can browse sample clothes, match them to bundled inspiration pictures, build outfits and save them to a lookbook. The picture analysis is simulated; no AI service is used. Every item is an illustrated sample, and outfits last only until you refresh. Nothing is sent anywhere.

The first release is a web app that installs to an iPhone home screen. It needs a connection; there is no offline mode.

## Run it

Use Node 24 or 26.

```bash
npm install
npm run web      # opens in a browser
npm run check    # lint, types and tests
npm run build:web    # production website in dist/, with checks
```

## Learn more

- [Requirements](docs/PRD.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Design](docs/DESIGN.md)
- [Release guide](docs/RELEASE.md)
- [Tasks](docs/TASKS.md)

The clothing illustrations, inspiration pictures and icons are original. Fonts are used under the SIL Open Font License (see `assets/fonts/`).
