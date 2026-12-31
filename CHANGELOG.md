# Changelog — 🧩 Xgo Coding Kids — v1000.0

- 31 Dec 2026 (xgo structured-data standard): index.html now embeds honest schema.org JSON-LD (WebApplication name/description/language/author from the page's own title and meta description, no price, offer or rating claimed) so search engines can tell what the app is. Behaviour, honest limits, Stripe link and prices unchanged.

- 31 Dec 2026 (xgo manifest standard): added manifest.webmanifest and linked it from index.html, so Add to Home Screen on a phone saves this package with its proper name, icon, theme colour and start page instead of a generic browser shortcut. No service worker, so no offline claim. Behaviour, honest limits, Stripe link and prices unchanged.

- 31 Dec 2026 (signing-key ignore standard): `.gitignore` now also ignores Android signing keys (`*.keystore`, `*.jks`, `key.properties`), `local.properties`, built `*.aab`/`*.apk` files, `.gradle/` and Python `__pycache__/`/`*.pyc`, so a signing key or local machine file dropped in this folder can never be committed by accident. Behaviour, honest limits, Stripe link and prices unchanged.

- 31 Dec 2026 (forced-colours/live-region standard (31 Dec 2026)): the nine message boxes (sequence, loop, weather, variable, bug, builder, binary, reset, quest hint) are now polite live regions, so screen readers announce results. Behaviour, honest limits, Stripe link and prices unchanged.

- 31 Dec 2026 (home-screen icon standard): the realistic cover picture is now also the phone home-screen icon (`apple-touch-icon`), so adding this package to a phone home screen shows its picture instead of a page screenshot. Behaviour, honest limits, Stripe link and prices unchanged.

- Selected-state pass (31 Dec 2026): the chosen section/tool/option is no longer shown by colour only — navigation carries `aria-current="page"` and selector buttons carry `aria-pressed`, kept in sync whenever the choice changes, so screen readers announce what is selected. Stripe links and prices unchanged.
- 31 Dec 2026: Honest-limits wording corrected: the page no longer claims "no external links" while carrying the Stripe subscription link — it now states that link is the only external link (lessons/game/guide themselves have none). Stripe link and price unchanged.

All notable changes to this package are recorded here, newest first. Version numbers are release labels; the features and tests in each release are what matter.

## v1000.0 accessibility fix — 2026-12-30

- Share-card pass (31 Dec 2026): sharing this page now shows its picture — complete Open Graph/Twitter image tags (type, size and alt text; large card only where the hero picture is big enough, summary card for the 256px icon). Stripe links and prices unchanged.

- Contrast/selection pass (30 Dec 2026): native controls now match the dark design (`color-scheme: dark`, light theme kept where the package really has one), selected text is readable gold, `prefers-contrast: more` underlines links and thickens the focus outline, and file-based pictures hide cleanly instead of showing a broken-image icon if the picture file is missing. Stripe links and prices unchanged.

- Decorative emoji/symbol icon spans beside text labels are now `aria-hidden="true"`, so screen readers announce each button/label once instead of the icon name plus the label. Regression guard added.

## v1000.0 — 30 December 2026

- Current release of 🧩 Xgo Coding Kids — v1000.0: realistic, professional, phone-first interface with honest demo/starter limits stated in the app and README — no fake claims about live data, real money, real tracking or beating large platforms on catalogue or scale.
- Accessibility and Australian English pass: `lang="en-AU"`, one clear heading order, labelled controls and images, keyboard focus visible, reduced-motion and pinch-zoom respected, numeric keypads on phones.
- Print-friendly stylesheet, support and licence sections in the README, and permission-only project protection (ask first, pull request only, at least one approval, only moelzy merges).
- Stripe subscribe link included where shown in the app; payment is handled by Stripe, and this package never asks for card details, passwords or one-time codes.
- Tested with the package test suite before release; see the README for how to open and use it.

- 31 Dec 2026: friendly title-photo front screen with Start Play (Ned Kelly pattern), realistic picture background.
