//Arrays Intersection
function arrayFunc() {
    let arr1 = [1, 2, 3, 4, 5];
    let arr2 = [1, 3, 5, 7, 9, 1, 3, 5];
    let result = [];

    for (let i = 0; i < arr1.length; i++) {
        for (let j = 0; j < arr2.length; j++) {

            if (arr1[i] === arr2[j]) {
                if (!result.includes(arr1[i])) {
                    result.push(arr1[i]);
                }
            }
        }
    } console.log(arrResult);
}
arrayFunc();