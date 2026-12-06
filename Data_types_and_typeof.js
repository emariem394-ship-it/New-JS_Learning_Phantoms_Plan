let name = "Mariem";
let age = 19;
let isStudent = true;
let job = null;
let address;

// Printing the type of each value:
console.log(typeof name);      // Result: "string"
console.log(typeof age);       // Result: "number"
console.log(typeof isStudent); // Result: "boolean"
console.log(typeof job);       // Result: "object" (a known JavaScript mistake with null)
console.log(typeof address);   // Result: "undefined"

// Converting a number to a string:
let ageAsString = String(age);
console.log(ageAsString);        // Result: "19" (a string, not a number)
console.log(typeof ageAsString); // Result: "string"

// Convert a string to a number:
let textNumber = "100";
let convertedNumber = Number(textNumber);
console.log(convertedNumber);        // Result: 100 (a number you can use in math)
console.log(typeof convertedNumber); // Result: "number"

// Trying to convert a word to a number:
console.log(Number(name)); // Result: NaN (Not a Number)
