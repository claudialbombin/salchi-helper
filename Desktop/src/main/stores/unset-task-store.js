/**
 * @file Placeholder store used before the user has chosen where to keep the tasks.
 *
 * It is always empty and ignores edits: while it is in use, the window shows the welcome
 * screen instead of the list.
 */
'use strict';

const { TaskStore } = require('./task-store');

/**
 * Empty, read-only task store.
 */
class UnsetTaskStore extends TaskStore {
  async load() {
    this.emitChange();
  }

  async add() {}

  async setDue() {}

  async persistCompletion() {}

  async createImported() {}
}

module.exports = { UnsetTaskStore };
