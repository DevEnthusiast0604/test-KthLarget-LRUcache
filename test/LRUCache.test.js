'use strict';

const assert = require('assert');
const { LRUCache } = require('../src/LRUCache');

function createFakeClock(start = 0) {
  let current = start;
  return {
    now: () => current,
    advance: (ms) => {
      current += ms;
    },
  };
}

{
  const clock = createFakeClock();
  const cache = new LRUCache(2, clock.now);

  cache.put(1, 1);
  cache.put(2, 2);
  assert.strictEqual(cache.get(1), 1);
  cache.put(3, 3);
  assert.strictEqual(cache.get(2), -1);
  assert.strictEqual(cache.get(3), 3);
  assert.strictEqual(cache.get(1), 1);
}

{
  const clock = createFakeClock();
  const cache = new LRUCache(2, clock.now);

  cache.put(1, 'a', 1000);
  assert.strictEqual(cache.get(1), 'a');
  clock.advance(1000);
  assert.strictEqual(cache.get(1), -1);
}

{
  const clock = createFakeClock();
  const cache = new LRUCache(2, clock.now);

  cache.put('x', 1);
  cache.put('y', 2);
  cache.put('x', 42);
  cache.put('z', 3);
  assert.strictEqual(cache.get('x'), 42);
  assert.strictEqual(cache.get('y'), -1);
  assert.strictEqual(cache.get('z'), 3);
}

{
  const clock = createFakeClock();
  const cache = new LRUCache(0, clock.now);

  cache.put(1, 1);
  assert.strictEqual(cache.get(1), -1);
  assert.strictEqual(cache.size(), 0);
}

{
  const clock = createFakeClock();
  const cache = new LRUCache(2, clock.now);

  cache.put(1, 'gone', 0);
  assert.strictEqual(cache.get(1), -1);
}

{
  const clock = createFakeClock();
  const cache = new LRUCache(2, clock.now);

  cache.put(1, 'a', 5);
  cache.put(2, 'b');
  clock.advance(10);
  assert.strictEqual(cache.get(1), -1);
  cache.put(3, 'c');
  assert.strictEqual(cache.get(2), 'b');
  assert.strictEqual(cache.get(3), 'c');
}

{
  const clock = createFakeClock();
  const cache = new LRUCache(2, clock.now);

  assert.throws(
    () => cache.put(1, 1, -5),
  );
}

{
  assert.throws(
    () => new LRUCache(-1),
  );
}

{
  const clock = createFakeClock();
  const cache = new LRUCache(2, clock.now);

  assert.throws(
    () => cache.put({}, 'bad'),
  );
}

{
  const clock = createFakeClock();
  const cache = new LRUCache(2, clock.now);

  cache.put(1, 'first', 10);
  clock.advance(5);
  cache.put(1, 'updated', 20);
  clock.advance(10);
  assert.strictEqual(cache.get(1), 'updated');
  clock.advance(10);
  assert.strictEqual(cache.get(1), -1);
}

console.log('LRUCache tests passed');