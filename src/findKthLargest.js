'use strict';

function swap(arr, i, j) {
  const temp = arr[i];
  arr[i] = arr[j];
  arr[j] = temp;
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function threeWayPartition(nums, left, right, pivotIndex) {
  const pivotValue = nums[pivotIndex];
  swap(nums, pivotIndex, right);

  let lt = left;
  let i = left;
  let gt = right;

  while (i <= gt) {
    if (nums[i] < pivotValue) {
      swap(nums, lt, i);
      lt += 1;
      i += 1;
    } else if (nums[i] > pivotValue) {
      swap(nums, i, gt);
      gt -= 1;
    } else {
      i += 1;
    }
  }

  return { lt, gt };
}

function findKthLargest(nums, k) {
  if (!Array.isArray(nums)) {
    throw new TypeError('nums must be an array');
  }

  if (!Number.isInteger(k)) {
    throw new TypeError('k must be an integer');
  }

  if (nums.length === 0) {
    throw new RangeError('nums must not be empty');
  }

  if (k < 1 || k > nums.length) {
    throw new RangeError('k must be in the range [1, nums.length]');
  }

  for (let i = 0; i < nums.length; i += 1) {
    if (!Number.isInteger(nums[i])) {
      throw new TypeError('nums must contain only integers');
    }
  }

  const arr = nums.slice();

  const targetIndex = arr.length - k;
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const pivotIndex = randomInt(left, right);
    const { lt, gt } = threeWayPartition(arr, left, right, pivotIndex);

    if (targetIndex < lt) {
      right = lt - 1;
    } else if (targetIndex > gt) {
      left = gt + 1;
    } else {
      return arr[targetIndex];
    }
  }

  throw new Error('Unexpected quickselect state');
}

module.exports = {
  findKthLargest,
};