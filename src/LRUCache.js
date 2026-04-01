'use strict';

class ListNode {
  constructor(key, value, expiresAt) {
    this.key = key;
    this.value = value;
    this.expiresAt = expiresAt;
    this.prev = null;
    this.next = null;
  }
}

class LRUCache {
  constructor(capacity, nowProvider = Date.now) {
    if (!Number.isInteger(capacity)) {
      throw new TypeError('capacity must be an integer');
    }

    if (capacity < 0) {
      throw new RangeError('capacity must be >= 0');
    }

    if (typeof nowProvider !== 'function') {
      throw new TypeError('nowProvider must be a function');
    }

    this.capacity = capacity;
    this.map = new Map();
    this.now = nowProvider;

    this.head = new ListNode('__HEAD__', null, null);
    this.tail = new ListNode('__TAIL__', null, null);

    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  size() {
    return this.map.size;
  }

  get(key) {
    this.#validateKey(key);

    const node = this.map.get(key);
    if (!node) {
      return -1;
    }

    if (this.#isExpired(node)) {
      this.#removeNode(node);
      this.map.delete(key);
      return -1;
    }

    this.#moveToFront(node);
    return node.value;
  }

  put(key, value, ttl) {
    this.#validateKey(key);

    const expiresAt = this.#computeExpiresAt(ttl);

    if (this.capacity === 0) {
      return;
    }

    const existing = this.map.get(key);
    if (existing) {
      if (this.#isExpired(existing)) {
        this.#removeNode(existing);
        this.map.delete(key);
      } else {
        existing.value = value;
        existing.expiresAt = expiresAt;
        this.#moveToFront(existing);
        return;
      }
    }

    const node = new ListNode(key, value, expiresAt);
    this.#addToFront(node);
    this.map.set(key, node);

    this.#evictIfNeeded();
  }

  #computeExpiresAt(ttl) {
    if (ttl === undefined || ttl === null) {
      return null;
    }

    if (!Number.isFinite(ttl)) {
      throw new TypeError('ttl must be a finite number when provided');
    }

    if (ttl < 0) {
      throw new RangeError('ttl must be >= 0');
    }

    return this.now() + ttl;
  }

  #validateKey(key) {
    const validType = typeof key === 'string' || typeof key === 'number';
    if (!validType) {
      throw new TypeError('key must be a string or number');
    }

    if (typeof key === 'number' && !Number.isFinite(key)) {
      throw new TypeError('numeric key must be finite');
    }
  }

  #isExpired(node) {
    return node.expiresAt !== null && this.now() >= node.expiresAt;
  }

  #addToFront(node) {
    node.prev = this.head;
    node.next = this.head.next;

    this.head.next.prev = node;
    this.head.next = node;
  }

  #removeNode(node) {
    node.prev.next = node.next;
    node.next.prev = node.prev;

    node.prev = null;
    node.next = null;
  }

  #moveToFront(node) {
    this.#removeNode(node);
    this.#addToFront(node);
  }

  #evictIfNeeded() {
    while (this.map.size > this.capacity) {
      const lru = this.tail.prev;
      if (lru === this.head) {
        return;
      }

      this.#removeNode(lru);
      this.map.delete(lru.key);
    }

    while (this.tail.prev !== this.head && this.#isExpired(this.tail.prev)) {
      const expired = this.tail.prev;
      this.#removeNode(expired);
      this.map.delete(expired.key);
    }
  }
}

module.exports = {
  LRUCache,
};