# Clockwork Grimoire

English-only, iPad-first, offline-ready **Blood on the Clocktower** Storyteller web app.  
Zero build step — just static HTML/CSS/JS with all **181 official Pandemonium Institute roles**, official **night order**, and official **jinxes**.

## Highlights
- **3 Modes in One Tap**:
  - **⚡ Tracker** *(default)*: Low-click companion built to sit beside a real felt Grimoire — 1-tap `💀/🧪/🍺/😇` status toggles, single-scroll Night Checklist with inline info/target pills, Quick Vote stepper, and 1-tap Execution.
  - **◯ Grimoire**: Full interactive iPad-native circular table (Landscape & Portrait) with drag-and-drop seats/reminders and glowing blue/red clockhand voting.
  - **🏆 Review**: Post-game player recap with Good/Evil winner banner, full role reveal (+ bluffs & fake roles), phase-by-phase story stepper, **Copy Recap**, and **Save PNG**.
- **All 181 Official Roles**: Official Pandemonium Institute night order, jinxes, 10 built-in scripts, Custom Script Builder, and official JSON import/export.
- **Single-Device Privacy Shield**: Hold-to-reveal **Show Card** composer + **Pass-to-Draw Bag** mode.
- **100% Offline & Zero-Latency**: Auto-saves to `localStorage`, save slots, game JSON backup/restore, **PNG Script Sheet**, printable view, and 3 themes (Midnight, Parchment, OLED).

## Host Free on GitHub Pages (2 Minutes)
1. Create a new public repo on [GitHub](https://github.com/new) (e.g. `clockwork-grimoire`).
2. Click **Add file → Upload files**, drag everything from this folder (including `data/` and `js/`), and click **Commit changes**.
3. Open **Settings → Pages → Build and deployment**: select **Deploy from a branch**, pick `main` / `/ (root)`, and click **Save**.
4. Wait ~60 seconds, then open `https://<your-username>.github.io/clockwork-grimoire/` on your **iPad Safari**.
5. Tap **Share → Add to Home Screen** for full-screen offline play!

## Credits & Data
Character data, night order, and jinxes sourced from the official [`ThePandemoniumInstitute/botc-release`](https://github.com/ThePandemoniumInstitute/botc-release) repository. Character icons load from `release.botc.app` and are cached automatically by the Service Worker for offline play, with SVG monogram fallbacks when offline.
