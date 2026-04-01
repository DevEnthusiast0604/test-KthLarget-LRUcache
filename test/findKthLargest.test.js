'use strict';

const assert = require('assert');
const { findKthLargest } = require('../src/findKthLargest');

assert.strictEqual(findKthLargest([3, 2, 1, 5, 6, 4], 2), 5);

assert.strictEqual(findKthLargest([3, 2, 3, 1, 2, 4, 5, 5, 6], 4), 4);

assert.strictEqual(findKthLargest([7, 1, 9, 3], 1), 9);

assert.strictEqual(findKthLargest([7, 1, 9, 3], 4), 1);

assert.strictEqual(findKthLargest([1], 1), 1);

assert.strictEqual(findKthLargest([-1, -5, -3, -2], 2), -2);

assert.strictEqual(findKthLargest([5, 5, 4], 2), 5);

assert.throws(
  () => findKthLargest([], 1),
);

assert.throws(
  () => findKthLargest([1, 2, 3], 0),
);

assert.throws(
  () => findKthLargest([1, 2, 3], 4),
);

assert.throws(
  () => findKthLargest('not-an-array', 1),
);

const original = [9, 4, 6, 2];
const copy = original.slice();
findKthLargest(original, 3);
assert.deepStrictEqual(original, copy);

console.log('findKthLargest tests passed');