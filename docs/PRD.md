# MaSBar (Makan Siang Bareng) — Product Requirements Document

**Document type:** PRD (Demo MVP)  
**Version:** 1.1  
**Status:** Ready for demo (post-to-view + location)  
**Audience:** Product, design, engineering, AI coding agents  
**Timebox:** ≤ 60 minutes to a working Expo Go phone demo  

---

## 1. Executive Summary

**MaSBar** helps people answer: *“Where is everyone having lunch right now?”*

This PRD defines a **1-hour Demo MVP**: a convincing product preview on a phone via **Expo Go**. The demo proves the core loop with a mix of real and mock capabilities:

| Capability | Mode |
|---|---|
| BeReal-style lunch photo post | **REAL** |
| Post-to-view feed gate | **REAL** (session) |
| GPS / map-pin location on post | **REAL** |
| Open location in maps app | **REAL** |
| Movable map | **REAL** |
| Friends feed | **MOCK** |
| Friend locations | **MOCK** |
| Lunch activity heatmap | **MOCK** |

Success = one presenter opens a **locked** feed, posts ≥1 lunch photo with a **real location**, unlocks the feed to see mock friends, taps a place name to open maps, and explores a pan/zoom map with an obvious mock heatmap over **Jakarta SCBD / Sudirman**.

Live multi-user social, computed heatmaps, auth, and Supabase persistence are **out of this MVP** (see Future Scope).

---

## 2. Background

Office workers and students decide where to eat lunch every weekday with incomplete information. Maps show historical busyness, review apps show ratings, and chat requires manually asking friends. None create a lightweight daily ritual around *who is eating where right now*. MaSBar is designed as that ritual—inspired by BeReal’s authentic daily photo moment, scoped to lunch.

---

## 3. Problem Statement

Finding lunch is a daily friction point:

- People do not know where friends or coworkers are eating.
- Popular nearby spots are hard to sense in real time.
- Asking in chat every day does not scale.
- Review and maps products do not create a social lunch moment.

Result: decision fatigue, missed chances to join friends, and crowded or uninspired choices.

---

## 4. Proposed Solution

### Demo MVP (this document)

A mobile Expo app with three tabs:

1. **Post** — Capture or pick a lunch photo (BeReal-style), attach a real location (GPS or map pin), save locally.
2. **Feed** — Locked until the user posts; then show mock friend lunch posts plus the presenter’s real post(s).
3. **Map** — Pan/zoom Jakarta SCBD with a clear **mock heatmap** and **mock friend pins**.

### Full product (vision only)

Daily **Lunch Moment**, real friends graph, opt-in public posts, and live aggregated heatmaps of where people are eating today.

---

## 5. Product Vision

Become the default weekday ritual for social lunch discovery: one authentic lunch photo, instant visibility into friends’ meals, and a live sense of nearby lunch energy—without turning into a generic social network or restaurant review platform.

---

## 6. Success Metrics

For the 1-hour Demo MVP, success is binary demo completion:

| # | Metric | Pass criteria |
|---|---|---|
| 1 | App launch | Opens in Expo Go on the presenter’s phone |
| 2 | Photo post | ≥1 lunch photo posted with a location (coords + place name) |
| 3 | Feed unlock | Feed locked until post; then shows mock friends **and** the real post |
| 4 | Map + heat | Map pans/zooms; mock heatmap and friend pins are obvious |
| 5 | Maps deep link | Tapping any place name opens the device maps app |

Product metrics (DAU, D7 retention, posts/weekday) are deferred until a live multi-user build.

---

## 7. Goals

- Ship a **convincing MVP preview** in ≤ 60 minutes.
- Validate the narrative: locked feed → post lunch with location → unlock friends → tap place → map discovery.
- Keep implementation local-first so backend setup cannot block the demo.

---

## 8. Non-Goals

Out of Demo MVP (do not build in the hour):

- Supabase / any required backend (unless fully pre-wired before minute 0)
- Auth (OTP, OAuth, accounts)
- Live friends, invite rooms, contacts sync
- Heatmap computed from real posts
- Push notifications, Places autocomplete
- App Store / Play / EAS production builds
- Comments, reactions, DMs, reviews, reservations
- Configurable Lunch Moment hard gates (session-only gate in v1.1; daily window deferred)
- Visual polish systems, brand motion, multi-theme

---

## 9. User Personas

### Persona: Demo Presenter (primary)

- Office worker or builder showing MaSBar on stage or to teammates.
- Has Expo Go installed; one phone.
- Needs a fast path: post a lunch photo and show social + map “magic” via mocks.

*(End-user personas for the live product—coworkers, students, new hires—are assumed but not required for this demo build.)*

---

## 10. User Stories

Exactly four P0 stories:

1. **As a** presenter, **I want to** post a BeReal-style lunch photo with a real location, **so that** I can show the core daily ritual.
2. **As a** user, **I want to** post my lunch before I can see friends' posts, **so that** the daily ritual feels authentic like BeReal.
3. **As a** presenter, **I want to** see a friends lunch feed that includes mock friends and my post after I post, **so that** the social value is obvious.
4. **As a** presenter, **I want to** pan a map with a clear mock lunch heatmap and friend pins, **and tap any place name to open maps**, **so that** discovery feels real-time and location-aware.

---

## 11. User Journey

```mermaid
flowchart LR
  A[OpenApp] --> B[FeedLocked]
  B --> C[PostLunchPhoto]
  C --> D[AttachLocation]
  D --> E[SaveLocally]
  E --> F[FeedUnlocked]
  F --> G[FeedMocksPlusMine]
  G --> H[MapMockHeatAndPins]
  G --> I[TapPlaceOpensMaps]
```

1. Open app in Expo Go → **Feed is locked** (BeReal-style overlay).
2. **Post** tab → pick/capture photo → attach location (GPS or map pin + place name) → save.
3. **Feed** tab → unlocks → see mock friends + own post on top.
4. Tap any **place name** on a post → device maps app opens at coordinates.
5. **Map** tab → pan/zoom Jakarta SCBD → see mock heatmap + mock friend markers.

---

## 12. Functional Requirements

P0 requirements. Labeled **REAL** vs **MOCK**.

| ID | Type | Requirement |
|---|---|---|
| FR-REAL-01 | REAL | User can set a display name (simple field; no auth). |
| FR-REAL-02 | REAL | User can capture or pick one lunch photo via `expo-image-picker`. |
| FR-REAL-03 | REAL | User can attach a **location bundle** (`latitude`, `longitude`, `placeName`) and save the post locally (session memory). |
| FR-REAL-04 | REAL | Feed lists the user’s saved post(s) merged with mock posts, newest first (after unlock). |
| FR-REAL-05 | REAL | Map is pan/zoomable, initial region **Jakarta SCBD / Sudirman**. |
| FR-REAL-06 | REAL | Feed is locked until the user saves ≥1 post this session; locked state shows BeReal-style blurred overlay + CTA to Post tab. |
| FR-REAL-07 | REAL | Each post stores `latitude`, `longitude`, and `placeName` linked together at post time. |
| FR-REAL-08 | REAL | GPS is attempted on save; if denied, user must set place name manually and pick a pin on an embedded map. |
| FR-REAL-09 | REAL | Tapping any post's place name (user or mock) opens Google Maps / Apple Maps / default maps app via deep link. |
| FR-MOCK-01 | MOCK | App includes a static fixture of friend lunch posts (name, photo, place, time, location). |
| FR-MOCK-02 | MOCK | Map shows 8–15 pre-placed heatmap circles (no aggregation from posts). |
| FR-MOCK-03 | MOCK | Map shows fixed mock friend location markers. |

---

## 13. Non-Functional Requirements

| ID | Requirement |
|---|---|
| NFR-01 | Runs on **Expo Go** (recent iOS/Android); no store submission. |
| NFR-02 | Single-device demo; no multi-user sync required. |
| NFR-03 | Photo persistence is **best-effort local-first**; network optional. |
| NFR-04 | Feed and map remain usable offline using fixtures + local posts. |
| NFR-05 | Permission failures degrade gracefully (library instead of camera; map pin instead of GPS). |

---

## 14. MVP Scope

### In (1-hour Demo MVP)

- Post-to-view feed gate (session)
- Real location on posts (GPS + map pin fallback)
- Tappable place names → maps app deep link
- 3 tabs: **Feed · Post · Map**
- Display name
- BeReal-style photo post (1 minimum)
- Local save of user posts
- Mock friends feed fixtures
- Movable map + mock heatmap circles + mock friend pins
- Mock region locked to Jakarta SCBD / Sudirman

### Out

Everything in Non-Goals, plus any stretch polish.

### Kill switches if slipping

| If behind on… | Kill / simplify |
|---|---|
| Persistence | Skip AsyncStorage; keep post in React state only |
| Display name UI | Hardcode a name |
| Place name | Make caption optional |
| Map density | Fewer circles; skip marker callouts |
| Camera | Photo library only |
| Map pin picker slow | Default pin to Jakarta SCBD center |

---

## 15. Future Scope

- Supabase Storage + `posts` table for durable photo hosting
- Auth and real profiles
- Live friends / lunch rooms / invite codes
- Heatmap aggregated from real public/room posts
- Lunch Moment window (default 11:00–14:00) with prompts
- Reactions, richer map filters, Places autocomplete
- EAS builds and store release
- Privacy modes and anonymized city-wide discovery

---

## 16. Assumptions

- Presenter has **Expo Go** installed before the hour.
- Demo uses **one phone**; audience understands friends/heatmap are fixtures.
- Mock data set in Jakarta SCBD is acceptable for the narrative.
- Camera or photo library permission will be grantable on the demo device.
- Backend is not required to tell the product story in this preview.

---

## 17. Risks

| Risk | Impact | Mitigation |
|---|---|---|
| Camera permission denied | Cannot capture | Fall back to photo library |
| `react-native-maps` setup eats time | Map incomplete | Start from Expo template with maps; reduce pin features |
| Supabase config rabbit hole | Miss demo | **Local-first default**; Supabase only if pre-wired |
| Heatmap looks empty/fake | Weak discovery story | Use 8–15 dense mock circles in one CBD cluster |
| Expo SDK / Expo Go mismatch | App won’t open | Pin SDK compatible with installed Expo Go |

---

## 18. Technical Considerations

### Stack (locked for 60 minutes)

| Layer | Choice |
|---|---|
| Client | Expo + Expo Router (Expo Go) |
| Navigation | 3 tabs: Feed, Post, Map |
| Camera | `expo-image-picker` |
| Location | `expo-location` (GPS + reverse geocode) |
| Maps deep link | `expo-linking` |
| State | React state + optional AsyncStorage |
| Map | `react-native-maps` |
| Mocks | `src/mocks/*.ts` (friends, posts, heat points) |
| Backend | Deferred (Supabase = Future Scope) |

### Architecture

```mermaid
flowchart LR
  ExpoApp[ExpoApp] --> LocalState[LocalStateOrAsyncStorage]
  ExpoApp --> Mocks[MockFixtures]
  ExpoApp --> MapView[ReactNativeMaps]
  Mocks --> Feed[FeedTab]
  LocalState --> Feed
  Mocks --> MapView
```

### Data

**REAL (local):** `{ id, displayName, photoUri, createdAt, location: { latitude, longitude, placeName } }`  

**MOCK fixtures:** friend posts, heat circle centers/radii/opacities, friend pin coordinates  

**Feed merge:** `sortByDate([...mockPosts, ...myPosts])`

### Explicit non-choice for this MVP

Do not store image bytes in a database. Do not require Supabase Storage for the 1-hour demo.

---

## 19. UX Considerations

- **BeReal-like post card:** large photo, display name, tappable place name, relative time—minimal chrome.
- **Feed first impression:** locked until user posts; BeReal-style "Post to view" overlay when locked.
- **Map:** heatmap must read in &lt;3 seconds (“busier areas are hotter”); friend pins secondary.
- **Post flow:** one screen—pick photo → attach location → save → navigate to Feed (unlocked).
- **No settings / onboarding carousel** in the demo.
- Optional tiny “Demo data” note may live only if time remains; default is not to label mocks on-stage.

---

## 20. Acceptance Criteria

Demo script (all must pass):

1. **Given** Expo Go and the MaSBar project, **when** the presenter opens the app, **then** Feed, Post, and Map tabs are available.
2. **Given** no post this session, **when** Feed loads, **then** friend posts are hidden/blurred and "Post to view" CTA is shown.
3. **Given** the Post tab, **when** the presenter picks/captures a photo, attaches a location, and saves, **then** the post appears in the Feed with their display name and place.
4. **Given** the Feed after posting, **when** it loads, **then** mock friend lunch posts are visible alongside the presenter’s post.
5. **Given** any post with location, **when** the user taps the place name, **then** the device maps app opens at those coordinates.
6. **Given** the Map tab, **when** the presenter pans/zooms, **then** a clear mock heatmap and mock friend pins are visible over Jakarta SCBD / Sudirman.

---

## 21. Milestones

Build schedule for the Demo MVP (not multi-week phases):

```mermaid
flowchart LR
  A[0to12 ScaffoldTabsMocks] --> B[12to30 PostToFeed]
  B --> C[30to50 MapHeatPins]
  C --> D[50to60 PhoneDemo]
```

| Minutes | Deliverable | Kill if slipping |
|---|---|---|
| 0–12 | Expo app, 3 tabs, mock feed rendering | Skip AsyncStorage; hardcode display name |
| 12–30 | Image picker → save post → Feed merge | Skip place validation; caption optional |
| 30–50 | Map + mock heatmap circles + mock pins | Fewer circles; skip pin callouts |
| 50–60 | Expo Go on phone; fix permissions | Library-only if camera fails |

**No stretch goals inside the hour.** If ahead of schedule: allow a 2nd/3rd personal lunch photo only.

---

## 22. Open Questions

No blockers. Defaults locked:

| Topic | Decision |
|---|---|
| Mock map region | Jakarta SCBD / Sudirman |
| Photo persistence | Local-first (state / AsyncStorage) |
| Supabase | Post-demo / Future Scope unless pre-wired before minute 0 |
| Mock disclosure in UI | Off by default for stage demo |
| Feed lock reset | Per app session (reload clears) |
| Location fallback | Manual place name + map pin pick |
| Minimum posts for demo | 1 real photo with location |

---

## Appendix A — REAL vs MOCK quick reference

| Feature | Demo MVP |
|---|---|
| Display name | REAL |
| Lunch photo upload | REAL (local) |
| Location on post | REAL (GPS or map pin) |
| Post-to-view feed gate | REAL (session) |
| Open place in maps app | REAL |
| Friends in feed | MOCK |
| Friend photos/locations | MOCK |
| Heatmap | MOCK |
| Map pan/zoom | REAL |
| Backend sync | OUT |

---

*End of PRD — MaSBar Demo MVP v1.1*
