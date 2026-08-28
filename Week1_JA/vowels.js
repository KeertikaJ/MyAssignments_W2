//Count the vowels fom the given String
function hasVowels(stringName) {
    let vowels = "aeiou";
    let vowelCount = 0;
    let letters;
    for (let index = 0; index < stringName.length; index++) {
        letters = stringName[index]
        if (vowels.includes(letters)) {
            vowelCount = vowelCount + 1;
        }
    }
    return vowelCount;
}
console.log("Number of Vowels = " + hasVowels("cucumber"));

