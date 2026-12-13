#!/usr/bin/env bash
# Feature-based commits. Run ONE step at a time as you review each feature
# (do not run them all at once if you want a history spread over days).
# Usage: ./git_commits.sh <step-number>   (or no argument to list steps)
set -e
step() {
  case "$1" in
    1) git add .gitignore package.json package-lock.json android ios index.js app.json babel.config.js metro.config.js tsconfig.json .eslintrc.js .prettierrc.js jest.config.js jest.setup.js Gemfile .bundle .watchmanconfig; git commit -m "chore: initialise React Native TypeScript project and tooling";;
    2) git add src/theme src/utils src/components; git commit -m "feat(ui): add theme tokens and shared components";;
    3) git add src/features/auth; git commit -m "feat(auth): login/register with Zod validation and Keychain session";;
    4) git add src/app App.tsx; git commit -m "feat(nav): auth flow, bottom tabs, typed routes and store";;
    5) git add src/features/articles; git commit -m "feat(home): RTK Query articles list and details screens";;
    6) git add src/features/favourites; git commit -m "feat(favourites): persistent favourites and Favourites tab";;
    7) git add -A; git reset -q -- __tests__ .maestro README.md AI_USAGE.md; git commit -m "feat(twist): share article and orbit://item/<id> deep link" || true;;
    8) git add __tests__ .maestro; git commit -m "test: validation, reducer, utils, token storage, Maestro flow";;
    9) git add README.md AI_USAGE.md git_commits.sh; git commit -m "docs: README, key decisions and AI usage";;
    *) echo "Steps: 1 setup | 2 theme/components | 3 auth | 4 navigation/store | 5 articles | 6 favourites | 7 twist | 8 tests | 9 docs";;
  esac
}
step "$1"
