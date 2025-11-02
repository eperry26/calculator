let num1;
let num2;
let operator;
let digitPressed = false;



// Create event callbacks for each button. Use Event delegation and switch statements. Update display
let digits = document.querySelector('#digitButtons');
let operatorDiv = document.querySelector('#operators');
let display = document.querySelector('#display');
let currNums = display.textContent;
let decimalBtn = document.querySelector('.decimal');

// Keyboard support
document.addEventListener('keydown', (event) => {

    switch (event.key) {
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

        case '.':
            if (digitPressed == false) {
                currNums = '0.';
                // set to true
                digitPressed = true;
            }

            else {
                currNums = currNums + '.';
            }

            display.textContent = currNums;
            decimalBtn.disabled = true;

            break;

            // operators
        case '+':
            if (operator !== undefined & digitPressed == true) {
                // if there is an operator already defined and the equal sign wasn't pressed, evaluate those 2 numbers first
                num2 = display.textContent;
                display.textContent = num1 = operate(Number(num1), Number(num2), operator);
                operator = '+';
                digitPressed = false;
            }

            else if (operator !== undefined & digitPressed == false) {
                // if the user presses an operator button consecutively, just change operator
                operator = '+';
                display.textContent = String(num1) + '+';
            }

            else {
                operator = '+';
                num1 = display.textContent;
                display.textContent = display.textContent + '+';
                digitPressed = false; 
            }
            decimalBtn.disabled = false;
            
            break;

        case '-':
            if (operator !== undefined & digitPressed == true) {
                num2 = display.textContent;
                display.textContent = num1 = operate(Number(num1), Number(num2), operator);
                operator = '-';
                digitPressed = false;
            }

            else if (operator !== undefined & digitPressed == false) {
                // if the user presses an operator button consecutively, just change operator
                operator = '-';
                display.textContent = String(num1) + '-';

            }

            else {
                operator = '-';
                num1 = display.textContent;
                display.textContent = display.textContent + '-';
                digitPressed = false;
            }
            decimalBtn.disabled = false;
            

            break;

        case '*':
            if (operator !== undefined & digitPressed == true) {
                num2 = display.textContent;
                display.textContent = num1 = operate(Number(num1), Number(num2), operator);
                operator = '*';
                digitPressed = false;
            }

            else if (operator !== undefined & digitPressed == false) {
                // if the user presses an operator button consecutively, just change operator
                operator = '*';
                display.textContent = String(num1) + 'x';
            }

            else {
                operator = '*';
                num1 = display.textContent;
                display.textContent = display.textContent + 'x';
                digitPressed = false;
            }
            decimalBtn.disabled = false;
            
            break;

        case '/':
            if (operator !== undefined & digitPressed == true) {
                num2 = display.textContent;
                display.textContent = num1 = operate(Number(num1), Number(num2), operator);
                operator = '/';
                digitPressed = false;
            }

            else if (operator !== undefined & digitPressed == false) {
                // if the user presses an operator button consecutively, just change operator
                operator = '/';
                display.textContent = String(num1) + '/';
            }

            else {
                operator = '/';
                num1 = display.textContent;
                display.textContent = display.textContent + '/';
                digitPressed = false;
            }
            decimalBtn.disabled = false;
            
            break;

        case 'Enter': //equal sign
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
                decimalBtn.disabled = false;
            }

            break;

        case 'Backspace':
            currDisp = display.textContent;
            if (currDisp.length-1 == 0) {
                currNums = '0';
                display.textContent = currNums;
                digitPressed = false;
            }

            else {
                currNums = currDisp.slice(0,-1);
                display.textContent = currNums;
            }
            
            break;
    }
})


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

        case '.':
            if (digitPressed == false) {
                currNums = '0.';
                // set to true
                digitPressed = true;
            }

            else {
                currNums = currNums + '.';
            }

            display.textContent = currNums;
            decimalBtn.disabled = true;
            break;
    }
})

operatorDiv.addEventListener('click', (event) => {
    let target = event.target;
    
    switch (target.textContent) {
         
        // Store number that's in the display as num1
        
        case '+':
            if (operator !== undefined & digitPressed == true) {
                // if there is an operator already defined and the equal sign wasn't pressed, evaluate those 2 numbers first
                num2 = display.textContent;
                display.textContent = num1 = operate(Number(num1), Number(num2), operator);
                operator = '+';
                digitPressed = false;
            }

            else if (operator !== undefined & digitPressed == false) {
                // if the user presses an operator button consecutively, just change operator
                operator = '+';
                display.textContent = String(num1) + '+';
            }

            else {
                operator = '+';
                num1 = display.textContent;
                display.textContent = display.textContent + '+';
                digitPressed = false; 
            }
            decimalBtn.disabled = false;
            
            
            break;

        case '-':
            if (operator !== undefined & digitPressed == true) {
                num2 = display.textContent;
                display.textContent = num1 = operate(Number(num1), Number(num2), operator);
                operator = '-';
                digitPressed = false;
            }

            else if (operator !== undefined & digitPressed == false) {
                // if the user presses an operator button consecutively, just change operator
                operator = '-';
                display.textContent = String(num1) + '-';

            }

            else {
                operator = '-';
                num1 = display.textContent;
                display.textContent = display.textContent + '-';
                digitPressed = false;
            }
            decimalBtn.disabled = false;
            

            break;

        case '*':
            if (operator !== undefined & digitPressed == true) {
                num2 = display.textContent;
                display.textContent = num1 = operate(Number(num1), Number(num2), operator);
                operator = '*';
                digitPressed = false;
            }

            else if (operator !== undefined & digitPressed == false) {
                // if the user presses an operator button consecutively, just change operator
                operator = '*';
                display.textContent = String(num1) + 'x';
            }

            else {
                operator = '*';
                num1 = display.textContent;
                display.textContent = display.textContent + 'x';
                digitPressed = false;
            }
            decimalBtn.disabled = false;
            
            break;

        case '/':
            if (operator !== undefined & digitPressed == true) {
                num2 = display.textContent;
                display.textContent = num1 = operate(Number(num1), Number(num2), operator);
                operator = '/';
                digitPressed = false;
            }

            else if (operator !== undefined & digitPressed == false) {
                // if the user presses an operator button consecutively, just change operator
                operator = '/';
                display.textContent = String(num1) + '/';
            }

            else {
                operator = '/';
                num1 = display.textContent;
                display.textContent = display.textContent + '/';
                digitPressed = false;
            }
            decimalBtn.disabled = false;
            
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
                decimalBtn.disabled = false;
            }
            break;

        case 'CLEAR':
            display.textContent = '0';
            num1 = num2 = operator = undefined;
            digitPressed = false;
            decimalBtn.disabled = false;
            break;

        case 'BACK':
            currDisp = display.textContent;

            if (currDisp.length-1 == 0) {
                currNums = '0';
                display.textContent = currNums;
                digitPressed = false;
            }

            else {
                currNums = currDisp.slice(0,-1);
                display.textContent = currNums;
            }
            
            break;

    }
})

// Functions for add, subtract, multiply, and divide
// Add
function add(num1, num2) {
    result = num1 + num2;
    // round result to 5 decimal places
    return +(result.toFixed(5));
}

// Subtract
function subtract(num1, num2) {
    result = num1 - num2;
    // round result to 5 decimal places
    return +(result.toFixed(5));
}

// Multiply
function multiply(num1, num2) {
    result = num1 * num2;
    // round result to 5 decimal places
    return +(result.toFixed(5));
}

// Divide
function divide(num1, num2) {
    if (num2 == 0) {
        return "Don't divide by 0!"
    }

    else {
        result = num1/num2;
        // round result to 5 decimal places
        return +(result.toFixed(5));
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