# Clockwork Grimoire

English-only, iPad-first, offline-ready **Blood on the Clocktower** Storyteller web app.  
Zero build step — just static HTML/CSS/JS with all **181 official Pandemonium Institute roles**, official **night order**, and official **jinxes**.

## Highlights
- **iPad-Native Grimoire**: Stays visible in *both* Portrait and Landscape, plus mobile bottom-tab navigation.
- **Drag & Drop Feel**: Drag seats around the circle to swap, and drag **Reminder Tokens** directly onto players.
- **Assist, Never Lock**: Auto-calculates Empath, Chef, Clockmaker, Baron/Fang Gu setup counts, Butler voting hint, and official Jinxes — with instant manual overrides for every state (Alive/Dead, Shroud, Ghost Vote, Alignment, Drunk, Poisoned, Mad, Perceived Role).
- **Full Night & Day Toolkit**: Official First/Other Night order, configurable countdown timer with brass chime bell, animated **Clockhand Nomination & Voting** overlay, Blind Vote mode, Fake Claim tracker, and **Freeform Storyteller Notes**.
- **Single-Device Privacy Shield**: Hold-to-reveal **Show Card** composer (up to 3 role icons, big info numbers, custom text) + **Pass-to-Draw Bag** mode.
- **100% Offline & Zero-Latency**: Auto-saves to `localStorage`, save slots, game JSON backup/restore, **Custom Script Builder**, official script JSON import/export, **PNG Script Sheet**, and print-ready view.
- **Themes**: Midnight Velvet, Candlelit Parchment, and OLED Ink.

## Host Free on GitHub Pages (2 Minutes)
1. Create a new public repo on [GitHub](https://github.com/new) (e.g. `clockwork-grimoire`).
2. Click **Add file → Upload files**, drag everything from this folder (including `data/` and `js/`), and click **Commit changes**.
3. Open **Settings → Pages → Build and deployment**: select **Deploy from a branch**, pick `main` / `/ (root)`, and click **Save**.
4. Wait ~60 seconds, then open `https://<your-username>.github.io/clockwork-grimoire/` on your **iPad Safari**.
5. Tap **Share → Add to Home Screen** for full-screen offline play!

## Credits & Data
Character data, night order, and jinxes sourced from the official [`ThePandemoniumInstitute/botc-release`](https://github.com/ThePandemoniumInstitute/botc-release) repository. Character icons load from `release.botc.app` and are cached automatically by the Service Worker for offline play, with SVG monogram fallbacks when offline.
