//FizzBuzz and switch

//FizzBuzz
console.log('FizzBuzz Exercise:')

for(let number = 1; number <= 50; number++){
    if(number%3 == 0 && number%5 == 0){
        console.log(`${number}: FizzBuzz`);
    }
    else if(number%5 == 0){
        console.log(`${number}: Buzz`);
    }
    else if(number%3 == 0){
        console.log(`${number}: Fizz`);
    }
}

console.log('\n');

//Switch
console.log('Day Name By It\'s Number:');

for(let dayn = 1; dayn < 8; dayn++){
    switch(dayn){
        case 1:
            console.log('Sunday');
            break;
        case 2:
            console.log('Monday');
            break;
        case 3:
            console.log('Tueday');
            break;
        case 4:
            console.log('Wednesday');
            break;
        case 5:
            console.log('Thursday');
            break;
        case 6:
            console.log('Friday');
            break;
        case 7:
            console.log('Saturday');
            break;
    }
}