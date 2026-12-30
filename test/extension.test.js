'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');
const Module = require('node:module');

const root = fs.mkdtempSync(path.join(os.tmpdir(), 'lan-vscode-ext-'));
const commands = {}, messages = [];
let trusted = true;
const settings = { exportPath: '.lan-vscode', sourceExtensions: ['.js'], excludeGlobs: [] };
const say = async (text) => { messages.push(text); };
const vscode = {
  TreeItem: class {}, TreeItemCollapsibleState: {}, ThemeIcon: class {}, EventEmitter: class { fire() {} },
  Uri: { file: (f) => f },
  window: { registerTreeDataProvider() {}, showInformationMessage: say, showErrorMessage: say, showWarningMessage: async (text, options) => { messages.push(text); return options && options.modal ? 'Create Drafts' : undefined; } },
  commands: { registerCommand: (name, run) => { commands[name.split('.')[1]] = run; } },
  workspace: { workspaceFolders: [{ uri: { fsPath: root } }], getConfiguration: () => ({ get: (k) => settings[k] }), get isTrusted() { return trusted; } }
};
const load = Module._load;
Module._load = function (name, ...rest) { return name === 'vscode' ? vscode : load.call(this, name, ...rest); };
require('../src/extension').activate({ subscriptions: [], secrets: { get: async () => undefined } });
test.after(() => fs.rmSync(root, { recursive: true, force: true }));

const exported = () => JSON.parse(fs.readFileSync(path.join(root, '.lan-vscode', 'living-architecture-diagnostic.json'), 'utf8')).report;

test('an export shows the files as they are now, not as they were at the last scan', async () => {
  for (const name of ['ARCH.md', 'NERVE.md', 'CHANGELOG.node.md']) fs.writeFileSync(path.join(root, name), 'x');
  await commands.scanWorkspace();
  fs.writeFileSync(path.join(root, 'new.js'), 'x');
  await commands.exportHandoffBundle();
  assert.deepEqual(exported().missingNodes.map((n) => n.sourcePath), ['new.js']);
});
test('drafts are made for what is missing now', async () => {
  fs.writeFileSync(path.join(root, 'later.js'), 'x');
  await commands.generateMissingNodes();
  assert.ok(fs.existsSync(path.join(root, 'later.node.md')) && fs.existsSync(path.join(root, 'new.node.md')));
});
test('nothing is written in a workspace that is not trusted', async () => {
  trusted = false;
  fs.writeFileSync(path.join(root, 'third.js'), 'x');
  await commands.generateMissingNodes(); await commands.exportHandoffBundle();
  assert.equal(fs.existsSync(path.join(root, 'third.node.md')), false);
  assert.equal(exported().missingNodes.some((n) => n.sourcePath === 'third.js'), false);
  trusted = true;
});
