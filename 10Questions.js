//1. What will be the output of the following code?
console.log(number);
var number = 5;
//Answer:undefined 

//2. What is the main difference between let/const and var?
//Answer:
var: نطاقه بيكون على مستوى الفانكشن، وينفع نغيّر قيمته.
let: نطاقه بيكون داخل البلوك، وينفع نغيّر قيمته.
const: نطاقه بيكون داخل البلوك، ومينفعش نعمل إعادة تعيين لقيمته.

//3. What is the output of the following code?
let array = [1, 2, 3];
let variable = array;
variable.push(4);
console.log(array.length);
//Answer:4

//4. What is the return value of typeof null in JavaScript?
//Answer:
object 

//5. What will console.log([] == false) evaluate to in JavaScript?
/*
A) true
B) false
C) TypeError
D) undefined
*/
//Answer:true

//6. What are the values of x and y after the following code runs?
let x = 3;
let y = x++;
//Answer:
x=4 y=3

//7. Which of the following values is considered falsy in JavaScript?
/*
A) "0" (string containing zero)
B) "" (empty string)
C) [] (empty array)
D) {} (empty object)
*/
//Answer:
"" (empty string)

//8. What happens if you omit the break statement inside a switch case in JavaScript?
/*
A) It throws a SyntaxError at runtime.
B) The switch statement automatically breaks out of the block.
C) It skips all subsequent cases and terminates the switch.
D) Execution continues into the next case regardless of whether its condition matches (fall-through).
*/
//Answer:
(D)

//9. What does the continue statement do inside a for loop?
/*
A) It skips the rest of the current iteration and jumps to the next iteration of the loop.
B) It immediately terminates the entire loop.
C) It restarts the loop from the very first iteration.
D) It pauses the loop execution indefinitely.
*/
//Answer:
(A)

//10. What is the primary difference between a while loop and a do-while loop?
//Answer:
while: بتفحص الشرط الأول، ولو الشرط صح تنفذ الكود.
do-while: بتنّفذ الكود الأول مرة واحدة على الأقل، وبعد كده بتفحص الشرط.
Faiza Mohamed Ramadan 