# Pocket Gallery

A React Native + Expo app for searching and saving open-access artworks from the Cleveland Museum of Art.

## Features
- Search artworks by keyword and paginate results.
- Artwork detail view with available metadata.
- Save and remove favourites in local SQLite; saved records are available offline.
- High contrast and data saver settings persisted in SQLite.
- Loading, empty, retry and error feedback.
- Accessible labels for controls and artwork images.
- Data saver mode prevents automatic loading of search-result images; tap the placeholder to load.

## Technology
- React Native / Expo
- Cleveland Museum of Art Open Access API (no API key)
- SQLite using Expo SQLite and Drizzle ORM

## Run locally

# Requirements
- Node.js LTS
- Git
- Visual Studio Code (recommended)
- Expo Go on a compatible mobile device (optional)

# Installation and setup

1. Open a terminal or Command Prompt.
2. Clone the GitHub repository:

   ```bash
   git clone https://github.com/Anup13579/pocket-gallery.git
   ```

3. Open the project folder:

   ```bash
   cd pocket-gallery
   ```

4. Install the project dependencies:

   ```bash
   npm install
   ```

5. Start the Expo development server:

   ```bash
   npx expo start
   ```

6. Install Expo Go on your compatible phone and scan the QR code displayed in the terminal or browser.

   Alternatively, press `a` to open the app in an Android emulator if one is configured.

# Expo SDK information

The project uses Expo SDK 58.

To check the installed Expo version and package compatibility, run:

```bash
npx expo --version
npx expo install --check
```

If Expo reports incompatible package versions, use the recommended Expo-compatible versions before continuing.

## API
Base URL: https://openaccess-api.clevelandart.org/api/artworks/

Search includes `has_image=1`, `cc0=1`, `limit`, `skip`, and selected fields. The app attributes collection information to the Cleveland Museum of Art.

## Project structure
- `api/` API client and data types
- `components/` reusable artwork card
- `db/` Drizzle schema, SQLite connection and repository
- `design/` three initial digital wireframes
- `hooks/` search logic and settings context
- `screens/` search, detail, saved and settings screens

## GitHub
Intended remote: https://github.com/Anup13579/pocket-gallery.git

To connect this extracted folder to your repository (only if it is not already connected):
```bash
git remote add origin https://github.com/Anup13579/pocket-gallery.git
```
Commit and push:
```bash
git add .
git commit -m "Build Pocket Gallery application"
git push -u origin main
```

## Before submission
- Verify Expo package compatibility on your computer.
- Run `npm run typecheck` and fix any reported issues.
- Test on a real phone: no results, offline saved artworks, long titles, high contrast, data saver, rapid searches, and app restart.
- Record your own screenshots and observations in the report. Do not claim tests passed until you have run them.
- Create required Git tags after the relevant commits:
  ```bash
  git tag before-test
  git push origin before-test
  git tag v1-final
  git push origin v1-final
  ```

## Academic note
This is a starter implementation, not a guarantee of a particular grade. Review, run, test, understand, and adapt it yourself. Keep a record of your actual design decisions and test results.
