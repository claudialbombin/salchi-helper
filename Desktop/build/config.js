/**
 * @file electron-builder settings: one installer per system.
 *
 * There is a single app. The first time it opens it asks for the language (the Windows
 * installer already asks for it) and then whether to keep the tasks on this computer or in
 * Notion (see src/main/edition.js), so nothing edition-specific is packaged.
 * See https://www.electron.build/configuration
 */
'use strict';

const fs = require('fs');
const path = require('path');
const { writeInstallerScript } = require('./installer-language');

const LOCALES = path.join(__dirname, '..', '..', 'locales');

/**
 * Translated "Comment" lines for the Linux .desktop entry, e.g. `Comment[fr]`, so app menus
 * describe Salchi in the user's language.
 *
 * @returns {Record<string, string>}
 */
function localizedComments() {
  const { languages } = JSON.parse(fs.readFileSync(path.join(LOCALES, 'languages.json'), 'utf8'));
  const entries = {};
  for (const { code } of languages) {
    const strings = JSON.parse(fs.readFileSync(path.join(LOCALES, `${code}.json`), 'utf8'));
    // freedesktop locale keys use underscores and no script subtags: zh_CN, pt_BR…
    const key = { 'zh-Hans': 'zh_CN', 'zh-Hant': 'zh_TW' }[code] || code.replace('-', '_');
    entries[`Comment[${key}]`] = strings['autostart.comment'];
  }
  return entries;
}

/** @type {import('electron-builder').Configuration} */
module.exports = {
  appId: 'com.claudia.salchi',
  productName: 'Salchi',
  directories: { output: 'dist', buildResources: 'build' },
  files: ['src/**', 'package.json'],
  // The translations are shared with the Mac app, so they live outside this folder.
  extraResources: [{ from: LOCALES, to: 'locales', filter: ['*.json'] }],
  publish: null,

  win: {
    target: [{ target: 'nsis', arch: ['x64'] }],
    icon: 'build/icon.ico',
  },
  nsis: {
    oneClick: true,
    perMachine: false,
    runAfterFinish: true,
    createDesktopShortcut: true,
    createStartMenuShortcut: true,
    shortcutName: 'Salchi',
    installerIcon: 'build/icon.ico',
    uninstallerIcon: 'build/icon.ico',
    uninstallDisplayName: 'Salchi',
    artifactName: 'Salchi-Setup.${ext}',
    // Language menu shown before installing; generated from the shared locales folder.
    include: writeInstallerScript(path.join(__dirname, 'generated')),
  },

  linux: {
    target: [{ target: 'AppImage', arch: ['x64'] }, { target: 'deb', arch: ['x64'] }],
    // build/linux/postinst.sh expects /opt/Salchi/salchi (launcher) and salchi.bin (Electron).
    // Without this the binary is named after package.json ("salchi-desktop") and the
    // /usr/bin/salchi link and the AppArmor profile point at files that do not exist.
    executableName: 'salchi',
    icon: 'build/icon.png',
    category: 'Utility',
    synopsis: 'A floating dachshund that keeps your to-do list in sight',
    // electron-builder 25 takes the .desktop keys directly (a nested `entry` object ends up
    // in the file as "entry=[object Object]").
    desktop: {
      Name: 'Salchi',
      Comment: 'Your little dachshund for to-dos',
      ...localizedComments(),
      StartupWMClass: 'Salchi',
    },
  },
  appImage: { artifactName: 'Salchi.AppImage' },
  deb: {
    packageName: 'salchi',
    artifactName: 'salchi_amd64.deb',
    afterInstall: 'build/linux/postinst.sh',
    afterRemove: 'build/linux/postrm.sh',
  },
  afterPack: 'build/hooks/after-pack.js',
};
