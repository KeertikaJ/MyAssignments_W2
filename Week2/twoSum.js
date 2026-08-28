//Sum of two digits should get a specific target and print that in "7+11 (2, 4), 4+14 (1, 5)" format
const a = function twoSum() {
    const nums = [2, 4, 7, 8, 11, 14];
    const target = 18;
    let results = new Map();
    let twoSum;

    for (let index = 0; index < nums.length; index++) {
        for (let index1 = index + 1; index1 < nums.length; index1++) {
            twoSum = nums[index] + nums[index1];
            if (twoSum === target) {
                results.set(nums[index] + "+" + nums[index1],"("+index+", "+index1+")");
            }
        }
    } console.log(results);
}

a();