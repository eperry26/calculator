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

console.log(divide(99,0))