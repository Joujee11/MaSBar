# MaSBar (Makan Siang Bareng) — Product Requirements Document

**Document type:** PRD (Demo MVP)  
**Version:** 1.0  
**Status:** Ready for 1-hour build  
**Audience:** Product, design, engineering, AI coding agents  
**Timebox:** ≤ 60 minutes to a working Expo Go phone demo  

---

## 1. Executive Summary

**MaSBar** helps people answer: *“Where is everyone having lunch right now?”*

This PRD defines a **1-hour Demo MVP**: a convincing product preview on a phone via **Expo Go**. The demo proves the core loop with a mix of real and mock capabilities:

| Capability | Mode |
|---|---|
| BeReal-style lunch photo post | **REAL** |
| Movable map | **REAL** |
| Friends feed | **MOCK** |
| Friend locations | **MOCK** |
| Lunch activity heatmap | **MOCK** |

Success = one presenter posts ≥1 lunch photo, sees it beside mock friends in the feed, and explores a pan/zoom map with an obvious mock heatmap over **Jakarta SCBD / Sudirman**.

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

1. **Post** — Capture or pick a lunch photo (BeReal-style), add a place name, save locally.
2. **Feed** — Show mock friend lunch posts plus the presenter’s real post(s).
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
| 2 | Photo post | ≥1 lunch photo posted with a place name |
| 3 | Feed merge | Feed shows mock friends **and** the real post |
| 4 | Map + heat | Map pans/zooms; mock heatmap and friend pins are obvious |

Product metrics (DAU, D7 retention, posts/weekday) are deferred until a live multi-user build.

---

## 7. Goals

- Ship a **convincing MVP preview** in ≤ 60 minutes.
- Validate the narrative: post lunch → see “friends” → see where lunch is “busy” on a map.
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
- Configurable Lunch Moment hard gates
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

Exactly three P0 stories:

1. **As a** presenter, **I want to** post a BeReal-style lunch photo with a place name, **so that** I can show the core daily ritual.
2. **As a** presenter, **I want to** see a friends lunch feed that includes mock friends and my post, **so that** the social value is obvious.
3. **As a** presenter, **I want to** pan a map with a clear mock lunch heatmap and friend pins, **so that** discovery feels real-time and location-aware.

---

## 11. User Journey

```mermaid
flowchart LR
  A[EnterDisplayName] --> B[PostLunchPhoto]
  B --> C[AddPlaceName]
  C --> D[SaveLocally]
  D --> E[FeedMocksPlusMine]
  E --> F[MapMockHeatAndPins]
```

1. Open app in Expo Go → enter display name (once).
2. **Post** tab → pick/capture photo → enter place name → save.
3. **Feed** tab → see mock friends + own post on top.
4. **Map** tab → pan/zoom Jakarta SCBD → see mock heatmap + mock friend markers.

---

## 12. Functional Requirements

≤8 P0 requirements. Labeled **REAL** vs **MOCK**.

| ID | Type | Requirement |
|---|---|---|
| FR-REAL-01 | REAL | User can set a display name (simple field; no auth). |
| FR-REAL-02 | REAL | User can capture or pick one lunch photo via `expo-image-picker`. |
| FR-REAL-03 | REAL | User can attach a place name and save the post locally (memory and/or AsyncStorage). |
| FR-REAL-04 | REAL | Feed lists the user’s saved post(s) merged with mock posts, newest first. |
| FR-REAL-05 | REAL | Map is pan/zoomable, initial region **Jakarta SCBD / Sudirman**. |
| FR-MOCK-01 | MOCK | App includes a static fixture of friend lunch posts (name, photo, place, time). |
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
| NFR-05 | Permission failures degrade gracefully (library instead of camera; skip GPS). |

---

## 14. MVP Scope

### In (1-hour Demo MVP)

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

**REAL (local):** `{ id, displayName, placeName, photoUri, createdAt }`  

**MOCK fixtures:** friend posts, heat circle centers/radii/opacities, friend pin coordinates  

**Feed merge:** `sortByDate([...mockPosts, ...myPosts])`

### Explicit non-choice for this MVP

Do not store image bytes in a database. Do not require Supabase Storage for the 1-hour demo.

---

## 19. UX Considerations

- **BeReal-like post card:** large photo, display name, place name, relative time—minimal chrome.
- **Feed first impression:** mocks already populated so the app never looks empty before posting.
- **Map:** heatmap must read in &lt;3 seconds (“busier areas are hotter”); friend pins secondary.
- **Post flow:** one screen—pick photo → place name → save → navigate to Feed.
- **No settings / onboarding carousel** in the demo.
- Optional tiny “Demo data” note may live only if time remains; default is not to label mocks on-stage.

---

## 20. Acceptance Criteria

Demo script (all must pass):

1. **Given** Expo Go and the MaSBar project, **when** the presenter opens the app, **then** Feed, Post, and Map tabs are available.
2. **Given** the Post tab, **when** the presenter picks/captures a photo and enters a place name and saves, **then** the post appears in the Feed with their display name.
3. **Given** the Feed, **when** it loads, **then** mock friend lunch posts are visible alongside the presenter’s post.
4. **Given** the Map tab, **when** the presenter pans/zooms, **then** a clear mock heatmap and mock friend pins are visible over Jakarta SCBD / Sudirman.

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
| Minimum posts for demo | 1 real photo |

---

## Appendix A — REAL vs MOCK quick reference

| Feature | Demo MVP |
|---|---|
| Display name | REAL |
| Lunch photo upload | REAL (local) |
| Place name on post | REAL |
| Friends in feed | MOCK |
| Friend photos/locations | MOCK |
| Heatmap | MOCK |
| Map pan/zoom | REAL |
| Backend sync | OUT |

---

*End of PRD — MaSBar 1-Hour Demo MVP*
