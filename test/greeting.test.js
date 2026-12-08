import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { test } from 'node:test';
import * as pageGreeting from '../public/greeting.js';

const { greeting, nameFromQuery } = pageGreeting;

test('greets a name', () => {
  assert.equal(greeting('Ada'), 'Hello, Ada!');
});

test('greets everyone when no name is given', () => {
  assert.equal(greeting(''), 'Hello, everyone!');
  assert.equal(greeting(), 'Hello, everyone!');
});

test('reads and trims a name from the query string', () => {
  assert.equal(nameFromQuery('?name=Ada'), 'Ada');
  assert.equal(nameFromQuery('?name=%20Ada%20'), 'Ada');
});

test('returns an empty name for missing or blank query parameters', () => {
  assert.equal(nameFromQuery(''), '');
  assert.equal(nameFromQuery('?other=value'), '');
  assert.equal(nameFromQuery('?name='), '');
  assert.equal(nameFromQuery('?name=%20'), '');
});

test('page integration greets the query name and falls back when it is missing or blank', () => {
  const html = readFileSync(new URL('../public/index.html', import.meta.url), 'utf8');
  const script = html.match(/<script type="module">([\s\S]*?)<\/script>/)?.[1];
  assert.ok(script, 'page module script exists');

  const pageImport = "import { greeting, nameFromQuery } from './greeting.js';";
  assert.ok(script.includes(pageImport), 'page imports its public greeting module');
  const executableScript = script.replace(pageImport, 'const { greeting, nameFromQuery } = pageGreeting;');

  for (const [search, expected] of [
    ['?name=Ada', 'Hello, Ada!'],
    ['?name=%20', 'Hello, everyone!'],
    ['', 'Hello, everyone!'],
  ]) {
    const nodes = {};
    runInNewContext(executableScript, {
      pageGreeting,
      window: { location: { search } },
      document: { getElementById: (id) => (nodes[id] ??= { textContent: '' }) },
      fetch: () => Promise.reject(new Error('version metadata is unavailable in this test')),
    });
    assert.equal(nodes.greeting.textContent, expected, `search string ${JSON.stringify(search)}`);
  }
});
