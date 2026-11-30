<p align="center">
  <img src="../assets/mac.svg" width="100%" alt="Salchi floating over a Mac desktop, with its counter in the menu bar">
</p>

<h1 align="center">🍎 Salchi for Mac</h1>

<p align="center">
  A native macOS app, written in Swift. Light, quick and at home next to your other Mac apps.<br>
  <a href="https://github.com/claudialbombin/salchi-helper/releases/latest/download/Salchi-mac.zip"><b>Download Salchi-mac.zip</b></a> &nbsp;·&nbsp; Guides: <a href="With%20Notion/">in Notion</a> · <a href="No%20Notion/">on this Mac</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/macOS-13%20Ventura%20or%20later-f7e2a0?style=flat-square&labelColor=3b2a1f" alt="macOS 13 or later">
  <img src="https://img.shields.io/badge/chips-Apple%20silicon%20%26%20Intel-f7e2a0?style=flat-square&labelColor=3b2a1f" alt="Apple silicon and Intel">
  <img src="https://img.shields.io/badge/Swift-SwiftUI%20%2B%20AppKit-a36130?style=flat-square&labelColor=3b2a1f" alt="Swift, SwiftUI and AppKit">
</p>

---

## 🐕 What's special on the Mac

| | Feature | Details |
| :---: | --- | --- |
| 🧭 | **Lives in your menu bar** | A `🐕 3` item shows how many tasks are left, with a small menu: show/hide, reload, settings, quit. No Dock icon. |
| 🪄 | **Never steals your focus** | Salchi floats in a special panel: you can tick tasks or type while your current app keeps its focus and menu bar. |
| 🖥️ | **On every Space** | It follows you across desktops (Spaces) and stays visible over full-screen apps. |
| 🧲 | **Snaps to the edges** | Drag the dog anywhere, right up to the screen edges. The list opens towards the centre and stays clear of the menu bar and the Dock. |
| 🌗 | **Light & dark** | The list follows your system appearance. |
| 🔐 | **Keychain** | Your Notion token is stored in the macOS Keychain, not in a file. |
| 🚀 | **Open at login** | One switch in ⚙️ settings, using macOS's own login-items system. |
| 📅 | **Native date picker** | Choose a day on a mini calendar, and a time if you want one. |

## 🐾 One app, two ways to keep your tasks

The first time Salchi opens, it asks for your language and then where to keep your tasks. You can change both later
in ⚙️ settings, and when you switch, Salchi offers to copy your open tasks across.

<table>
<tr>
<td width="50%" valign="top" align="center">
<a href="With%20Notion/"><img src="../assets/with-notion.svg" width="100%" alt="With Notion"></a>
<h3><a href="With%20Notion/">In Notion →</a></h3>
Same list on all your devices, automatic Google Calendar sync.
</td>
<td width="50%" valign="top" align="center">
<a href="No%20Notion/"><img src="../assets/no-notion.svg" width="100%" alt="No Notion"></a>
<h3><a href="No%20Notion/">On this Mac →</a></h3>
Tasks stay on this Mac. Nothing to set up.
</td>
</tr>
</table>

> [!TIP]
> Versions 1.x came as two separate apps. If you still have *Salchi sin Notion* in **Applications**, install the new
> *Salchi*: it finds your tasks by itself, and the old app can be deleted.

---

<details>
<summary><b>🔨 Building from source</b></summary>

<br>

You only need Apple's command-line developer tools:

```sh
xcode-select --install   # once
./build_app.sh           # → Salchi.app and Salchi-mac.zip
```

The script:

1. compiles the Swift package in release mode for Apple silicon and for Intel, and joins both into one universal
   app (it cleans the build cache if the folder was moved),
2. wraps the binary into an `.app` bundle with its icon and `Info.plist`,
3. signs it ad hoc, so it runs on this Mac,
4. saves a shareable `Salchi-mac.zip` next to it,
5. replaces and relaunches the copy in `/Applications`, if there is one.

> [!IMPORTANT]
> Ad-hoc signed apps are blocked by Gatekeeper on other Macs. Whoever receives the `.zip` opens the app once from
> **System Settings → Privacy & Security → Open Anyway**.

</details>

<details>
<summary><b>🧩 How the code is organised</b></summary>

<br>

```
Sources/Salchi/
├── Salchi.swift            Entry point
├── App/
│   ├── AppDelegate.swift   Floating panel, menu-bar item, hover / resize / position logic
│   ├── Edition.swift       Where tasks live (Notion or this Mac): saved choice, or guessed on upgrade
│   └── L10n.swift          Translations from ../locales, language choice, locale and RTL
├── Models/                 TodoItem, DueDate (+ formatting), Google Calendar links
├── Storage/                TaskBackend protocol, Notion and local backends, Keychain, settings
├── State/                  TodoStore (list + optimistic updates), UIState
├── Window/                 FloatingPanel and the window-dragging helper
└── Views/                  The dog, the card, the rows, the date picker, settings, language chooser
```

```mermaid
flowchart LR
    V["SwiftUI views"] --> S["TodoStore"]
    S --> P{{"TaskBackend protocol"}}
    P -- "In Notion" --> N["NotionBackend (Notion API)"]
    P -- "On this Mac" --> L["LocalBackend (tasks.json)"]
```

- There is a single app. On first start the card asks for the language (`LanguageChooser`) and then where to keep
  the tasks (`WelcomeView`); the choice is saved in `UserDefaults` (`edition`). Installs from 1.x skip the
  question: a token in the Keychain means Notion, an existing `tasks.json` means this Mac.
- `TodoStore` only knows the `TaskBackend` protocol, so the interface is identical either way. Switching in the
  settings swaps the backend, optionally copying the open tasks across (skipping ones already there).
- The cursor is polled rather than tracked with `NSTrackingArea`, which can miss the "mouse left" event while the
  window is being resized under the cursor.

</details>

<details>
<summary><b>🗂️ Where things are stored</b></summary>

<br>

| What | Where |
| --- | --- |
| Notion token | Keychain, item `com.claudia.salchi.notion` |
| Notion list, position, pin | `UserDefaults` of the app |
| Where tasks live (`edition`) | `UserDefaults` of the app |
| Tasks (when kept on this Mac) | `~/Library/Application Support/Salchi/tasks.json` |

</details>

<p align="center"><sub><a href="../">← Back to Salchi</a></sub></p>
