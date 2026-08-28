//To Print Login and OpenTaps 
let stringUrl = "http://leaftaps.com/opentaps/control/login";
let splitString = stringUrl.split("/");
console.log(`Printing opentaps from URL: ${splitString[3]}`);
console.log(`Printing login from URL: ${splitString[5]}`);


