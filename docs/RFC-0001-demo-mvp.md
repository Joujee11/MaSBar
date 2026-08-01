# RFC-0001: MaSBar 1-Hour Demo MVP (Technical Design)

| Field | Value |
|---|---|
| **RFC** | 0001 |
| **Title** | MaSBar Expo Go Demo MVP |
| **Status** | Proposed |
| **Related** | [PRD.md](./PRD.md) v1.0 (superseded by v1.1 for feed/location) |

> **Note:** Feed gating, location capture, and maps deep links are specified in [RFC-0002](./RFC-0002-post-to-view-location.md). Sections 4.4 (Feed), 4.5 (Post location), and 4.9 (LunchCard) of this RFC are superseded for those features.
| **Timebox** | ≤ 60 minutes to phone demo |
| **Audience** | Engineers, AI coding agents |

---

## 1. Summary

Build a three-tab Expo Go app that demos MaSBar’s core loop: the presenter posts one BeReal-style lunch photo (session-local), sees it beside **bundled mock friend posts** in a feed, and pans a Jakarta SCBD map with a **mock Circle heatmap** and mock friend pins. No backend, no AsyncStorage, no live social graph.

---

## 2. Motivation

Per [PRD.md](./PRD.md), success is a convincing on-phone preview in one hour—not a production social system. Backend/auth/live heatmaps burn the clock. This RFC freezes the engineering path so implementers scaffold once and hit the PRD demo script.

---

## 3. Goals / Non-Goals

### Goals

- Satisfy PRD acceptance (§20): Expo Go launch, ≥1 real post, feed merge, movable map + obvious mock heat/pins.
- Map every P0 FR (`FR-REAL-*`, `FR-MOCK-*`) to a concrete module.
- Stay local-first and offline-tolerant for mocks.

### Non-Goals

- Supabase, auth, rooms, Realtime, computed heatmaps, Places, push, EAS/store builds, AsyncStorage persistence, remote mock image URLs.

---

## 4. Detailed Design

### 4.1 Folder layout

```text
app/
  _layout.tsx                 # Root layout; wrap PostsProvider
  (tabs)/
    _layout.tsx               # Tabs: Feed | Post | Map
    index.tsx                 # Feed
    post.tsx                  # Post
    map.tsx                   # Map
assets/
  mocks/
    friend-1.jpg … friend-5.jpg
src/
  types/lunch.ts
  state/PostsContext.tsx
  mocks/friends.ts
  mocks/heat.ts
  mocks/pins.ts
  mocks/region.ts
  components/LunchCard.tsx
  lib/feed.ts                 # merge + sort helper
```

### 4.2 Types

```ts
// src/types/lunch.ts
import type { ImageSourcePropType } from 'react-native';

export type LunchPost = {
  id: string;
  displayName: string;
  placeName: string;
  createdAt: number; // Date.now()
  /** User posts: file:// or picker uri. Mock posts: bundled require() source. */
  photo: string | ImageSourcePropType;
  isMock?: boolean;
};

export type HeatCircle = {
  id: string;
  latitude: number;
  longitude: number;
  radius: number;   // meters
  fillOpacity: number;
};

export type FriendPin = {
  id: string;
  title: string;
  latitude: number;
  longitude: number;
};
```

### 4.3 State (session-only) — FR-REAL-01, FR-REAL-03, FR-REAL-04

`PostsProvider` in React Context:

| Field | Type | Notes |
|---|---|---|
| `displayName` | `string` | Default `"You"` until set on Post tab |
| `setDisplayName` | `(name: string) => void` | |
| `myPosts` | `LunchPost[]` | Newest-first push |
| `addPost` | `(input: Omit<LunchPost, 'id' \| 'createdAt' \| 'isMock'>) => void` | Generates `id` + `createdAt` |

**Contract:** State lives for one Expo Go JS session. App kill / full reload clears user posts. Do **not** use AsyncStorage in this MVP.

### 4.4 Feed merge — FR-REAL-04, FR-MOCK-01

```ts
// src/lib/feed.ts
export function mergeFeed(myPosts: LunchPost[], mockPosts: LunchPost[]): LunchPost[] {
  return [...myPosts, ...mockPosts].sort((a, b) => b.createdAt - a.createdAt);
}
```

Mock posts: **3–5** friends in `src/mocks/friends.ts`, each `photo: require('../../assets/mocks/friend-N.jpg')`, `isMock: true`, `createdAt` staggered within the last few hours.

**Kill switch:** If bundling assets blocks the clock, replace `photo` with a solid-color `View` avatar in `LunchCard` (no remote URLs).

### 4.5 Screen contracts

#### Feed (`app/(tabs)/index.tsx`)

- **Reads:** `mergeFeed(myPosts, MOCK_FRIEND_POSTS)`
- **Renders:** `FlatList` of `LunchCard` (large photo, name, place, relative time)
- **Empty user posts:** still shows mocks (feed never empty)

#### Post (`app/(tabs)/post.tsx`) — FR-REAL-01, FR-REAL-02, FR-REAL-03

- **Inputs:** display name `TextInput` (show if empty/default), place name `TextInput`, photo preview
- **Actions:**
  1. `ImagePicker.launchCameraAsync` or `launchImageLibraryAsync` (library fallback if camera denied)
  2. `addPost({ displayName, placeName, photo: uri })`
  3. `router.push('/')` (Feed)
- **Validation:** photo required; place name preferred but skippable if slipping (PRD kill switch)

#### Map (`app/(tabs)/map.tsx`) — FR-REAL-05, FR-MOCK-02, FR-MOCK-03

- **Reads:** `SCBD_REGION`, `MOCK_HEAT_CIRCLES` (8–15), `MOCK_FRIEND_PINS`
- **Renders:** `MapView` + `Circle[]` + `Marker[]`
- **Behavior:** pan/zoom only; no clustering math; no heat from `myPosts`
- **UI label:** “Busy now” / “Lunch activity” — no on-screen “demo data” disclaimer (PRD default)

### 4.6 Map region — FR-REAL-05

```ts
// src/mocks/region.ts
export const SCBD_REGION = {
  latitude: -6.225,
  longitude: 106.809,
  latitudeDelta: 0.04,
  longitudeDelta: 0.04,
};
```

Heat circles and friend pins must sit inside this viewport so the heatmap reads in &lt;3 seconds.

### 4.7 Mock heatmap — FR-MOCK-02

```ts
// src/mocks/heat.ts — 8–15 entries
// Example shape:
{ id: 'h1', latitude: -6.2245, longitude: 106.808, radius: 180, fillOpacity: 0.35 }
```

Use warm fill color (e.g. orange/red) with varying `radius` / `fillOpacity` for fake density. No aggregation from posts.

### 4.8 Mock pins — FR-MOCK-03

```ts
// src/mocks/pins.ts — align titles with mock friend display names
{ id: 'p1', title: 'Raka', latitude: -6.226, longitude: 106.810 }
```

### 4.9 Component: `LunchCard`

Shared BeReal-like card for Feed. Accepts `LunchPost`. Handles both URI strings (`{ uri }`) and `ImageSourcePropType` from `require()`.

---

## 5. Architecture

```mermaid
flowchart LR
  Tabs[ExpoRouterTabs] --> Feed[FeedScreen]
  Tabs --> Post[PostScreen]
  Tabs --> Map[MapScreen]
  Post --> Ctx[PostsContext]
  Feed --> Ctx
  Feed --> MockFriends[mocks/friends]
  Feed --> Merge[lib/feed.mergeFeed]
  Map --> Heat[mocks/heat]
  Map --> Pins[mocks/pins]
  Map --> Region[mocks/region]
  Map --> MapView[react-native-maps]
  MockFriends --> Assets[assets/mocks]
```

**Stack**

| Layer | Choice |
|---|---|
| Client | Expo + Expo Router (Expo Go) |
| Camera | `expo-image-picker` |
| State | React Context (session-only) |
| Map | `react-native-maps` |
| Mocks | TS fixtures + bundled JPGs |
| Backend | None |

---

## 6. Alternatives Considered

| Alternative | Why rejected |
|---|---|
| Supabase Storage first | Config/RLS burns the hour; PRD defers backend |
| AsyncStorage for posts | Extra work; picker URIs can stale after reload; session demo does not need it |
| Remote placeholder image URLs | Demo fails offline / flaky Wi‑Fi |
| Mapbox / native heatmap SDK | Needs custom dev client; not Expo Go friendly |
| Lunch rooms / invite codes | Multi-user scope; out of Demo MVP |
| Computed heatmap from posts | Contradicts mock-first demo; more code |

---

## 7. Implementation Plan (60 minutes)

| Minutes | File tasks | Kill if slipping |
|---|---|---|
| 0–12 | `npx create-expo-app`; tabs layout; `LunchPost` type; `MOCK_FRIEND_POSTS` + 3–5 assets; Feed renders mocks | Hardcode display name `"You"`; fewer friends |
| 12–30 | `PostsContext`; Post screen picker + place name + `addPost`; Feed merge; navigate to Feed | Place name optional; library-only picker |
| 30–50 | Map screen + `SCBD_REGION` + heat Circles + Markers | Fewer circles; skip marker callouts |
| 50–60 | Expo Go on phone; camera/library permissions; dry-run PRD script | Library-only if camera fails |

**Ahead of schedule only:** allow 2nd/3rd personal photo. No other stretch work.

### Dependency install (within hour)

```bash
npx expo install expo-image-picker react-native-maps expo-router
```

Ensure `app.json` / Expo config enables the tabs template and maps plugin as required by the pinned Expo SDK / Expo Go version.

### Maps platform risk

Blank Google Maps on Android Expo Go is a known demo-killer. Mitigations:

1. Prefer demo on **iOS** (Apple Maps) when possible.
2. If Android: configure Maps API key in Expo config **before** minute 0 if available.
3. Hard fallback: static SCBD image background + absolute-positioned density blobs (last resort; still shows “heatmap” narrative).

---

## 8. Risks and Kill Switches

| Risk | Kill switch |
|---|---|
| Camera permission denied | `launchImageLibraryAsync` only |
| Async persistence temptation | Do not implement; session Context only |
| Mock assets slow to source | Solid-color avatars in `LunchCard` |
| Map blank on Android | iOS demo phone, or static-image fallback |
| Heat looks weak | Increase circle count/opacity in `heat.ts` |
| Display name UI slow | Hardcode `"You"` |

---

## 9. Test / Acceptance Checklist

Mirror PRD §20:

- [ ] Feed, Post, Map tabs available in Expo Go  
- [ ] Post ≥1 photo + place name → appears on Feed with display name  
- [ ] Feed shows mock friends **and** real post  
- [ ] Map pans/zooms; mock heatmap + friend pins visible over SCBD  

**Out of scope to test:** reload survival, multi-device sync, network upload.

---

## 10. Future Work

Trace to PRD §15:

- Supabase Storage + `posts` table  
- Auth + real friends / rooms  
- Live aggregated heatmap  
- Lunch Moment window  
- EAS / store release  

---

## 11. FR Traceability

| PRD ID | RFC coverage |
|---|---|
| FR-REAL-01 | Post tab display name → Context |
| FR-REAL-02 | `expo-image-picker` on Post |
| FR-REAL-03 | `addPost` session Context (local URI) |
| FR-REAL-04 | `mergeFeed` + Feed list |
| FR-REAL-05 | `MapView` + `SCBD_REGION` |
| FR-MOCK-01 | `mocks/friends.ts` + bundled assets |
| FR-MOCK-02 | `mocks/heat.ts` Circles |
| FR-MOCK-03 | `mocks/pins.ts` Markers |

---

## 12. References

- [docs/PRD.md](./PRD.md) — Product requirements (Demo MVP)
- [docs/RFC-0002-post-to-view-location.md](./RFC-0002-post-to-view-location.md) — Feed lock, location, maps deep links

---

*End of RFC-0001*
