let num1;
let num2;
let operator;
let digitPressed = false;
let prevAns;


// Create event callbacks for each button. Use Event delegation and switch statements. Update display
let digits = document.querySelector('#digitButtons');
let operatorDiv = document.querySelector('#operators');
let display = document.querySelector('#display');
let currNums = display.textContent;


digits.addEventListener('click', (event) => {
    let target = event.target;
    // update text content of display div when a number is clicked

    switch (target.textContent) {
        case '1':
            if (digitPressed == false) {
                currNums = '1';
                // set to true
                digitPressed = true;
            }
            // if operator is defined, switch to num2
            else {
                currNums = currNums + '1';
            }

            display.textContent = currNums;
            break;

        case '2':
            if (digitPressed == false) {
                currNums = '2';
                // set to true
                digitPressed = true;
            }
            else {
                currNums = currNums + '2';
            }
            display.textContent = currNums;
            break;

        case '3':
            if (digitPressed == false) {
                currNums = '3';
                // set to true
                digitPressed = true;
            }
            else {
                currNums = currNums + '3';
            }
            display.textContent = currNums;
            break;

        case '4':
            if (digitPressed == false) {
                currNums = '4';
                // set to true
                digitPressed = true;
            }
            else {
                currNums = currNums + '4';
            }
            display.textContent = currNums;
            break;

        case '5':
            if (digitPressed == false) {
                currNums = '5';
                // set to true
                digitPressed = true;
            }
            else {
                currNums = currNums + '5';
            }
            display.textContent = currNums;
            break;

        case '6':
            if (digitPressed == false) {
                currNums = '6';
                // set to true
                digitPressed = true;
            }
            else {
                currNums = currNums + '6';
            }
            display.textContent = currNums;
            break;

        case '7':
            if (digitPressed == false) {
                currNums = '7';
                // set to true
                digitPressed = true;
            }
            else {
                currNums = currNums + '7';
            }
            display.textContent = currNums;
            break;

        case '8':
            if (digitPressed == false) {
                currNums = '8';
                // set to true
                digitPressed = true;
            }
            else {
                currNums = currNums + '8';
            }
            display.textContent = currNums;
            break;

        case '9':
            if (digitPressed == false) {
                currNums = '9';
                // set to true
                digitPressed = true;
            }
            else {
                currNums = currNums + '9';
            }
            display.textContent = currNums;
            break;

        case '0':
            if (digitPressed == false) {
                currNums = '0';
                // set to true
                digitPressed = true;
            }
            else {
                currNums = currNums + '0';
            }
            display.textContent = currNums;
            break;
    }
})

operatorDiv.addEventListener('click', (event) => {
    let target = event.target;
    // if there is an operator already defined and the equal sign wasn't pressed, evaluate those 2 numbers first, then set num1 equal to that answer
    // should i move this logic to each case in the switch statement?
    if (operator !== undefined) {
        console.log('hi!')
        num2 = display.textContent;
        display.textContent = operate(Number(num1), Number(num2), operator);
        digitPressed = false;
    }
    // console.log(display.textContent);
    switch (target.textContent) {
         
        // Store number that's in the display as num1
        
        case '+':
            
            operator = '+';
            num1 = display.textContent;
            
            display.textContent = display.textContent + '+';
            digitPressed = false;
            
            break;

        case '-':
            operator = '-';
            num1 = display.textContent;
            display.textContent = display.textContent + '-';
            digitPressed = false;

            break;

        case '*':
            operator = '*';
            num1 = display.textContent;
            display.textContent = display.textContent + 'x';
            digitPressed = false;
            break;

        case '/':
            operator = '/';
            num1 = display.textContent;
            display.textContent = display.textContent + '/';
            digitPressed = false;
            break;

        case '=':
            if (digitPressed == false | operator == undefined) {
                // do nothing
                
            }
            else {
                // extract num2 from display
                num2 = display.textContent;
                // populate display with answer
                display.textContent = operate(Number(num1), Number(num2), operator);
                //after function call, makes num1, num2, operator undefined
                num1 = num2 = operator = undefined;
                digitPressed = false;
            }
            break;

        case 'CLEAR':
            display.textContent = '0';
            num1 = num2 = operator = undefined;
            digitPressed = false;
            break;

    }
})

// Functions for add, subtract, multiply, and divide
// Add
function add(num1, num2) {
    return num1 + num2;
}

// Subtract
function subtract(num1, num2) {
    return num1 - num2;
}

// Multiply
function multiply(num1, num2) {
    return num1 * num2;
}

// Divide
function divide(num1, num2) {
    if (num2 == 0) {
        return "Don't divide by 0!"
    }
    else {
        return num1/num2;
    }
}

function operate(num1, num2, operator) {
    if (operator == '+') {
        return add(num1, num2)
    }
    else if (operator == '-') {
        return subtract(num1, num2)
    }
    else if (operator == '*') {
        return multiply(num1, num2)
    }
    else if (operator == '/') {
        return divide(num1, num2)
    }
}