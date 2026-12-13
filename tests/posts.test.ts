import { test } from 'node:test';
import assert from 'node:assert/strict';
import { describePost, plainText, sortPosts, isVisible } from '../src/lib/posts.ts';

const post = (over = {}) => ({ id: 'my-first-note', body: '', data: {}, ...over });

test('uses the settings when they are there', () => {
  const p = describePost(post({
    data: { title: 'T', description: 'D', topic: 'SMT defects', tags: ['a'], date: new Date('2026-12-12') },
  }));
  assert.equal(p.title, 'T');
  assert.equal(p.description, 'D');
  assert.equal(p.topic, 'SMT defects');
  assert.equal(p.topicSlug, 'smt-defects');
  assert.equal(p.date?.toISOString().slice(0, 10), '2026-12-12');
  assert.equal(p.url, '/knowledge/my-first-note/');
});

test('title falls back to the first heading, then the file name', () => {
  assert.equal(describePost(post({ body: '\n# A **bold** heading\n\nText' })).title, 'A bold heading');
  assert.equal(describePost(post({ body: 'Just text' })).title, 'My first note');
});

test('a # inside a code block is not a title', () => {
  assert.equal(describePost(post({ body: '```sh\n# install\n```\n\n# Real' })).title, 'Real');
});

test('date falls back to last_updated, then nothing', () => {
  const d = new Date('2026-01-02');
  assert.equal(describePost(post({ data: { last_updated: d } })).date, d);
  assert.equal(describePost(post()).date, undefined);
});

test('topic falls back to Notes, and Korean topics get an address', () => {
  assert.equal(describePost(post()).topic, 'Notes');
  assert.equal(describePost(post({ data: { topic: '솔더 페이스트' } })).topicSlug, '솔더-페이스트');
});

test('newest first, undated last', () => {
  const ids = sortPosts([
    { title: 'none' },
    { title: 'old', date: new Date('2025-01-01') },
    { title: 'new', date: new Date('2026-01-01') },
  ]).map((p) => p.title);
  assert.deepEqual(ids, ['new', 'old', 'none']);
});

test('drafts show only in local preview', () => {
  assert.equal(isVisible({ data: { draft: true } }, false), false);
  assert.equal(isVisible({ data: { draft: true } }, true), true);
  assert.equal(isVisible({ data: {} }, false), true);
});

test('plain text for search keeps words and drops markup', () => {
  const t = plainText('# Hi\n\nSee [the *paper*](https://x.y/z) and [[some-note|my note]].\n\n| a | b |\n|---|---|\n| 1 | 2 |');
  assert.match(t, /Hi See the paper and my note\. a b 1 2/);
  assert.doesNotMatch(t, /https|\||\[|---/);
});
