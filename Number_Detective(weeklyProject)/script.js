let secretNumber = Math.floor(Math.random()*100);
console.log(secretNumber);

function startGame(){
    let number = prompt('Enter the number');
    let message = document.querySelector('.message');
    let retry = document.querySelector('.retry-btn');

    let hint = document.querySelector('.hint');
    if(number > secretNumber){
        message.textContent = "Incorrect answer! please try again.";
        message.classList.add('red');
        hint.style.display = 'block';
        hint.textContent = 'Your number is greater than the secret number.'
        retry.style.display = 'inline'
    }
    
    else if(number < secretNumber){
        message.textContent = "Incorrect answer! please try again.";
        message.classList.add('red');
        hint.style.display = 'block';
        hint.textContent = 'Your number is less than the secret number.'
        retry.style.display = 'inline'
    }
    
    else if (number == secretNumber){
        message.classList.remove('red');
        message.classList.add('green');
        message.textContent = "Congratulations, your answer is correct";
        hint.style.display = 'none'
    }
}