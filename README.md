<p align="center">
  <img src="assets/hero.svg" width="100%" alt="Salchi, a dachshund typing your to-do list at a tiny desk">
</p>

<p align="center">
  <b>Checking your to-do list shouldn't be another to-do.</b><br>
  Salchi is a tiny dachshund that sits on top of everything on your screen, typing away at its laptop.<br>
  The sticker on the laptop tells you how many tasks are left. Hover over it and the whole list opens.
</p>

<p align="center">
  <a href="Mac/"><img src="https://img.shields.io/badge/macOS-13%2B-f7e2a0?style=for-the-badge&labelColor=3b2a1f" alt="macOS 13+"></a>
  <a href="Windows/"><img src="https://img.shields.io/badge/Windows-10%20%7C%2011-f7e2a0?style=for-the-badge&labelColor=3b2a1f" alt="Windows 10 and 11"></a>
  <a href="Linux/"><img src="https://img.shields.io/badge/Linux-x64-f7e2a0?style=for-the-badge&labelColor=3b2a1f" alt="Linux x64"></a>
  <img src="https://img.shields.io/badge/version-2.0.0-a36130?style=for-the-badge&labelColor=3b2a1f" alt="Version 2.0.0">
</p>

<p align="center">
  <a href="#-what-it-does">What it does</a> ·
  <a href="#-one-app-two-ways-to-keep-your-tasks">Notion or not</a> ·
  <a href="#-get-salchi">Download</a> ·
  <a href="#-installation">Installation</a> ·
  <a href="#-how-its-built">How it's built</a>
</p>

---

## ✨ What it does

| Feature | What it means |
| --- | --- |
| 🪟 **Always there** | Floats above every app, on every desktop, even over full-screen windows. |
| 👀 **One-glance check** | The sticky note on the dog's laptop is your counter. Hover to see the list, move away and it folds back. |
| 🧲 **Stays out of the way** | Drag it anywhere, even flush against the edge of the screen. Pin 📌 the list when you want it open. |
| 📅 **Due dates** | Give any task a day, and a time if you like. Overdue tasks turn red, today's turn orange, and the list sorts itself. |
| 🗓️ **Google Calendar** | Dated tasks can show up in your Google Calendar, and disappear when you tick them off. |
| 🌍 **Speaks your language** | 46 languages, chosen when you install or open it for the first time. |
| 🤖 **AI can reach it too** | When your tasks are in Notion, an assistant connected to your Notion (like Claude) can add tasks to your list for you. |

> [!NOTE]
> Salchi speaks **46 languages**: every official EU language, English (US and UK), Catalan, Basque, Galician,
> Russian, Ukrainian, Turkish, Norwegian, Chinese, Japanese, Korean, Hindi, Bengali, Indonesian, Vietnamese, Thai,
> Arabic, Hebrew, Persian and Urdu (right-to-left languages mirror the layout). Pick yours in the Windows installer
> or the first time Salchi opens, and change it whenever you like in ⚙️ settings.

## 🐾 One app, two ways to keep your tasks

There is one Salchi per system. The first time it opens, it asks for your language and then **where to keep your
tasks**. You can switch later in ⚙️ settings, and Salchi offers to copy your open tasks across (copied, not moved,
and never twice).

<table>
<tr>
<td width="50%" valign="top">

<img src="assets/with-notion.svg" width="100%" alt="The dachshund carrying a task between a laptop and a phone">

### In Notion
Your tasks live in a **Notion database**, which works as Salchi's back end.

- ☁️ The same list on every computer and on your phone (Notion app)
- 🗓️ Automatic Google Calendar sync
- 🤖 AI assistants with Notion access can add tasks
- 🔑 Needs a free Notion account and a one-off setup (≈ 3 min)

</td>
<td width="50%" valign="top">

<img src="assets/no-notion.svg" width="100%" alt="The dachshund filing tasks into a box on this computer">

### On this computer
Your tasks are saved in a **small file on your computer**. Nothing else is involved.

- ⚡ Install and go: no accounts, no setup
- 🔒 Nothing leaves your computer
- 🗓️ Add any task to Google Calendar with one click
- 🗑️ Delete tasks straight from Salchi

</td>
</tr>
</table>

## 🧭 Get Salchi

| | 🍎 Mac | 🪟 Windows | 🐧 Linux |
| --- | :---: | :---: | :---: |
| **Download** | [Salchi-mac.zip](https://github.com/claudialbombin/salchi-helper/releases/latest/download/Salchi-mac.zip) | [Salchi-Setup.exe](https://github.com/claudialbombin/salchi-helper/releases/latest/download/Salchi-Setup.exe) | [.deb](https://github.com/claudialbombin/salchi-helper/releases/latest/download/salchi_amd64.deb) · [AppImage](https://github.com/claudialbombin/salchi-helper/releases/latest/download/Salchi.AppImage) |
| **About the platform** | [Mac](Mac/) | [Windows](Windows/) | [Linux](Linux/) |
| **Guide · tasks in Notion** | [Guide](Mac/With%20Notion/) | [Guide](Windows/With%20Notion/) | [Guide](Linux/With%20Notion/) |
| **Guide · tasks on this computer** | [Guide](Mac/No%20Notion/) | [Guide](Windows/No%20Notion/) | [Guide](Linux/No%20Notion/) |

> [!TIP]
> Using Salchi on two computers (say, Linux for work and Windows for games)? Choose **Notion** on both and connect
> them to the same Notion page: they will share one list.

## 📦 Installation

<details>
<summary><b>🍎 Mac</b> (click to expand)</summary>

<br>

1. Download [`Salchi-mac.zip`](https://github.com/claudialbombin/salchi-helper/releases/latest/download/Salchi-mac.zip), or build it yourself from the [`Mac`](Mac/) folder:
   ```sh
   ./build_app.sh   # → Salchi.app and Salchi-mac.zip
   ```
   The first time, macOS may ask you to install the developer tools (`xcode-select --install`).
2. Drag **Salchi** to **Applications** and open it. If macOS blocks it, go to
   **System Settings → Privacy & Security → Open Anyway** (only once).
3. Choose your language, then where to keep your tasks. *Notion:* paste your token and list link in ⚙️ settings.

Full guides: [Tasks in Notion](Mac/With%20Notion/) · [Tasks on this Mac](Mac/No%20Notion/)

</details>

<details>
<summary><b>🪟 Windows</b> (click to expand)</summary>

<br>

1. Run [`Salchi-Setup.exe`](https://github.com/claudialbombin/salchi-helper/releases/latest/download/Salchi-Setup.exe).
2. If SmartScreen says *"Windows protected your PC"*: **More info → Run anyway**.
3. Pick Salchi's language in the menu that appears and press **OK**.
4. Salchi appears in the bottom-right corner and starts with Windows from now on.
5. Choose where to keep your tasks. *Notion:* paste your token and page link in ⚙️ settings.

Full guides: [Tasks in Notion](Windows/With%20Notion/) · [Tasks on this PC](Windows/No%20Notion/)

</details>

<details>
<summary><b>🐧 Linux</b> (click to expand)</summary>

<br>

1. **Ubuntu, Debian, Mint:** `sudo apt install ./salchi_amd64.deb` ([download](https://github.com/claudialbombin/salchi-helper/releases/latest/download/salchi_amd64.deb)).<br>
   **Any other distro:** make [`Salchi.AppImage`](https://github.com/claudialbombin/salchi-helper/releases/latest/download/Salchi.AppImage) executable (`chmod +x`) and double-click it.
2. Open **Salchi** from your applications menu. It starts at login from now on.
3. Choose your language, then where to keep your tasks. *Notion:* paste your token and page link in ⚙️ settings.

Full guides: [Tasks in Notion](Linux/With%20Notion/) · [Tasks on this computer](Linux/No%20Notion/)

</details>

<details>
<summary><b>🔑 Connecting Notion</b> (if you keep your tasks there)</summary>

<br>

1. Go to [notion.so/profile/integrations](https://www.notion.so/profile/integrations) → **New integration**
   (internal), name it *Salchi* and copy its token (it starts with `ntn_`).
2. In Notion, create an empty page (e.g. *Salchi*). On that page: **••• → Connections →** add your integration.
3. Copy the page link (**••• → Copy link**) and paste it, together with the token, in Salchi's ⚙️ settings.
   Salchi creates the task list inside the page.
4. Second computer? Paste **the same token and the same link**: Salchi finds the existing list and shares it.

</details>

<details>
<summary><b>🗓️ Google Calendar</b></summary>

<br>

- **Tasks in Notion:** set up the small script in [`GoogleCalendar`](GoogleCalendar/) once. From then on, every dated
  task appears in a *Salchi 🐕* calendar, and leaves it when you tick it off.
- **Tasks on this computer:** right-click a dated task → **Add to Google Calendar** and press Save.

</details>

## 🛠️ How it's built

<p align="center">
  <img src="assets/workshop.svg" width="80%" alt="The dachshund with a hard hat, building Salchi among spinning gears">
</p>

Salchi is three small apps that look and behave the same, plus an optional cloud helper.

```mermaid
flowchart TB
    subgraph Apps["Salchi apps"]
        direction LR
        MAC["🍎 Mac app (Swift)"]
        DESK["🪟🐧 Windows and Linux app (Electron)"]
    end
    subgraph Storage["Where tasks live"]
        direction LR
        NOTION[("☁️ Notion database")]
        LOCAL[("💾 tasks.json on the computer")]
    end
    GAS["🗓️ Google Apps Script, every 5 min"]
    GCAL[("Google Calendar")]
    MAC -- "With Notion" --> NOTION
    MAC -- "No Notion" --> LOCAL
    DESK -- "With Notion" --> NOTION
    DESK -- "No Notion" --> LOCAL
    NOTION <--> GAS --> GCAL
```

| Part | Folder | Built with | In short |
| --- | --- | --- | --- |
| 🍎 Mac app | [`Mac`](Mac/) | Swift, SwiftUI, AppKit | A borderless panel that never steals focus, plus a menu-bar counter. |
| 🪟🐧 Desktop app | [`Desktop`](Desktop/) | Electron | One code base for Windows and Linux, packaged as an installer, an AppImage and a `.deb`. |
| 🗓️ Calendar sync | [`GoogleCalendar`](GoogleCalendar/) | Google Apps Script | Mirrors dated Notion tasks into Google Calendar. |

<details>
<summary><b>Design choices worth knowing</b></summary>

<br>

- **One app per platform.** On first start Salchi asks for the language, then where to keep the tasks; both can be
  changed in the settings, and switching offers to copy the open tasks across. The rest of the app talks to a single
  "task store" interface with a Notion implementation and a local-file one. Installs from 1.x (one app per edition)
  are recognised and skip the question.
- **Optimistic updates.** Adding, ticking or dating a task updates the screen instantly; the change is saved in the
  background and rolled back if the save fails.
- **Same data everywhere.** Due dates use Notion's own format (`2026-10-30` or `2026-10-30T18:00:00+01:00`), so
  every app and the calendar script read them the same way.
- **Hover that never gets stuck.** The window grows and shrinks under the cursor, so the apps watch the cursor
  position themselves instead of trusting mouse-enter/leave events alone.
- **Tested end to end.** The desktop app has automated tests that drive the real interface against a fake Notion.

</details>

<details>
<summary><b>Notion database layout</b></summary>

<br>

| Column | Type | Meaning |
| --- | --- | --- |
| `Tarea` | Title | The task (*"task"*) |
| `Hecho` | Checkbox | Ticked off (*"done"*) |
| `Fecha` | Date | Optional due date (*"date"*), all-day or with a time |
| `Calendario` | URL | Link to the Google Calendar event, written by the sync script (*"calendar"*) |

The apps add `Fecha` and `Calendario` automatically to lists created before those columns existed.

</details>

<details>
<summary><b>Repository map</b></summary>

<br>

```
Salchi/
├── Mac/              Swift sources, build script and the Mac guides
│   ├── With Notion/  Guide: keeping tasks in Notion
│   └── No Notion/    Guide: keeping tasks on this Mac
├── Desktop/          Electron sources for Windows and Linux, with tests
├── Windows/          Windows guide
│   ├── With Notion/  Guide: keeping tasks in Notion
│   └── No Notion/    Guide: keeping tasks on this PC
├── Linux/            Linux guide
│   ├── With Notion/  Guide: keeping tasks in Notion
│   └── No Notion/    Guide: keeping tasks on this computer
├── GoogleCalendar/   Google Apps Script for calendar sync
├── locales/          The 46 translations, one JSON file per language, shared by every app
└── assets/           The animated illustrations used in these READMEs
```

</details>

---

<p align="center"><sub>Made with 💛 by Claudia López Bombín · no dachshunds were harmed in the making of this app</sub></p>
