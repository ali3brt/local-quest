# Local Quest (Neighborhood Missions)

A lightweight, privacy-friendly questing app: explore your city, complete missions nearby, and earn badges.

**MVP features**
- Map of nearby quests
- Proximity-based check-in (no server; all on-device)
- Daily challenge (rotates each day)
- Simple AR "clue camera" overlay
- Local progress & badges via AsyncStorage

## Quick Start
```bash
npm install
npm run start
# iOS: press i  | Android: press a | Or open with Expo Go
```

## Notes
- Location and Camera permissions are requested in-app.
- `react-native-maps` runs in Expo Go. For Android Google maps styling, you can add an API key later; not required for dev.
- All data is local; no backend.
