# Orbit – Space news discovery app

React Native (CLI, TypeScript) app for **IN3210 Assignment 2**.
Index ending **37** → domain **Space & Science**, twist **Share & deep link**.

Users sign in (DummyJSON), browse space news from the
[Spaceflight News API](https://api.spaceflightnewsapi.net/v4/docs/), open article
details, save favourites, and **share an article as a link that opens the app
straight on that article** (`orbit://item/<id>`).

## Screenshots

> Add after running the app: `docs/login.png`, `docs/home.png`, `docs/details.png`, `docs/favourites.png`, `docs/share.png`

| Login  | Home   | Details | Favourites | Share / deep link |
| ------ | ------ | ------- | ---------- | ----------------- |
| _todo_ | _todo_ | _todo_  | _todo_     | _todo_            |

## Setup

Requirements: Node ≥ 22.11, JDK 17, Android Studio (and Xcode + CocoaPods for iOS).

```bash
npm install
# iOS only
cd ios && pod install && cd ..

npm start                 # Metro
npm run android           # or: npm run ios
npm run lint && npm test  # ESLint + Jest
```

Demo login (DummyJSON): **emilys / emilyspass**.
Registration is simulated (`POST /users/add`) then redirects to Login.

### Testing the deep link

```bash
# Android
adb shell am start -a android.intent.action.VIEW -d "orbit://item/1" com.orbit
# iOS simulator
xcrun simctl openurl booted "orbit://item/1"
```

You must be signed in; the link opens `Home → Details` for that id.

## Architecture

```
src/
  app/          store, typed hooks, navigators, linking config, navigation types
  components/   Button, FormTextField, StateView, Icon (Feather)
  features/
    auth/        schemas (Zod), authApi (fetch), tokenStorage (Keychain), authSlice, Login/Register
    articles/    articlesApi (RTK Query), mapper, share/deep-link helpers, Home/Details, ArticleCard
    favourites/  slice, AsyncStorage persistence, FavouriteButton, Favourites screen
  theme/        colours, spacing, radius, typography, touch target (single source)
  utils/        formatDate
__tests__/      Jest unit tests
.maestro/       E2E flow
```

Layers are separated: API code (`*Api.ts`) → state (slices / RTK Query) → UI (screens).

## State management choice

**RTK Query** for the articles API (caching, loading/error flags, refetch and
pull-to-refresh for free) and **createAsyncThunk** for auth (login, register,
restore session, logout) because those are imperative flows that also touch the Keychain.
Favourites are a plain slice whose changes are persisted by a listener middleware.

## Key decisions

> These are written as a draft. **Edit them in your own words** before submitting – the
> assignment requires your own explanation.

1. **RTK Query + thunks.** Read-only, cacheable data (articles) fits RTK Query; side-effect-heavy
   auth flows fit thunks, so each tool is used where it is the simplest option.
2. **Keychain for the session.** The token is stored with `react-native-keychain`, never in
   AsyncStorage. On launch the root navigator waits for the Keychain check (`bootstrapped`) so
   the correct flow (Auth vs Main) and deep links resolve against the right state.
3. **Details receives only an `id`.** `Details: {id: number}` is typed in `navigationTypes.ts`;
   the screen fetches its own data with `getArticleById`. This is also what makes deep links
   possible: the URL only needs to carry the id.
4. **Twist – Share & deep link.** `share.ts` builds `orbit://item/<id>` and uses the native
   `Share` sheet. `linking.ts` maps `item/:id` to `Main → HomeTab → Details` (with
   `initialRouteName: 'Home'` so Back works) and parses the id to a number. The Android intent
   filter and the iOS URL scheme are registered in the native projects.
5. **Favourites store a snapshot** of the article so the Favourites tab renders instantly and offline.

## Known limitations

- A deep link opened while signed out lands on Login (the Main screens don't exist yet) and is not replayed after login.
- DummyJSON registration is simulated, so newly "registered" users can't actually sign in.
- Custom-scheme links aren't always tappable inside chat apps; the share text also includes the source URL.
