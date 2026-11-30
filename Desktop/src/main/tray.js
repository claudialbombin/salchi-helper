/**
 * @file Tray icon (Windows notification area / Linux status area) and its menu.
 */
'use strict';

const { Tray, Menu, nativeImage } = require('electron');
const { t } = require('./i18n');

/**
 * @typedef {object} TrayActions
 * @property {() => void} toggleVisible
 * @property {() => void} openSettings
 * @property {() => void} quit
 * @property {() => void} refresh - Shown only while tasks live in Notion.
 * @property {() => void} openInNotion - Shown only while tasks live in Notion.
 */

/**
 * Creates the tray icon.
 *
 * @param {object} options
 * @param {string} options.iconPath
 * @param {TrayActions} options.actions
 * @param {() => boolean} options.usesNotion - Whether tasks currently live in Notion.
 * @returns {{ setPendingCount: (count: number) => void, relabel: () => void }}
 */
function createTray({ iconPath, actions, usesNotion }) {
  const tray = new Tray(nativeImage.createFromPath(iconPath));
  let pendingCount = 0;

  /** Builds the menu in the current language, for wherever the tasks live now. */
  const buildMenu = () => {
    const notion = usesNotion();
    const template = [{ label: t('tray.toggle'), click: actions.toggleVisible }];
    if (notion) template.push({ label: t('header.reload'), click: actions.refresh });
    template.push({ label: t('tray.settings'), click: actions.openSettings });
    if (notion) template.push({ label: t('tray.openList'), click: actions.openInNotion });
    template.push({ type: 'separator' }, { label: t('tray.quit'), click: actions.quit });
    tray.setContextMenu(Menu.buildFromTemplate(template));
  };

  /** Writes the tooltip in the current language. */
  const updateTooltip = () => {
    tray.setToolTip(pendingCount ? t('tray.pending', { count: pendingCount }) : t('tray.nothing'));
  };

  buildMenu();
  tray.on('click', actions.toggleVisible);

  return {
    /**
     * Updates the tooltip with the number of open tasks.
     *
     * @param {number} count
     */
    setPendingCount(count) {
      pendingCount = count;
      updateTooltip();
    },

    /** Rebuilds the menu and tooltip after the language or the place of the tasks changes. */
    relabel() {
      buildMenu();
      updateTooltip();
    },
  };
}

module.exports = { createTray };
