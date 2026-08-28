//To Skip number divisible by 5
function printNumbers() {
    let skipNum = [];
    let printNum = [];
    for (let index = 1; index <= 20; index++) {
        if (index % 5 === 0) {
            skipNum.push(index);
        } else {
            printNum.push(index);
        }
    }
    console.log(`Numbers from 1 to 20 without divisible by 5 = ${printNum}`);
    console.log(`Divisible by 5 from 1 to 2 are = ${skipNum}`);
}

printNumbers();

