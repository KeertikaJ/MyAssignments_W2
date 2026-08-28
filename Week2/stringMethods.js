//Manipulation of strings
//Let the length of last word for a given String 
function stringFunc1(s) {
    let splitString = s.split(" ");
    let lastWord = splitString[splitString.length - 1];
    console.log(`The last word is ${lastWord} with length ${lastWord.length}`)
}

//Let the length of last word for a given String 
function stringFunc2(s) {
    let splitString = s.trim().split(" ");
    let lastWord = splitString[splitString.length - 1];
    console.log(`The last word is ${lastWord} with length ${lastWord.length}`)
}

//Check the string is Anagram 
function isAnagram(s1, s2) {
    //Check length of the string
    if (s1.length == s2.length) {
        let splitString1 = s1.trim().split("").sort();
        let splitString2 = s2.trim().split("").sort();
        let stringValue1 = splitString1.join()
        let stringValue2 = splitString2.join()

        if (stringValue1 === stringValue2) {
            return true;
        } else {
            return false;
        }
    } else {
        return false;
    }
}

stringFunc1("Hello World");
stringFunc2(" fly me to the moon ");
console.log(isAnagram("listen", "silent"))
console.log(isAnagram("hello", "world"))
