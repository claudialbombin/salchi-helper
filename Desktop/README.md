<p align="center">
  <img src="../assets/workshop.svg" width="100%" alt="The dachshund with a hard hat, building Salchi among spinning gears">
</p>

<h1 align="center">🛠️ Salchi Desktop · source code</h1>

<p align="center">
  The Electron app behind <a href="../Windows/">Salchi for Windows</a> and <a href="../Linux/">Salchi for Linux</a>.<br>
  One code base, one app that keeps tasks in Notion or on the computer, three package types.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Electron-33-f7e2a0?style=flat-square&labelColor=3b2a1f" alt="Electron 33">
  <img src="https://img.shields.io/badge/tests-64%20end--to--end-a36130?style=flat-square&labelColor=3b2a1f" alt="64 end-to-end tests">
  <img src="https://img.shields.io/badge/packages-NSIS%20%C2%B7%20AppImage%20%C2%B7%20deb-f7e2a0?style=flat-square&labelColor=3b2a1f" alt="NSIS, AppImage and deb">
</p>

---

## 🚀 Development

```sh
npm install
npm start              # first run: asks for the language, then where to keep the tasks
npm run start:local    # forces tasks on this computer
npm run start:notion   # forces Notion
npm test              # end-to-end tests (uses xvfb-run on headless Linux)
```

## 📦 Packaging

```sh
npm run dist   # dist/  Salchi-Setup.exe, Salchi.AppImage, salchi_amd64.deb
```

Building the Windows installer on Linux or macOS requires Wine.

> [!NOTE]
> The installers are not code-signed, so Windows SmartScreen shows a warning the first time
> ("More info" → "Run anyway").

## 🧩 How it is organised

```
src/
├── main/                      Main process
│   ├── main.js                Entry point: wires store, window, tray and IPC
│   ├── edition.js             Where tasks live: saved choice, or guessed from a 1.x install
│   ├── floating-window.js     The always-on-top window: sizes, hover, dragging, menus
│   ├── tray.js                Tray icon and menu
│   ├── config.js              Settings file; the Notion token is encrypted with safeStorage
│   ├── autostart.js           Open at login (Windows API / freedesktop autostart on Linux)
│   ├── due-dates.js           Due-date validation, sorting and Google Calendar links
│   ├── i18n.js                Loads the translations in ../locales and picks the language
│   ├── notion-client.js       Minimal Notion REST client
│   └── stores/                TaskStore base class + Notion, local and "not chosen yet" stores
├── preload.js                 The only API the renderer can use (context isolation)
├── renderer/                  index.html, styles.css, app.js
└── assets/                    Window and tray icons
build/                         electron-builder config, icons, Linux packaging hooks, installer language menu
test/                          End-to-end tests driving the real UI
```

```mermaid
flowchart LR
    R["🖼️ Renderer (app.js)"] -- "user actions" --> P["🔒 preload.js allow-list"] --> M["⚙️ main.js"]
    M -- "full UI state" --> R
    M --> W["🪟 FloatingWindow"]
    M --> T["🔔 Tray"]
    M --> S{{"TaskStore"}}
    S -- "in Notion" --> N["☁️ NotionTaskStore"]
    S -- "on this computer" --> L["💾 LocalTaskStore"]
    S -- "not chosen yet" --> U["👋 UnsetTaskStore (welcome screen)"]
```

The main process owns all data and sends the complete UI state to the renderer after every
change; the renderer only draws it and reports user actions. This keeps the renderer simple
and makes the app easy to test from the main process.

<details>
<summary><b>🖥️ Platform notes</b></summary>

<br>


- **Hover on Windows** is detected by polling the cursor position, because DOM mouse events
  can be lost while the window is being resized under the cursor.
- **Linux** has no global cursor position under Wayland, so the renderer reports hover
  instead. The app runs through XWayland (`--ozone-platform=x11`), since Wayland does not let
  apps position their own windows.
- **Ubuntu 24.04+** blocks the user namespaces Chromium's sandbox relies on. The `.deb`
  installs an AppArmor profile (as Chrome and VS Code do); the AppImage starts with
  `--no-sandbox`. See `build/hooks/after-pack.js` and `build/linux/postinst.sh`.

</details>

<details>
<summary><b>🔁 Data compatibility</b></summary>

<br>


- Version 1.0 of the local edition stored tasks in `tareas.json` with Spanish keys. It is
  imported automatically into `tasks.json` on first launch and the old file is kept as a backup.
- The `checkbox` setting key from 1.0 is migrated to `doneProperty`.
- Versions 1.x shipped one app per edition. Now there is a single app that saves the choice as `edition` in
  `config.json`; on an upgrade it is guessed once (Notion connected → Notion, a task file → this computer).

</details>

<p align="center"><sub><a href="../">← Salchi home</a></sub></p>
