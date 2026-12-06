let studentName = "Mariem"; 
let grade = 90;          
let alreadyAMember= false;

// بناء الشرط المركب:
if ((studentName && grade >= 80) || alreadyAMember) {
  console.log("The student is successful and eligible to apply");
} else {
  console.log("The student isn't eligible to apply");
}
