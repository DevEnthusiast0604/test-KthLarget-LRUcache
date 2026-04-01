# Node.js Coding Tasks

This repository contains solutions for two Node.js tasks:

1. Find the **kth largest element** in an unsorted array
2. Build an **LRU Cache** with optional expiration for each item

The code uses only standard Node.js features. No external packages are required.

## Files

```text
.
├── README.md
├── src
│   ├── findKthLargest.js
│   └── LRUCache.js
└── test
    ├── findKthLargest.test.js
    └── LRUCache.test.js
```

## Requirements

- Node.js installed on your machine
- No npm install needed

## How to run the tests

Run these commands from the project folder:

```bash
node test/findKthLargest.test.js
node test/LRUCache.test.js
```

You can also run both together:

```bash
node test/findKthLargest.test.js && node test/LRUCache.test.js
```

## Task 1: Kth Largest Element

The function `findKthLargest(nums, k)` returns the kth largest number in an unsorted array.

### Example

```js
const { findKthLargest } = require('./src/findKthLargest');

console.log(findKthLargest([3, 2, 1, 5, 6, 4], 2)); // 5
console.log(findKthLargest([3, 2, 3, 1, 2, 4, 5, 5, 6], 4)); // 4
```

### Approach

This solution uses **Quickselect**, which is more efficient than fully sorting the array when you only need one ranked value.

It does not use `Array.sort()` for the main logic.

### Edge cases handled

- empty array
- invalid `k`
- `k = 1`
- `k = nums.length`
- duplicate values
- single-element array

### Complexity

- Average time: `O(n)`
- Worst-case time: `O(n^2)`
- Extra space: `O(1)` aside from the copied input array

## Task 2: LRU Cache with Expiration

The `LRUCache` class supports:

- `put(key, value, ttl)` to insert or update a value
- `get(key)` to read a value
- optional expiration time for each entry

If the cache is full, it removes the **least recently used** item.

### Example

```js
const { LRUCache } = require('./src/LRUCache');

const cache = new LRUCache(2);

cache.put(1, 1);          // no expiration
cache.put(2, 2, 1000);    // expires after 1000 ms

console.log(cache.get(1)); // 1
console.log(cache.get(2)); // 2 if it has not expired yet

cache.put(3, 3);
console.log(cache.get(2)); // -1 if evicted or expired
```

### Approach

This cache is built with:

- a **Map** for fast lookup
- a **doubly linked list** for tracking recent use

This allows both `get` and `put` to run in constant time on average.

Expired items are removed when they are accessed.

### Edge cases handled

- capacity = 0
- negative capacity
- negative TTL
- expired entries
- updating existing keys
- invalid keys

### Complexity

- `get`: `O(1)` average
- `put`: `O(1)` average
- Space: `O(capacity)`

## Tests

The project includes unit tests using Node.js built-in `assert` module.

The tests cover:

- normal cases
- duplicates
- invalid input
- empty input
- eviction rules
- expiration behavior
- zero-capacity cache

## Notes

- No external libraries are used
- The code is written in a modular way
- JSDoc comments are included in the source files
- The solutions are designed to be easy to read and easy to test

## Summary

This project solves both tasks in a clean and efficient way using standard Node.js only.

To review the work:

1. Check the files in the `src` folder
2. Run the test files in the `test` folder
3. Read the JSDoc comments in the source code for implementation details
