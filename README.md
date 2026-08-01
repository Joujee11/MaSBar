# MaSBar (Makan Siang Bareng)

**MaSBar** helps people answer: *Where is everyone having lunch right now?*

This repository is the **Demo MVP**: an Expo Go–friendly app with a real lunch photo post, mock friends feed, and a Jakarta SCBD map with mock heat and pins.

## Documentation

- [Product Requirements (PRD)](docs/PRD.md)
- [Technical RFC — Demo MVP](docs/RFC-0001-demo-mvp.md)

## Requirements

- Node.js 18+
- [Expo Go](https://expo.dev/go) on your phone (SDK 54)

## Local development

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go (Android) or the Camera app (iOS).

## EAS Update (shareable preview)

After linking the project to Expo (`eas init`) and logging in (`eas login`):

```bash
npx eas-cli update --branch preview --message "Demo MVP"
```

Open the update in **Expo Go** using the link shown in the CLI or on [expo.dev](https://expo.dev) under this project’s **Updates** tab. The app slug is `masbar`.

## Stack

- Expo SDK 54, Expo Router, React Native Maps
- Session-local posts (no backend in this MVP)

## License

Private demo — see repository owner for terms.
