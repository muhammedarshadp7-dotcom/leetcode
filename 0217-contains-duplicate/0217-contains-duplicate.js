/**
 * @param {number[]} nums
 * @return {boolean}
 */
var containsDuplicate = function(nums) {
     let uniqueNumbers = new Set(nums);

    return uniqueNumbers.size !== nums.length;
};