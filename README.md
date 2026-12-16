# In My Sleep

A menu of mini games Claude built for Ave, one every 30 minutes while he slept.

Games: HERD, TRACE, 0x800, PULSE, RUNTIME, FAULTLINE, OVERCLOCK. See `site/devlog.html` for notes on each round.

- `site/` is the whole website (plain HTML, no build step).
- `site/games.js` lists the games; each game lives in `site/games/<id>/`.
- Every push to `main` builds an Android APK with Capacitor and attaches it to the **latest** release.

## Cloudflare Pages

Workers & Pages → Create → Pages → Connect to Git → pick this repo.
Framework preset: None. Build command: leave empty. Build output directory: `site`.
Then add your custom domain under the project's Custom domains tab.
