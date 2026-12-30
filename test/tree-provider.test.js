'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const Module = require('node:module');

// A stand-in for the parts of the vscode API that the panel uses.
const vscode = {
  TreeItem: class { constructor(label, state) { this.label = label; this.collapsibleState = state; } },
  TreeItemCollapsibleState: { None: 0, Collapsed: 1, Expanded: 2 },
  ThemeIcon: class { constructor(id) { this.id = id; } },
  EventEmitter: class { fire() {} }
};
const load = Module._load;
Module._load = function (name, ...rest) { return name === 'vscode' ? vscode : load.call(this, name, ...rest); };
const { ArchitectureTreeProvider } = require('../src/tree-provider');

test('every section with something in it can be opened', () => {
  const panel = new ArchitectureTreeProvider();
  panel.setReport({
    status: 'warning', healthScore: 90, missingRequired: ['ARCH.md'],
    missingNodes: [{ sourcePath: 'a.js', nodePath: 'a.node.md' }],
    dirtyNodes: [{ sourcePath: 'b.js', nodePath: 'b.node.md' }],
    orphanNodes: [{ nodePath: 'c.node.md' }]
  });
  const top = panel.getChildren();
  assert.equal(top.length, 6);
  for (const section of top.slice(1)) {
    assert.equal(section.collapsibleState, vscode.TreeItemCollapsibleState.Expanded, section.label);
    assert.ok(panel.getChildren(section).length > 0, section.label);
  }
  assert.equal(top[0].collapsibleState, vscode.TreeItemCollapsibleState.None);
  assert.match(panel.getChildren(top[2])[0].label, /a\.js/);
});
