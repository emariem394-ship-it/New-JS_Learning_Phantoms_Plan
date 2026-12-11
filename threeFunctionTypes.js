// Function Declaration
function calcCircleArea(r){
    const pi = Math.PI;

    let circleArea = (r^2) * pi;
    return circleArea;
}
console.log(calcCircleArea(5));

console.log('\n');

//Function Exepretion
let convertDolarToPound = function(currency){
    let egyptianPounds = currency * 54.24;

    return egyptianPounds + ' Egyptain Pound.';
}
console.log(convertDolarToPound(5));

console.log('\n');

// Arrow Function
//Compiling weekly expenses
let compineWeeklyExpenses = (...weeklyExpenses) => {
    compination = weeklyExpenses.reduce((compine, expense) => {
        return compine + expense;
    });

    return compination;
}

console.log(compineWeeklyExpenses(1, 2, 5));