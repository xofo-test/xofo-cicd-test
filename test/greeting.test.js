import assert from 'node:assert/strict';
import { test } from 'node:test';
import { greeting, nameFromQuery } from '../src/greeting.js';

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
