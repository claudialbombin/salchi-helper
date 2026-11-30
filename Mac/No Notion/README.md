<p align="center">
  <img src="../../assets/no-notion.svg" width="100%" alt="Salchi No Notion edition">
</p>

<h1 align="center">🍎 Salchi for Mac · No Notion</h1>

<p align="center">
  Your tasks are saved in a <b>small file on this computer</b>. No account, no setup, nothing leaves your machine.<br>
  <sub>Want the same list everywhere? You can switch to Notion any time in ⚙️ settings → <a href="../With%20Notion/">With Notion</a></sub>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/macOS-13%2B-f7e2a0?style=flat-square&labelColor=3b2a1f" alt="Mac">
  <img src="https://img.shields.io/badge/tasks-on%20this%20computer-a36130?style=flat-square&labelColor=3b2a1f" alt="Tasks on this computer">
  <img src="https://img.shields.io/badge/setup-1%20min-f7e2a0?style=flat-square&labelColor=3b2a1f" alt="Setup time">
</p>

---

## 📥 Install

**Option A: download it**

1. Download **[`Salchi-mac.zip`](https://github.com/claudialbombin/salchi-helper/releases/latest/download/Salchi-mac.zip)**, double-click it and drag **Salchi** to **Applications**.
2. Open it. macOS blocks apps from unidentified developers the first time: go to
   **System Settings → Privacy & Security**, scroll down and click **Open Anyway**.

**Option B: build it from the source code (this repository)**

1. Open **Terminal** in the `Mac` folder and run:
   ```sh
   ./build_app.sh
   ```
   The first time, macOS may ask to install the developer tools: accept, then run the command again.
2. `Salchi.app` is created in the `Mac` folder, with a shareable copy next to it as `Salchi-mac.zip`.
3. Drag `Salchi.app` to **Applications** and open it.

The first time it opens, Salchi asks for your language and then where to keep your tasks: choose **💾 On this Mac**. That's all: you can start adding tasks.

> [!NOTE]
> Salchi appears in the bottom-right corner, and a `🐕` item shows up in the menu bar. Turn on **Open at login** in ⚙️ settings if you want it every day.

> [!TIP]
> **Coming from version 1.x?** Install the new app over the old one: Salchi recognises your saved tasks or your
> Notion connection and skips the question. If you had *Salchi sin Notion* in **Applications**, you can delete it.

## 🌍 Language

Salchi speaks 46 languages, from English (US and UK), Spanish and French to Japanese, Arabic and Ukrainian.
The first time it opens, Salchi asks which one you want (yours is already selected). You can change it at any time in ⚙️ **Settings → Language**.

## 🐕 Using Salchi

| Do this | What happens |
| --- | --- |
| 🖱️ Hover the dog | The list opens; move away and it folds back. |
| ✋ Drag the dog or the list header | Moves Salchi anywhere, even flush against the screen edge. |
| ⌨️ Type in **jot something down…** and press <kbd>Enter</kbd> | Adds a task. |
| ⭕ Click the circle | Ticks the task off. |
| ✕ Hover a task | Deletes it for good. |
| 📅 Next to the text box | Gives the next task a due date before you press <kbd>Enter</kbd>. |
| 📅 Hover a task and click its calendar | Sets or changes that task's date. |
| 🖱️ Right-click a task | Every action: **Done**, **Change date…**, **Remove date**, **Add to Google Calendar** and **Delete**. |
| 📌 Pin | Keeps the list open. |
| ⟳ Reload | Fetches the list again right away. |
| ❗ A red badge on the dog | Something went wrong; hover to read the message. |

<details>
<summary><b>📅 More about due dates</b></summary>

<br>

- Quick picks: **Today**, **Tomorrow**, **Saturday**, **Monday**, or any day on
  the calendar.
- Tick **At a set time** to add a time; press **Done** to confirm.
- Under each task the date reads *today*, *tomorrow*, a weekday or a short date. It turns **red** when overdue and
  **orange** when due today.
- Dated tasks go first, soonest first. Undated ones follow in the order you added them.

</details>

## 🗓️ Google Calendar

<img align="right" src="../../assets/google-calendar.svg" width="44%" alt="The dachshund pinning tasks onto a calendar">

Right-click a task with a date → **Add to Google Calendar**.
Your browser opens Google Calendar with the event already filled in: title, day and time. Just press **Save**.

> [!NOTE]
> Automatic syncing needs your tasks in Notion, because something has to run in the cloud while your computer is
> off.

<br clear="right">

## 🔀 Switching between Notion and this Mac

Open ⚙️ settings and pick the other option under **Where to keep your tasks**. Salchi offers to **copy your open
tasks** across: they are copied, not moved, so they also stay where they were, and tasks the other side already has
are not copied twice. Nothing changes if Notion cannot be reached.

## 🔄 Update & uninstall

| | How |
| --- | --- |
| **Update** | Download the new zip, or run `./build_app.sh` again: it replaces the copy in **Applications** and relaunches it. |
| **Uninstall** | Quit Salchi from the menu-bar item and drag the app from **Applications** to the Bin. |
| **Your data** | `~/Library/Application Support/Salchi/tasks.json` |

## 🩺 Troubleshooting

<details>
<summary>“Salchi can’t be opened because Apple cannot check it”</summary>

<br>

Go to **System Settings → Privacy & Security** and click **Open Anyway**. This is needed once, because the app is signed by you, not by a registered Apple developer.

</details>

<details>
<summary>The build fails with a “module cache path” error</summary>

<br>

The folder was moved after a previous build. The script cleans the cache and retries by itself; if it still fails, delete the `.build` folder and run it again.

</details>

<details>
<summary>It runs on an Intel Mac but I sent it to an Apple-silicon Mac</summary>

<br>

That works through Rosetta 2: macOS offers to install it the first time. Building on the Apple-silicon Mac itself gives a native app.

</details>

---

<p align="center"><sub><a href="../">← Salchi for Mac</a> &nbsp;·&nbsp; <a href="../../">Salchi home</a></sub></p>
