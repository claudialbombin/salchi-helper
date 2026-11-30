/**
 * @file Works out where Salchi keeps the tasks: in Notion or in a file on this computer.
 *
 * Salchi ships as a single app. The two ways of storing tasks are still called "editions":
 *   - "notion": tasks live in a Notion database, so several computers (and the Notion
 *     mobile app) see the same list.
 *   - "local":  tasks live in a JSON file on this computer. No account needed.
 *
 * The user picks one the first time Salchi opens, and can switch later in the settings.
 * The choice is saved as `edition` in config.json.
 */
'use strict';

const fs = require('fs');
const path = require('path');

/** @enum {string} */
const Edition = Object.freeze({
  NOTION: 'notion',
  LOCAL: 'local',
});

/**
 * Maps a free-form value to a known edition.
 *
 * @param {unknown} value - Raw value from the command line, config.json or the renderer.
 * @returns {Edition | null} `null` when the value is not an edition.
 */
function parseEdition(value) {
  return Object.values(Edition).includes(value) ? /** @type {Edition} */ (value) : null;
}

/**
 * Edition forced on the command line (`--edition=local`), used in development and tests.
 *
 * @param {string[]} argv
 * @returns {Edition | null}
 */
function editionFromArgs(argv) {
  const flag = argv.find((arg) => arg.startsWith('--edition='));
  return flag ? parseEdition(flag.split('=')[1]) : null;
}

/**
 * Guesses the edition of an install that predates the single app (versions 1.x shipped one
 * app per edition). Whatever the old app left behind tells which one it was.
 *
 * @param {import('./config').ConfigStore} config
 * @param {string} userData - Folder that holds config.json and tasks.json.
 * @returns {Edition | null} `null` for a fresh install.
 */
function guessFromExistingData(config, userData) {
  if (config.get('token') && config.get('databaseId')) return Edition.NOTION;
  const hasTaskFile = ['tasks.json', 'tareas.json'].some((name) => fs.existsSync(path.join(userData, name)));
  return hasTaskFile ? Edition.LOCAL : null;
}

/**
 * Decides which edition to run, in this order: the command-line flag, the saved choice, and
 * the data left by an older version (that guess is saved so it is only made once).
 *
 * @param {object} options
 * @param {string[]} options.argv
 * @param {import('./config').ConfigStore} options.config - Already loaded.
 * @param {string} options.userData
 * @returns {Edition | null} `null` when the user still has to choose.
 */
function resolveEdition({ argv, config, userData }) {
  const forced = editionFromArgs(argv);
  if (forced) return forced;

  const saved = parseEdition(config.get('edition'));
  if (saved) return saved;

  const guessed = guessFromExistingData(config, userData);
  if (guessed) config.set('edition', guessed);
  return guessed;
}

module.exports = { Edition, parseEdition, resolveEdition };
