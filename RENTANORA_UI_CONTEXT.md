# Rentanora UI — project context

Last updated: 2026-11-14 15:00 IST (UTC+05:30)

## Purpose and maintenance
- For new or changed public pages, review and update SEO metadata, canonical URLs, indexing directives, and the sitemap as appropriate; verify deployed behavior.


This file is a frontend handoff for assistants working across sessions. Inspect the current code and Git status before acting: this document is a snapshot, not a substitute for the repository. After every meaningful frontend change, decision, validation, deployment or troubleshooting outcome, update the relevant sections and timestamp; update before ending a work session. Rewrite stale details instead of leaving contradictions. Mark uncertain facts **Unverified** and do not treat proposed code as implemented. Never record credentials, passwords, tokens, OTPs or personal verification codes.

## Product and scope

Rentanora is a general rental marketplace intended for clothing, furniture, electronics and appliances, tools, vehicles, homes and spaces. Selling is also envisioned. Availability differs from vision: the UI marks only Clothing & Accessories as launched; five other categories are coming soon. Its clothing catalog is local example data, not evidence of real availability or working bookings. Browse copy explicitly identifies example listings. Listing, buying, selling, online checkout and booking are not established as functional by this UI; the Earn page marks rent/sell coming soon.

## Locations

- Frontend: `/Users/chitranshibendale/Desktop/CB_Rentanora/RentanoraUI`
- This file: `/Users/chitranshibendale/Desktop/CB_Rentanora/RentanoraUI/RENTANORA_UI_CONTEXT.md`
- Backend: `/Users/chitranshibendale/Desktop/CB_Rentanora/RentanoraBackend`
- Backend context: `/Users/chitranshibendale/Desktop/CB_Rentanora/RentanoraBackend/RENTANORA_CONTEXT.md` — file existence confirmed 2026-11-12; consult it for backend details.

## Working preferences

- Do not edit application code without explicit authorization. When the user edits, supply copy-paste code and full absolute paths, and specify exactly what to replace. One logical step at a time and wait for “next,” unless the user requests multiple steps; group related changes when necessary to keep the project buildable.
- Organize new feature-related components/services in feature folders. Keep reusable display strings and configuration in constants/config files. Use explicit imports, no wildcards.
- When giving Git instructions, include the repository directory, `git status`, `git add .`, a concrete `git commit -m`, `git pull --rebase origin main`, and `git push origin main`, when appropriate. Inspect status first: `git add .` stages all changes. Do not commit or push automatically.
- Stop and investigate errors before proceeding with dependent work. User prefers WebP for new photographic assets and careful file-size management.

## Architecture and entry points

- React 19, Vite 8, JavaScript/JSX and React Router 7. Tailwind CSS 4 via the Vite plugin, alongside existing CSS stylesheets. Package scripts are in `package.json`; `oxlint` handles lint. `country-state-city` and `postal-codes-js` supply location data/validation; `sharp` is a development dependency for image preparation.
- `src/main.jsx` mounts the application and `AuthProvider`; `src/App.jsx` contains routing, header/footer, SEO and route scrolling. Authentication state is React context (`src/context/AuthContext.jsx`); no separate global state library is evident.
- Routes in `src/constants/urls.js`: `/`, `/about`, `/how-it-works`, `/browse`, `/help`, `/earn`, `/signin`; `/signup` redirects to `/signin` with signup mode. Also includes category/list-guide anchors and a WhatsApp contact URL. `src/constants/pageSeo.js`, `src/components/Seo.jsx`, `public/robots.txt` and `public/sitemap.xml` support SEO; inspect before changing indexing behavior.
- Requests use same-origin `/api` via `src/services/api.js` and `src/constants/apiConstants.js`. The client uses `fetch`, omits cookies, and adds a Bearer access token when present. `authService.js` posts to `/api/auth/login`, saves the returned access token and expiry, then gets `/api/auth/me`. `tokenStore.js` holds the token in module memory; a full browser reload loses it. Sign-out currently clears this in-memory token; backend revocation is not demonstrated by this frontend implementation. `AuthContext.jsx` tracks user/loading and exposes login/logout.
- Conversation and previous deployment screenshots indicate S3 + CloudFront frontend hosting, API Gateway + Lambda backend and Cognito authentication. The frontend workflow itself builds and deploys to S3, then requests CloudFront invalidation. Live configuration, actual current AWS state and backend security behavior are **Unverified** without checking their respective systems.

## Frontend inventory

- `src/pages/Home.jsx`: hero, categories, owner guide, rental steps; shows `src/components/home/HomeQuickActions.jsx` only when auth context has a user. Rent scrolls to categories, Buy is non-interactive/coming soon, and List links to `/earn`.
- `src/data/rentalCatalog.js`, `src/data/Clothes.js`: category images and local example clothing data. `src/components/CategoryCard.jsx`, `ClothingGrid.jsx`, `ClothingCard.jsx`; `src/pages/Browse.jsx` render browsing. `src/constants/userDisplayStrings.jsx` defines category launch state and UI text. Only clothing is flagged launched; confirm actual browse behavior before claiming transactions work.
- `src/pages/Earn.jsx`, `src/constants/earnPageStrings.js`: Earn page with hero, rent/sell cards, steps and benefits. It uses `src/assets/earn-hero.webp`, `earn-rent.webp`, and `earn-sell.webp`. Rent and sell are labelled coming soon. The page has been moved closer to the user’s visual reference; exact design parity and user acceptance remain **Unverified**.
- `src/pages/About.jsx`, `HowItWorks.jsx`, `Help.jsx`: About, rental guidance, and FAQs. `src/components/Header.jsx`, `Footer.jsx`, `MarketplaceIcon.jsx`, `GuideIcon.jsx`: site shell and icons. Footer includes WhatsApp contact; newsletter is unavailable.
- `src/pages/AuthPage.jsx`, `SignIn.jsx`, `SignUp.jsx`; `src/components/auth/AuthLayout.jsx`, `SignInForm.jsx`, `SignUpForm.jsx`, `ContactVerificationModal.jsx`, `ContactVerificationCard.jsx`: shared authentication layout, forms and verification UI. Check the imports/routing before removing files.
- `src/components/PhoneNumberField.jsx`, `CityField.jsx`, `src/constants/countryOptions.js`, `src/utils/validatePincode.js`: dial-code and location selection / postal-code validation. Signup has names, phone, email, country, state, city, postal code and password; check current source for validation details.
- `src/constants/apiConstants.js`, `pageSeo.js`, `marketplaceConstants.js`, `urls.js`, `userDisplayStrings.jsx`: centralized API, SEO, marketplace, route and display settings. `src/index.css`, `src/styles/`, and Tailwind classes govern styling.

## Signup and contact verification

The intended design is frontend → backend → AWS for both email and phone verification; both must be verified before account creation, with enforcement on the backend. UI state is not proof of verification. `SignUpForm.jsx` has separate Verify actions, modal code entry and resend countdown state; email input has pattern validation, and changed contact values clear their verification state. The code explicitly calls a verification-unavailable placeholder instead of sending or verifying codes; submission checks both UI verification flags and then displays signup-unavailable feedback rather than calling account creation. No frontend OTP integration or real signup is established. Inspect the backend context and implementation to determine actual endpoint readiness, security, SMS and SES limitations before integrating. Never simulate success.

## Images and appearance

Images are imported from `src/assets` and `src/assets/categories`; Vite fingerprints bundled assets. `scripts/prepare-rental-images.mjs` uses Sharp and produces optimized category and hero WebP files from source images; inspect before re-running because it writes assets. The Earn hero and card WebP assets were generated for the user’s supplied reference. Warm cream/beige backgrounds, burgundy `#570b24` and gold accents define the visual style; header/footer share a CSS variable. Some large PNG/JPEG assets remain: verify actual imports and effects before suggesting deletion. Do not delete originals automatically.

## Validation and deployment

From the frontend directory:

```bash
cd /Users/chitranshibendale/Desktop/CB_Rentanora/RentanoraUI
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

`npm ci` changes installed dependencies; use when needed. `scripts/prepare-rental-images.mjs` can be run with `node scripts/prepare-rental-images.mjs` when regeneration is intended. No test script is defined in package.json.

Confirmed on 2026-11-12 after Earn image changes: `npm run lint` completed with existing warnings for `Date` during render in `Footer.jsx` and mixed component/hook exports in `AuthContext.jsx`; `npm run build` succeeded, with existing large-chunk and `postal-codes-js` direct-eval warnings. The WebP outputs were approximately 85 KB hero, 43 KB rent and 24 KB sell. Browser visual review of that code change was not confirmed in that run.

`.github/workflows/deploy.yml` runs npm install via `npm ci`, lint, build, artifact upload/download, AWS OIDC authentication, S3 sync and CloudFront invalidation on pushes to `main`. Repository variables include `AWS_ROLE_ARN`, `AWS_REGION`, `S3_BUCKET_NAME`, `CLOUDFRONT_DISTRIBUTION_ID`. A successful workflow requests invalidation but does not establish that every browser has fresh content. Previously the signed-in quick-actions container appeared in Incognito while the normal browser showed an older page; checking browser cache/extensions was suggested, but the precise cause was not proven.

## Handoff — 2026-11-12

- At inspection, `git status --short` showed a clean worktree before creating this context file. The latest local commit was `ebc9611 Add WebP images to Earn with Rentanora page`; local commit status alone does not prove a successful live deployment.
- Latest work: added the generated Earn hero and card images as WebP and updated `Earn.jsx`; lint and build results above. The user previously asked that the finished page resemble their reference, and the current implementation is an approximation with coming-soon labels. **Next:** inspect `/earn` locally with the user, compare the full layout with the reference and agree any refinements. Do not imply listing, selling or secure payments work before implementation.
- Subsequent major task: integrate real signup, email and phone verification with backend enforcement after backend endpoints and AWS delivery readiness are verified. Confirm SES production status, SMS delivery and end-to-end behavior from current evidence; prior conversation contained a pending SES production-access request.
- Decisions: desired exact Earn-page visual refinements; timing/scope for enabling actual listing and selling; backend verification API contract and deployment readiness. Do not guess these.

## SEO pre-rendering (2026-11-14, deployed in b888dd4)

- Before: live site served the same empty 984-byte SPA shell for every URL (same title, no content, unknown URLs returned 200).
- `npm run build` now runs client build, SSR build of `src/entry-server.jsx` into `dist-ssr/`, then `scripts/prerender.mjs`, which writes `dist/index.html` + `dist/<route>.html` for every route in `PAGE_SEO` (except `/signup`), with per-page title, description, robots, canonical (indexable only), Open Graph/Twitter tags and JSON-LD (Organization+WebSite on home, FAQPage on /help, BreadcrumbList elsewhere). It also generates `dist/sitemap.xml` from indexable `PAGE_SEO` entries; `public/sitemap.xml` was removed. To add a public page: add the route + `PAGE_SEO` entry; prerender and sitemap pick it up.
- `src/main.jsx` hydrates only when `#root[data-prerendered]` matches the current path, otherwise renders fresh (handles CloudFront falling back to index.html).
- `deploy.yml` uploads each `dist/<route>.html` to extensionless S3 key `<route>` with `text/html` and excludes those keys from `sync --delete`. Verified live 2026-11-14: all 7 routes return their own pre-rendered HTML, titles and robots tags; og-image.jpg and sitemap.xml served. Check with `curl -s https://rentanora.com/about | grep '<title>'`. Push needs a GitHub token with `workflow` scope when deploy.yml changes.
- Added `public/og-image.jpg` (1200x630), `apple-touch-icon.png`, `favicon-48.png`, `logo-512.png`; header/footer logo now `src/assets/rentanoraLogo.webp` (44 KB vs 927 KB PNG). robots.txt disallows `/api/`.
- Verified locally: lint OK (existing warnings only), build OK, headless Chrome showed correct titles and no hydration/console errors on all 7 pages; unknown URL renders NotFound.
- Known gap: unknown URLs return HTTP 200 with the home page HTML (canonical to `/`, index robots) via the CloudFront error-response fallback; client then renders NotFound with noindex. `/` itself is served via that error fallback too (x-cache: Error from cloudfront), suggesting Default root object is unset — **Unverified** in console.

## Recent change log

- 2026-11-12 IST: Created this handoff from inspected frontend files, local Git state and conversation. No application code modified as part of context-file creation.
- 2026-11-14 IST: Added build-time pre-rendering, social/structured-data tags, generated sitemap, WebP logo (see SEO section).
- 2026-11-12 IST: Earn page received optimized WebP hero and card imagery; local lint and build completed as described above.

## Signup wired to RentanoraProxy (2026-11-15)

The user authorised the assistant to make the UI changes for signup/verification (edits only; the user runs lint/build, pushes and tests). Backend for these APIs is RentanoraProxy — see `/Users/chitranshibendale/Desktop/CB_Rentanora/RentanoraProxy/RENTANORA_PROXY_CONTEXT.md`.

- `src/constants/apiConstants.js`: `AUTH_API_PATHS` + `SIGN_UP` (`/auth/signup`), `START_VERIFICATION` (`/auth/verification/session`), `SEND_VERIFICATION_CODE`, `CONFIRM_VERIFICATION_CODE`; `HTTP_HEADERS.VERIFICATION_SESSION` (`X-Verification-Session`); `HTTP_STATUS` + 403, 409, 429.
- `src/services/api.js`: failed responses now also carry `error.apiMessage` (the `message` field of the JSON error body, if any).
- New `src/services/signUpService.js`: `startVerification`, `sendVerificationCode`, `confirmVerificationCode`, `signUp` (POST JSON, session header when a token is given).
- `src/components/auth/SignUpForm.jsx`: placeholder removed. Verify starts a verification session on first use (token kept only in a `useRef`, never stored), sends the code, the modal confirms it and supports resend with the server's cooldown; 401 resets both verifications and shows `sessionExpired`; 429 starts a cooldown. Changing a contact still clears its UI verification. Create Account (enabled only when both contacts are verified) posts names, email, phone (E.164 from `PhoneNumberField`), city (hidden `city` field), state, **country name** (from `countryOptions`), pincode and password; on success it logs in via `AuthContext.login` (AuthPage then redirects home); if login fails it shows `accountCreatedSignIn`. 401/403 on signup reset verification. Server error messages are shown when present.
- `src/constants/userDisplayStrings.jsx`: `signUp.signupUnavailable` replaced by `signupFailed` and `accountCreatedSignIn`; `contactVerification.sessionExpired` added. Unused legacy `src/pages/SignUp.jsx` still references the removed `signupUnavailable` string (it is not imported, so it does not affect the build).
- `vite.config.js`: local dev `/api` now forwards to the proxy API (`https://sn73u9fevj.execute-api.us-east-1.amazonaws.com`, stage `/prod` since 2026-11-15; was `/test`) instead of `localhost:8080`.
- **Production prerequisite:** rentanora.com's CloudFront `/api/*` behaviour still targets the old backend API, which has none of these endpoints. Before pushing, switch that behaviour to the proxy API (origin path `/prod`), forwarding `Authorization`, `Content-Type`, `X-Verification-Session` and `CloudFront-Viewer-Address`, never the viewer `Host`. Not yet done; current distribution config not yet inspected.
- `npm run lint && npm run build` passed (user, 2026-11-15). Committed and pushed as "Connect signup and contact verification to the proxy APIs" and deployed by the UI pipeline (user reported done, 2026-11-15). CloudFront `/api/*` now targets the proxy (origin path `/prod`), and the 400/500 custom error pages were removed (403/404 kept). Browser signup test on rentanora.com pending.
- 2026-11-15 browser test on rentanora.com: verification flow ran and `POST /api/auth/signup` returned 409 "An account with this email already exists" (the chosen email already had a Cognito account). User asked for the signup message to appear at the top: the message now renders as the first element of the form (red for errors, green for `accountCreatedSignIn`), with `role="alert"`, and scrolls into view and takes focus when set. Not yet built/pushed.
- SMS sandbox: AWS only delivers SMS to verified sandbox destination numbers until SMS production access is granted, so codes to other numbers (e.g. a second test number) do not arrive.
