# GStore Mobile App — React Native & Expo CLI Assignment

A hands-on **Epic → Feature → User Story** assignment: a single end-to-end enterprise mobile app (GStore) structured into 7 Features (Feature 0–6) and 26 detailed user stories, mapping all Expo CLI & React Core training modules to the GStore wireframes.

## Tech Stack

- **Expo SDK 58** (managed workflow) with **React Native 0.88** and **React 19.3**
- **TypeScript** (strict mode)
- **React Navigation v7** — stack + bottom tab navigators
- **ESLint 9 + Prettier 3** — linting and formatting
- Path aliases (`@/*` → `src/*`) via tsconfigPaths

## Getting Started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

   Then open in [Expo Go](https://expo.dev/go), an Android emulator, or an iOS simulator.

## Project Structure

```
src/
├── App.tsx          # Root component
├── screens/         # Full screen components
├── components/      # Reusable UI primitives
├── navigation/      # Navigators + route type definitions
├── store/           # Redux Toolkit slices + store config
├── services/        # API client layer (axios/fetch)
├── hooks/           # Custom hooks
└── utils/           # Helpers (formatters, constants, validators)
```

## Useful Commands

```bash
npx expo start              # start the dev server
npx expo lint               # lint
npm run format              # format with Prettier
npm run format:check        # verify formatting (CI-friendly)
npx tsc --noEmit            # typecheck
npx expo-doctor             # diagnose dependency and config issues
npx expo install <package>  # install packages (resolves SDK-compatible versions)
```

## Branching Model

- `main` — stable baseline
- `develop` — integration branch for ongoing development
- `feature/feature-<n>-<name>` — one branch per feature (0–6), merged into `develop` via PR

---

# Expo CLI (managed workflow) vs React Native CLI (bare workflow)

| Aspect | Expo CLI (managed workflow) | React Native CLI (bare workflow) |
|---|---|---|
| Native projects (`ios/`, `android/` folders) | Not present in repo — generated on demand via `npx expo prebuild` / EAS Build | You own and edit them directly |
| Native dependencies | Expo-managed: `npx expo install` picks SDK-compatible versions automatically | Manual install + linking; version conflicts are your responsibility |
| Configuration | `app.json` (single source of truth) + config plugins | Native XML / Gradle / Xcode files edited by hand |
| Upgrades | `npx expo install expo@^<SDK_VERSION> --fix` aligns all package versions | Manual and often painful across React Native versions |
| Build / run | Expo Go app, simulators, EAS Build cloud | Xcode / Android Studio directly |
| Best for | Apps using standard native capabilities (camera, location, notifications, storage) | Apps needing custom native code, unsupported third-party SDKs, or custom native forks |

## Why GStore uses Expo CLI

1. Every native capability the assignment needs is an Expo managed module: `expo-auth-session` (OAuth), `expo-local-authentication` (biometrics), `expo-camera` (avatar + QR scan), `expo-image-picker`, `expo-location`, `expo-notifications`, `expo-clipboard`. No custom native code is required anywhere in the 26 user stories.
2. `npx expo install` guarantees version compatibility — each native package version is pinned to what the installed SDK supports, eliminating the most common source of React Native build failures.
3. Expo Go enables instant testing on physical devices without native builds.
4. When would we switch to React Native CLI? Only if we needed custom native modules written in Swift/Kotlin, a native library with no Expo equivalent and no config plugin, or deep customization of the Xcode/Gradle build. None of these appear in the assignment.

## How Expo managed modules simplify native dependencies

Without Expo (React Native CLI world): to use the camera you `npm install` a camera library, then manually link it (or rely on autolinking), manage its Gradle/Pod versions yourself, and resolve version conflicts with every other native package.

With Expo: `npx expo install expo-camera` — Expo reads its SDK version map, installs the exact package version tested against the installed SDK, and the config-plugin system applies any required native configuration automatically at build time. The `ios/` and `android/` folders do not even exist in the repo; they are synthesized from `app.json` when needed (`npx expo prebuild`). Result: no linking, no version drift, no native build config to maintain.
