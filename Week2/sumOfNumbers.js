//calculates and prints the cumulative sum of numbers from 1 to a given `n`
function sumOfNumber() {
    let n = 5;
    let sum = 0;
    for (let index = 1; index <= 5; index++) {
        sum = sum + index;
    }
    return sum
}
console.log(sumOfNumber());