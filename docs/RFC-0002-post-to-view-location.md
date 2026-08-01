# RFC-0002: Post-to-View Feed Lock + Real Location + Maps Deep Links

| Field | Value |
|---|---|
| **RFC** | 0002 |
| **Title** | Post-to-View, Location Capture, Maps Deep Links |
| **Status** | Proposed |
| **Related** | [PRD.md](./PRD.md) v1.1, [RFC-0001](./RFC-0001-demo-mvp.md) |
| **Audience** | Engineers, AI coding agents |

---

## 1. Summary

Extend MaSBar with three REAL features: (1) BeReal-style **session feed lock** until the user posts, (2) **real location** (`latitude`, `longitude`, `placeName`) captured at post time via GPS or map pin fallback, and (3) **tappable place names** that open the device maps app via deep link.

---

## 2. Motivation

Per [PRD.md](./PRD.md) v1.1, the demo must feel like BeReal's authentic ritual (post before you see friends) and tie every lunch post to a real place users can navigate to. RFC-0001 covered the base scaffold; this RFC covers feed gating, location, and maps linking.

---

## 3. Goals / Non-Goals

### Goals

- Satisfy FR-REAL-06 through FR-REAL-09.
- Session-only unlock (`myPosts.length > 0`); no AsyncStorage.
- GPS preferred; manual place name + map pin when GPS denied.
- Mock friend posts include `location` for deep link parity.

### Non-Goals

- Daily/calendar-day feed lock reset (Future Scope → Lunch Moment).
- Places autocomplete, Supabase geo storage, computed heatmaps from posts.
- AsyncStorage persistence of location or unlock state.

---

## 4. Detailed Design

### 4.1 Folder layout (additions)

```text
src/
  lib/openInMaps.ts           # deep link to maps apps
  lib/location.ts               # GPS + reverse geocode helper
  components/FeedLockOverlay.tsx
  components/LocationPinPicker.tsx
```

### 4.2 Types

```ts
// src/types/lunch.ts
export type PostLocation = {
  latitude: number;
  longitude: number;
  placeName: string;
};

export type LunchPost = {
  id: string;
  displayName: string;
  createdAt: number;
  photo: string | ImageSourcePropType;
  location: PostLocation;
  isMock?: boolean;
};
```

`placeName` is nested inside `location` (single source of truth). Remove top-level `placeName` from v1.0.

### 4.3 Feed gate — FR-REAL-06

```ts
// app/(tabs)/index.tsx
const hasPostedThisSession = myPosts.length > 0;
```

| State | UI |
|---|---|
| Locked (`!hasPostedThisSession`) | `FeedLockOverlay` — blurred placeholder, "Post to view", CTA → `/post` |
| Unlocked | `FlatList` of `mergeFeed(myPosts, MOCK_FRIEND_POSTS)` |

No posts visible (including mocks) until unlock.

### 4.4 Location capture — FR-REAL-07, FR-REAL-08

**Post save flow** (`app/(tabs)/post.tsx`):

1. Validate photo present.
2. `Location.requestForegroundPermissionsAsync()`.
3. **Granted:** `getCurrentPositionAsync()` + `reverseGeocodeAsync()` → build `PostLocation`; auto-fill `placeName` if TextInput empty.
4. **Denied:** open `LocationPinPicker` modal (MapView on `SCBD_REGION`, draggable marker); require manual `placeName` + pin before save.
5. `addPost({ displayName, photo, location })` → `router.push('/')`.

**Kill switch:** default pin to `SCBD_REGION` center if picker is slow.

### 4.5 Maps deep link — FR-REAL-09

```ts
// src/lib/openInMaps.ts
import { Linking, Platform } from 'react-native';

export function openInMaps(lat: number, lng: number, label?: string) {
  const q = label ? encodeURIComponent(label) : `${lat},${lng}`;
  const url = Platform.select({
    ios: `maps:0,0?q=${q}@${lat},${lng}`,
    android: `geo:${lat},${lng}?q=${lat},${lng}(${q})`,
    default: `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`,
  });
  return Linking.openURL(url!);
}
```

`LunchCard` renders `location.placeName` as `Pressable` → `openInMaps(...)`.

### 4.6 Mock data update — FR-MOCK-01

Each entry in `src/mocks/friends.ts` gets `location` using coordinates from `src/mocks/pins.ts` and existing place name strings.

### 4.7 Dependencies & permissions

```bash
npx expo install expo-location
```

**app.json:**

- iOS: `NSLocationWhenInUseUsageDescription`
- Android: `ACCESS_FINE_LOCATION` / `ACCESS_COARSE_LOCATION`
- Plugin: `expo-location`

---

## 5. Architecture

```mermaid
flowchart LR
  Feed[FeedTab] --> Gate{hasPostedThisSession}
  Gate -->|no| Lock[FeedLockOverlay]
  Gate -->|yes| List[FlatList mergeFeed]
  Post[PostTab] --> GPS[expo-location]
  GPS -->|ok| Save[addPost with location]
  GPS -->|denied| Pin[LocationPinPicker]
  Pin --> Save
  LunchCard --> Maps[openInMaps]
```

---

## 6. FR Traceability

| PRD ID | RFC coverage |
|---|---|
| FR-REAL-06 | `FeedLockOverlay` + gate in `index.tsx` |
| FR-REAL-07 | `PostLocation` on `LunchPost`; saved in Context |
| FR-REAL-08 | `location.ts` + `LocationPinPicker` fallback |
| FR-REAL-09 | `openInMaps.ts` + pressable place in `LunchCard` |

---

## 7. Test / Acceptance Checklist

- [ ] Fresh session → Feed locked with overlay
- [ ] Post with GPS → Feed unlocks with location label
- [ ] Post with GPS denied → pin picker + manual name → save works
- [ ] Tap mock friend place name → maps app opens
- [ ] Tap own post place name → maps app opens
- [ ] App reload → feed locked again

---

## 8. References

- [docs/PRD.md](./PRD.md) v1.1
- [docs/RFC-0001-demo-mvp.md](./RFC-0001-demo-mvp.md) — base scaffold (feed/location sections superseded by this RFC)

---

*End of RFC-0002*
