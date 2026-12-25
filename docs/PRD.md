# Product requirements: Laylah's Closet

A private, Clueless-inspired digital wardrobe, made as a Christmas gift for one person. She can photograph her clothes, match them to outfit inspiration, build outfits and save her favorites.

**Success:** she opens it on her phone, it feels made for her, and it helps her get dressed.

## Delivery

She uses an iPhone. The first release is a web app she installs from Safari and opens from her home screen. It must not need Expo Go, TestFlight or the App Store. The code stays compatible with native Expo builds for a possible iOS release later.

It ships after demo matching (milestone 4), so the gift opens with a working closet, matcher, builder and lookbook. Do not claim offline use or native iOS features unless they are built and verified.

## Modes

| | Demo mode | My closet |
|---|---|---|
| Clothing | Bundled sample items | Items owned by the signed-in user |
| Sign-in | Not needed | Required |
| Labeling | A visible "Demo" label on every tab and "Sample" on every item | None |
| Match, Build, Saved | Work, using samples only | Work, using owned items only |

The two modes never mix. A demo result is worded as a sample ("From the sample closet"), never as something she owns. Samples are never written to her account.

## Features and acceptance criteria

### Welcome
- A personalized Christmas welcome screen leads into the closet.
- Its text ships in public website code, so it contains nothing private.

### Closet
- Add an item with a photo, category, type, color, pattern and style; edit and delete it.
- Browse a three-column photo grid with horizontally scrolling categories and filters.
- The add button is always reachable and has an accessible label.
- Items survive a reload and appear on another signed-in device.
- Deleting an item used in a saved outfit warns first; the outfit stays, with an empty slot.
- Deleting an item or replacing its photo also deletes the old photo file.

### Match
- In My closet, upload an inspiration image and see its extracted attributes. In demo mode, choose one of the bundled sample inspiration images instead.
- See strong matches, alternatives and missing pieces.
- In My closet, every result is an item owned by the signed-in user. In demo mode, every result is a sample.
- The same attributes and closet always give the same result.
- If analysis fails or returns invalid data, a clear message offers a retry. Nothing is guessed.
- Selected matches transfer to Build.

### Build
- Slots: top, bottom, dress, shoes, outerwear, accessory.
- Each slot can be filled, replaced or cleared.
- Choosing a dress clears top and bottom; choosing a top or bottom clears the dress. The app says so before the choice.
- The whole outfit can be cleared.

### Saved
- Name, save, view, reopen, edit and delete outfits.
- Deleting asks for confirmation. Reopening an outfit, or leaving an edit, asks first if unsaved work would be lost.
- Saving an outfit requires a name (up to 40 characters) and at least one item.
- In My closet, outfits survive a reload and sync between devices. Demo outfits last only until the app is closed or refreshed, and the app says so.

### Privacy
- Public sign-up is off. The account is created by the project owner.
- Signed-out visitors and a second test account cannot read or change her records or photos.
- Personal photos are not sent to an AI provider until its privacy terms and pricing are verified and approved (see TASKS.md).

## Not in the MVP
Virtual try-on, drag and drop, public sign-up, social sharing, shopping links, dark mode, native app-store releases.
