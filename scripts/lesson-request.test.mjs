// Run by `npm run build` (and so by CI) before vite builds the site.
import test from 'node:test';
import assert from 'node:assert/strict';
import { buildLessonMessage, mailLink, whatsappLink } from '../src/components/lessonRequest.mjs';
import { lessons } from '../src/data/lessons.mjs';

// Same keys and option ids, ignoring the wording
const shape = (v, key) => {
  if (Array.isArray(v)) return v.map((x) => shape(x));
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x, k)]));
  return key === 'id' ? v : typeof v;
};

test('the English and Chinese pages have the same structure and options', () => {
  assert.deepEqual(shape(lessons.zh), shape(lessons.en));
});

test('a message with nothing filled in is still worth sending', () => {
  assert.equal(
    buildLessonMessage(lessons.en.form, { name: '  ', focus: [] }),
    "Hi Colin, I found you on your website and I'd like to book a lesson.\n\nWhat times and prices do you have?"
  );
});

test('answers appear in the page language, in a fixed order', () => {
  const answers = { name: '小明', player: 'child', age: '9', level: 'new', format: 'pair', focus: ['net', 'footwork'], times: ['weekend'], notes: '' };
  assert.equal(
    buildLessonMessage(lessons.zh.form, answers),
    'Colin 你好，我在网站上看到你，想约课。\n\n称呼：小明\n学员：我的孩子\n年龄：9\n水平：刚开始学\n课型：双人课\n想练：步伐、网前\n方便的时间：周末\n\n请问有哪些时间，价格是多少？'
  );
});

test('links survive characters that have a meaning in URLs', () => {
  const text = 'Smash & net? 100% #1\n你好';
  const wa = new URL(whatsappLink('+1 647 655 6636', text));
  assert.equal(wa.pathname, '/16476556636');
  assert.equal(wa.searchParams.get('text'), text);
  const mail = new URL(mailLink('a@b.c', 'A & B', text));
  assert.equal(mail.searchParams.get('subject'), 'A & B');
  assert.equal(mail.searchParams.get('body'), text.replace('\n', '\r\n'));
});
