//variables

let firstNum = null;
let secondNum = null;
let operation = null;

//cached elements 

const operators = document.querySelectorAll('.operator');
const numbers = document.querySelectorAll('.number');
const equals = document.querySelector('.equals');
const clears = document.querySelector('#clear');
const display = document.querySelector('.display');
// const calculat = document.querySelector('#calculator');

//iterate over numbers using a forEach loop. Adding a click event to each number class. We have updateDisplay function added before console.log, in the function we append using += with event.target.innerText
//which is the current number clicked on. display.innerText shows you whats currently logged on the calculator at the time.
//event.target.innerText grabs the text of the clicked number.

numbers.forEach((number) => {
    number.addEventListener('click', (event) => {
        updateDisplay(event);
        console.log('Inside number', event.target.innerText);

    })
});

// display.innerText = '7';
// console.log(display.innerText);

const updateDisplay = (event) => {

    if (display.innerText === '0') {
        display.innerText = event.target.innerText;
    } else {
    display.innerText += event.target.innerText;
}};

operators.forEach((operator) => {
    operator.addEventListener('click', (event) => {
        firstNum = Number(display.innerText); //saves the first number
        operation = event.target.innerText;
        display.innerText = operation;
        
        //temp stores the operator on the screen
        setTimeout(() => {
            display.innerText = '';
        }, 300);

    });
});

clears.addEventListener('click', () => {
    resetCalculator();
});

const resetCalculator = () => {
   firstNum = null;
    secondNum = null;
    operation = null;
    display.innerText = '0';
}

equals.addEventListener('click', (event) => {
    secondNum = Number(display.innerText);
    calculate();

})


const calculate = () => {
    let result;
    
    switch (operation) {
        case '+': result = firstNum + secondNum; break;
        case '-': result = firstNum - secondNum; break;
        case '/': result = firstNum / secondNum; break;
        case '*': result = firstNum * secondNum; break;
    }
    display.innerText = result;
};