# MaSBar (Makan Siang Bareng)

**MaSBar** helps people answer: *Where is everyone having lunch right now?*

This repository is the **Demo MVP**: an Expo Go app with a BeReal-style post-to-view feed, real lunch photo + location posting, mock friends feed, and a Jakarta SCBD map with mock heat and pins.

**Repository:** [github.com/Joujee11/MaSBar](https://github.com/Joujee11/MaSBar)

## Live demo (Expo Go)

Install [Expo Go](https://expo.dev/go) (SDK 54) on your phone, then open:

**[Open MaSBar preview in Expo Go](https://expo.dev/p/@joujee11/masbar?channel-name=preview)**

| Link | Use |
|---|---|
| [Expo Go preview](https://expo.dev/p/@joujee11/masbar?channel-name=preview) | Reviewers — open on phone with Expo Go installed |
| [Expo project dashboard](https://expo.dev/accounts/joujee11/projects/masbar) | Updates, build history, project settings |

> **First publish:** the preview link goes live after a one-time EAS setup on a machine logged into Expo. See [Publish an update](#publish-an-update-maintainers) below.

### Demo script

1. Open the app — **Feed**, **Post**, and **Map** tabs are available.
2. On **Feed**, friend posts are locked until you post (BeReal-style “Post to view”).
3. On **Post**, capture or pick a lunch photo, attach a location, and save.
4. Return to **Feed** — your post appears alongside mock friend lunch posts.
5. Tap a place name on any post — the device maps app opens at that location.
6. On **Map**, pan and zoom over Jakarta SCBD / Sudirman — mock heat circles and friend pins are visible.

## Documentation

- [Product Requirements (PRD)](docs/PRD.md)
- [Technical RFC — Demo MVP](docs/RFC-0001-demo-mvp.md)
- [RFC — Post-to-view, location, maps links](docs/RFC-0002-post-to-view-location.md)

## Requirements

- Node.js 18+
- [Expo Go](https://expo.dev/go) on your phone (SDK 54)

## Local development

```bash
npm install
npm start
```

Scan the QR code with Expo Go (Android) or the Camera app (iOS).

## Publish an update (maintainers)

One-time setup (requires an [Expo account](https://expo.dev/signup) — free):

```bash
npm install -g eas-cli   # or: npx eas-cli
eas login
eas init --account joujee11
```

Publish or refresh the shareable preview:

```bash
npm run update:preview
```

The CLI prints a QR code and link. The stable reviewer URL is:

`https://expo.dev/p/@joujee11/masbar?channel-name=preview`

## Stack

- Expo SDK 54, Expo Router, React Native Maps, expo-updates (EAS Update)
- Session-local posts with real GPS / map-pin location (no backend in this MVP)

## License

Private demo — see repository owner for terms.
