/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */

const twoSum = function (nums, target) {
  // не оптимальное решение - Неэффективность O(n²)
  // for (let i = 0; i < nums.length; i++) {
  //   for (let j = 1; j <= nums.length; j++) {
  //     if (nums[j] + nums[i] == target) {
  //       return [i, j];
  //     }
  //   }
  // }

  const map = new Map();

  for (let i = 0; i < nums.length; i++) {
    const result = target - nums[i];

    if (map.has(result)) {
      return [map.get(result), i];
    } else {
      map.set(nums[i], i);
    }
  }

  // Временная сложность: O(n) - один проход
  // Пространственная сложность: O(n) - храним до n элементов в Map
};

console.log(twoSum([3, 2, 4], 6)); // [1, 2]
