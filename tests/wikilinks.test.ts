import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { splitWikilinks, remarkNotes, noteLinks } from '../src/lib/wikilinks.ts';

const known = new Map([['cold-paste', '/knowledge/cold-paste/']]);

test('a known note becomes a link', () => {
  assert.deepEqual(splitWikilinks('See [[cold-paste]].', known), [
    { type: 'text', value: 'See ' },
    { type: 'link', url: '/knowledge/cold-paste/', children: [{ type: 'text', value: 'cold paste' }] },
    { type: 'text', value: '.' },
  ]);
});

test('a label, different case and a heading all work', () => {
  const [link] = splitWikilinks('[[Cold-Paste#Why|cold jars]]', known) as any[];
  assert.equal(link.url, '/knowledge/cold-paste/');
  assert.equal(link.children[0].value, 'cold jars');
});

test('an unknown note becomes readable text', () => {
  assert.deepEqual(splitWikilinks('[[StencilPrinting]]', known), [{ type: 'text', value: 'Stencil Printing' }]);
  assert.deepEqual(splitWikilinks('[[SPI]]', known), [{ type: 'text', value: 'SPI' }]);
});

test('the plugin drops the opening title and leaves code alone', () => {
  const tree: any = { type: 'root', children: [
    { type: 'heading', depth: 1, children: [{ type: 'text', value: 'Title' }] },
    { type: 'paragraph', children: [{ type: 'text', value: '[[cold-paste]]' }, { type: 'inlineCode', value: '[[cold-paste]]' }] },
  ] };
  remarkNotes({ links: known })(tree);
  assert.equal(tree.children.length, 1);
  assert.deepEqual(tree.children[0].children.map((n: any) => n.type), ['link', 'inlineCode']);
});

test('only published notes can be linked to', () => {
  const dir = mkdtempSync(join(tmpdir(), 'notes-'));
  writeFileSync(join(dir, 'Live Note.md'), '---\ntitle: x\n---\ndraft: true in the text is fine');
  writeFileSync(join(dir, 'later.md'), '---\r\ndraft: true\r\n---\r\nText');
  writeFileSync(join(dir, '_template.md'), 'Text');
  assert.deepEqual([...noteLinks(dir)], [['live-note', '/knowledge/live-note/']]);
});
