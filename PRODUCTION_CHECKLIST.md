# Production checklist

Marks: [x] done here, [ ] still to do here, N/A with the reason, OWNER = needs the owner's own account,
domain or money.

App: Noughts & Crosses AI: tic-tac-toe against a Gemini opponent. Made with Firebase Studio (Next.js and Genkit).

## 1. Code and tests
- [x] CI on every push and pull request: `.github/workflows/ci.yml` builds the app and runs the type check
- [ ] Lint: `npm run lint` has no ESLint setup yet, so it would stop and ask how to set one up. Not in CI
- [ ] Unit tests: none yet
- [ ] Smoke test: CI only builds the app; nothing starts it and loads a page yet
- [ ] Regression tests: none yet
- [x] Dependency audit in CI: `security.yml` runs `npm audit` every push and every Monday
- [x] Known security problems: on 11 Dec 2026 npm audit found 55 (6 critical, 22 high). Next.js went from
      15.3.3 to 15.5.29, Genkit to 1.45, the unused `firebase` package was removed, and postcss and the optional
      Firebase peer are pinned to fixed versions. Now 0 critical. Two high advisories have no fix yet because
      Genkit still needs zod 3 and OpenTelemetry 1.x; they are accepted in `.github/security-exceptions.json`
      until 11 Mar 2027, and the check fails if they are not reviewed by then
- [x] Secret scan in CI: `security.yml` runs gitleaks; `.env*` files are kept out by `.gitignore`
- [ ] Logging: none beyond Next.js's own
- [x] README: what it does, how the code is laid out, how to run it, tech used
- [ ] `next.config.ts` hides type and lint errors during the build (`ignoreBuildErrors`, `ignoreDuringBuilds`)

## 2. Web app
- [ ] Auth and rate limiting on the AI calls: the server actions that suggest the AI's next move have no login and no limit. If the
      app is deployed, anyone can call them and use up the Gemini quota
- [ ] Real 404, 500, empty and loading states: no `not-found.tsx` or `error.tsx` yet
- N/A Caching: answers are generated per request
- [ ] Accessibility check (labels, contrast, keyboard): not done. The Radix UI parts help, but it needs a check
- [x] Favicon. [ ] OG image and optimized images: not checked
- [ ] SEO/AEO: has a page title and description; no sitemap or robots.txt (only matters if the site is public)
- N/A Privacy policy, terms, cookie consent, accounts: no user accounts or cookies found in the code. Needed if added
- [ ] Test on slow networks and several screen sizes

## 3. LLM apps (calls Gemini through Genkit)
- [ ] Evals: none
- [ ] Prompt-injection tests: none
- [ ] Fallback when the model API is down: the page should show a clear message, not a crash
- N/A Token limit: the model only gets the board, which is always small. Its answer is checked to be a square 0 to 8

## 4. Deploys (Firebase App Hosting, `apphosting.yaml`)
- [ ] ROLLBACK.md: Firebase App Hosting can roll back to an earlier rollout in the Firebase console
- N/A Database backup: no database in the code
- OWNER: Firebase project, staging, custom domain and SSL
- OWNER: spend caps and billing alerts on the Google Cloud and Gemini API account
- OWNER: uptime monitoring, error tracking, analytics, performance monitoring, alerting
- OWNER: rotate any key that was ever leaked (the secret scan found none in the files)
