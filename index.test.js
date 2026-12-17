const { test } = require('node:test');
const assert = require('node:assert/strict');
const { add, multiply } = require('./index.js');

test('add(2, 3) retourne 5', () => {
  assert.equal(add(2, 3), 5);
});

test('multiply(4, 5) retourne 20', () => {
  assert.equal(multiply(4, 5), 20);
});

test('multiply(0, 5) retourne 0', () => {
  assert.equal(multiply(0, 5), 0);
});
