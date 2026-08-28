//To find Largest of three numbers
let largestNum = (firNum, secNum, thiNum) => {
    if ((firNum <= secNum) && (secNum >= thiNum)) {
        return secNum;
    } else if ((firNum <= thiNum) && (thiNum >= secNum)) {
        return thiNum;
    } else {
        return firNum;
    }
}
console.log(`Largest Number is: ${largestNum(20, 90, 50)}`);