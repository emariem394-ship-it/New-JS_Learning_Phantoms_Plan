function createCounter(){
    let counter = 0;
    return function count(){
        counter += 1;
        return counter;
    }
}

let counter = createCounter();

console.log(counter());
console.log(counter());
console.log(counter());
console.log(counter());