//Task 1 - Function Declaration
function userProfile(name) {
    console.log(`Hello, ${name}!`);
}

//Task 2 - Array Function
const double = (number)=>{ return number*2};

//Task 3 - Anonymous Function
setTimeout(function (){
    console.log("This message is delayed by 2 seconds");
}, 2000);

//Task 4 - Callback Function
function getUserData(Callback) {
    setTimeout(callbackFn, 3000);
}
//callback Function
function callbackFn(){
    console.log("Call Back Function");
}

userProfile("Keertika J")
console.log(double(20));
console.log(setTimeout);
getUserData();
