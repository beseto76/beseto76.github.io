import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildMessage, mailtoUrl, gmailUrl, MAX_URL } from '../src/lib/mailto.ts';

const form = { name: 'Ada', subject: 'Q&A = 100%?', message: 'Line one\nLine two & more\n안녕하세요' };

test('the email link carries address, subject and body intact', () => {
  const url = mailtoUrl('me@example.com', buildMessage(form));
  assert.ok(url.startsWith('mailto:me@example.com?'));
  const q = new URL(url).search.slice(1);
  const get = (k: string) => decodeURIComponent(q.split('&').find((p) => p.startsWith(k + '='))!.slice(k.length + 1));
  assert.equal(get('subject'), 'Q&A = 100%?');
  assert.equal(get('body'), 'Line one\r\nLine two & more\r\n안녕하세요\r\n\r\nAda');
});

test('spaces are %20, because mail apps show + literally', () => {
  assert.doesNotMatch(mailtoUrl('a@b.c', buildMessage({ name: 'A B', subject: 'x y', message: 'p q' })), /\+/);
});

test('empty subject gets a default', () => {
  assert.equal(buildMessage({ ...form, subject: '  ' }).subject, 'Message from Ada');
});

test('Gmail link opens a filled-in compose window', () => {
  const u = new URL(gmailUrl('me@example.com', buildMessage(form)));
  assert.equal(u.host, 'mail.google.com');
  assert.equal(u.searchParams.get('to'), 'me@example.com');
  assert.equal(u.searchParams.get('su'), 'Q&A = 100%?');
});

test('Korean text reaches the length limit sooner than English', () => {
  const len = (message: string) => mailtoUrl('a@b.c', buildMessage({ name: 'A', subject: 's', message })).length;
  assert.ok(len('a'.repeat(1000)) <= MAX_URL);
  assert.ok(len('가'.repeat(1000)) > MAX_URL);
});
