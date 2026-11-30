<p align="center">
  <img src="../../assets/with-notion.svg" width="100%" alt="Salchi With Notion edition">
</p>

<h1 align="center">🍎 Salchi for Mac · With Notion</h1>

<p align="center">
  Your tasks live in a <b>Notion database</b>, so the same list follows you to every computer and to the Notion app on your phone.<br>
  <sub>Prefer keeping them on this computer? You can switch any time in ⚙️ settings → <a href="../No%20Notion/">No Notion</a></sub>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/macOS-13%2B-f7e2a0?style=flat-square&labelColor=3b2a1f" alt="Mac">
  <img src="https://img.shields.io/badge/tasks-in%20Notion-a36130?style=flat-square&labelColor=3b2a1f" alt="Tasks in Notion">
  <img src="https://img.shields.io/badge/setup-%E2%89%88%205%20min-f7e2a0?style=flat-square&labelColor=3b2a1f" alt="Setup time">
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

The first time it opens, Salchi asks for your language and then where to keep your tasks: choose **☁️ In Notion** and connect it as shown below.

> [!NOTE]
> Salchi appears in the bottom-right corner, and a `🐕` item shows up in the menu bar. Turn on **Open at login** in ⚙️ settings if you want it every day.

> [!TIP]
> **Coming from version 1.x?** Install the new app over the old one: Salchi recognises your saved tasks or your
> Notion connection and skips the question. If you had *Salchi sin Notion* in **Applications**, you can delete it.

## 🔑 Connect Notion (once, ≈ 3 min)

1. Go to [notion.so/profile/integrations](https://www.notion.so/profile/integrations) → **New integration**.
   Choose **Internal**, name it *Salchi* and copy the token (it starts with `ntn_`).
2. Pick the Notion database that will hold your tasks:
   - **Already using Salchi on Windows or Linux?** Open the *Salchi* list it created inside your page.
   - **Starting fresh?** Create a database with a title column called **Tarea** and a checkbox column called
     **Hecho**. Salchi adds the date columns by itself.
3. On that database: **••• → Connections →** add your *Salchi* integration.
4. Copy the database link (**••• → Copy link**).
5. After you choose **In Notion**, Salchi shows its ⚙️ settings. Paste the **token** and, in
   **Database ID or link**, the link. Press **Connect**.

> [!TIP]
> The token is stored in your Mac's Keychain. You never have to paste it again, even after updating.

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
| 📅 Next to the text box | Gives the next task a due date before you press <kbd>Enter</kbd>. |
| 📅 Hover a task and click its calendar | Sets or changes that task's date. |
| 🖱️ Right-click a task | Every action: **Done**, **Change date…**, **Remove date**, **Open in Notion** and **Open in Google Calendar**. |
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

## 🗓️ Google Calendar (optional)

<img align="right" src="../../assets/google-calendar.svg" width="44%" alt="The dachshund pinning tasks onto a calendar">

Set up the small script in [`GoogleCalendar`](../../GoogleCalendar/) once (≈ 3 min). From then on:

- every task with a date appears in a **Salchi 🐕** calendar,
- changing the date moves the event,
- ticking the task off removes it,
- and a 🔗 next to the date opens the event.

It runs on Google's servers, so it keeps working while your computer is off.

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
| **Your data** | `UserDefaults` and the Keychain |

## 🩺 Troubleshooting

<details>
<summary>The dog has a red “!” and the list shows an error</summary>

<br>

Hover to read it. Usually it is one of these: no internet connection; the token was pasted incompletely; or the page/database is not shared with your integration (**••• → Connections** in Notion).

</details>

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
