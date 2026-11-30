/**
 * @file End-to-end test of the first run (language first, then where tasks live) and of
 * switching between this computer and Notion, copying the open tasks across.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const { app } = require('electron');
const { isolateUserData, runScenario, localDate } = require('./harness');

const DATABASE_ID = '1b2f0c64d4544602b374bbad511803cd';

/* ---- Fake Notion API (just what connecting, listing and creating need) -------------- */

const pages = [
  { id: 'n1', title: 'From Notion', due: localDate(3), done: false },
  { id: 'n2', title: 'Shared', due: null, done: false },
];

global.fetch = async (url, options) => {
  const endpoint = url.replace('https://api.notion.com/v1/', '');
  const body = options.body ? JSON.parse(options.body) : null;
  const ok = (json) => ({ ok: true, json: async () => json });

  if (endpoint === `databases/${DATABASE_ID}` && options.method === 'GET') {
    return ok({
      id: DATABASE_ID,
      properties: { Tarea: { type: 'title' }, Hecho: { type: 'checkbox' }, Fecha: { type: 'date' }, Calendario: { type: 'url' } },
    });
  }
  if (endpoint === `databases/${DATABASE_ID}/query`) {
    return ok({
      results: pages.filter((p) => !p.done).map((p) => ({
        id: p.id,
        properties: {
          Tarea: { type: 'title', title: [{ plain_text: p.title }] },
          Hecho: { type: 'checkbox', checkbox: p.done },
          Fecha: { type: 'date', date: p.due ? { start: p.due } : null },
          Calendario: { type: 'url', url: null },
        },
      })),
    });
  }
  if (endpoint === 'pages' && options.method === 'POST') {
    const page = { id: `n${pages.length + 1}`, title: body.properties.title.title[0].text.content, due: body.properties.Fecha?.date.start || null, done: false };
    pages.push(page);
    return ok({ id: page.id });
  }
  return { ok: false, json: async () => ({ message: `unexpected ${options.method} ${endpoint}` }) };
};

/* ---- Scenario ------------------------------------------------------------------------ */

const userData = isolateUserData();
fs.writeFileSync(path.join(userData, 'config.json'), JSON.stringify({ autostartSet: true }));
app.getPreferredSystemLanguages = () => ['es-ES'];
const es = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', '..', 'locales', 'es.json'), 'utf8'));
const readConfig = () => JSON.parse(fs.readFileSync(path.join(userData, 'config.json'), 'utf8'));
const readTasks = () => JSON.parse(fs.readFileSync(path.join(userData, 'tasks.json'), 'utf8')).pending;
const count = (list, title) => list.filter((t) => t.title === title).length;

runScenario(async ({ js, wait, check }) => {
  console.log('First run and switching between Notion and this computer');

  // First run: the language comes first…
  check(await js(`!$('languagePanel').hidden && $('welcome').hidden && $('taskList').hidden`),
    'a fresh install asks for the language before anything else');
  await js(`[...document.querySelectorAll('#languageList button')].find((b) => b.lang === 'es').click();
    $('languageContinueButton').click();`);
  await wait(400);

  // …then where to keep the tasks.
  check(await js(`$('languagePanel').hidden && !$('welcome').hidden && $('taskList').hidden && $('addBar').hidden`),
    'then asks where to keep the tasks');
  check(await js(`$('chooseLocalButton').textContent.includes('${es['storage.local']}')`), 'asks in the chosen language');
  check(readConfig().edition === undefined, 'nothing is chosen before the user picks');

  await js(`$('chooseLocalButton').click()`);
  await wait(400);
  check(await js(`$('welcome').hidden && !$('taskList').hidden && document.body.dataset.edition === 'local'`),
    'choosing "this computer" shows the list right away');
  check(readConfig().edition === 'local', 'remembers the choice');

  await js(`window.salchi.send('add-task', { title: 'Shared', due: null });
    window.salchi.send('add-task', { title: 'Buy bread', due: '${localDate(1)}' });`);
  await wait(300);

  // Switch to Notion, copying the two local tasks ("Shared" is already there).
  await js(`window.salchi.send('ui', { settings: true })`);
  await wait(300);
  check(await js(`$('copyRow').hidden && $('saveSettingsButton').textContent === '${es['picker.confirm']}'`),
    'no copy offer while staying on this computer');
  await js(`document.querySelector('#editionPicker [data-edition="notion"]').click()`);
  check(await js(`!$('copyRow').hidden && $('copyLabel').textContent === '${es['storage.copyToNotion'].replace('{count}', 2)}'`),
    'offers to copy the open tasks to Notion');
  await js(`$('tokenInput').value = 'ntn_test'; $('linkInput').value = 'https://www.notion.so/${DATABASE_ID}';
    $('saveSettingsButton').click();`);
  await wait(900);
  check(readConfig().edition === 'notion' && await js(`document.body.dataset.edition`) === 'notion', 'switches to Notion');
  check(count(pages, 'Buy bread') === 1 && pages.find((p) => p.title === 'Buy bread').due === localDate(1),
    'copies the tasks to Notion with their dates');
  check(count(pages, 'Shared') === 1, 'does not duplicate tasks Notion already has');
  check(readTasks().length === 2, 'copies rather than moves: the local file keeps its tasks');

  // A bad link keeps everything as it was.
  await js(`window.salchi.send('ui', { settings: true })`);
  await wait(300);
  await js(`document.querySelector('#editionPicker [data-edition="local"]').click()`);
  await js(`$('copyInput').checked = false; $('saveSettingsButton').click();`);
  await wait(600);
  check(readConfig().edition === 'local' && readTasks().length === 2, 'switches back without copying when unticked');

  // And to Notion again, this time without the copy, then back with it.
  await js(`window.salchi.send('ui', { settings: true })`);
  await wait(300);
  await js(`document.querySelector('#editionPicker [data-edition="notion"]').click();
    $('linkInput').value = 'not a link'; $('saveSettingsButton').click();`);
  await wait(600);
  check(readConfig().edition === 'local' && await js(`$('settingsMessage').classList.contains('bad')`),
    'a Notion link that does not work leaves the tasks where they were');

  await js(`$('linkInput').value = 'https://www.notion.so/${DATABASE_ID}'; $('copyInput').checked = false;
    $('saveSettingsButton').click();`);
  await wait(900);
  await js(`window.salchi.send('ui', { settings: true })`);
  await wait(300);
  await js(`document.querySelector('#editionPicker [data-edition="local"]').click()`);
  check(await js(`$('copyLabel').textContent === '${es['storage.copyToLocal'].replace('{count}', 3)}'`),
    'offers to copy the Notion tasks to this computer');
  await js(`$('saveSettingsButton').click()`);
  await wait(900);
  const local = readTasks();
  check(readConfig().edition === 'local' && count(local, 'From Notion') === 1 && local.find((t) => t.title === 'From Notion').due === localDate(3),
    'copies the Notion tasks to this computer');
  check(local.length === 3 && count(local, 'Buy bread') === 1, 'does not duplicate tasks this computer already has');
  check(await js(`document.querySelectorAll('.row').length`) === 3, 'shows the merged list');
});
