# AI usage

## What AI was used for

- Claude (Anthropic) generated the initial project structure and source code: theme tokens,
  Redux Toolkit store/slices, RTK Query API, Keychain token storage, navigation and deep-link
  config, screens, Zod validation schemas, Jest tests and the README draft.
- The generated project was then type-checked (`tsc`), linted (ESLint) and tested (Jest).

## Cases where AI output was corrected

1. `StatusBar` was given a `backgroundColor` prop; the React Native version in this project
   no longer types that prop (TypeScript error), so it was removed and `barStyle` alone is used.
2. `refetch` from RTK Query was passed directly to `RefreshControl.onRefresh`; it returns a
   query result, not `void | Promise<void>`, so it is wrapped in a callback.
3. Jest failed on Redux Toolkit's ESM dependency (`immer`); `transformIgnorePatterns` in
   `jest.config.js` was extended so those packages are transformed.
4. `tabBarIcon` components were defined inline in render (lint warning); they were moved to module level.

## Your own corrections (fill in)

> Add at least one change _you_ made after reading and running the code, and why.
> Example: "I changed X to Y because …"

## What I understand and can explain

> Briefly list the parts you reviewed (auth flow, store setup, linking config, tests).
