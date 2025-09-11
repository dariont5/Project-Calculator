// basic functions
function add(num1, num2) {
    return +num1 + +num2;
}

function subtract(num1, num2) {
    return +num1 - +num2;
}

function multiply(num1, num2) {
    return +num1 * +num2;
}

function divide(num1, num2) {
    return + num1 / +num2;
}

function operate(operation, num1, num2) {
    return operation(num1, num2);
}

const calcMemory = {
    previousNum: null,
    resetOnClick: true,
    operation: null,
}

function manageCalculatorNumbers(num) {
    calcMemory.previousNum = num;
}

const display = document.querySelector('.display');
function updateDisplay(num) {
    display.textContent = num;
}

const numKeys = document.querySelectorAll('.num');
numKeys.forEach((key) => {
    key.addEventListener('click',() => {
        if (calcMemory.resetOnClick === true) {
            display.textContent = '';
            const append = display.textContent + key.textContent;
            calcMemory.resetOnClick = false;
            return updateDisplay(append);
        }
        const append = display.textContent + key.textContent;
        return updateDisplay(append);
    })
})

const operations = document.querySelectorAll('.op');
operations.forEach((key) => {
    key.addEventListener('click', () => {
        manageCalculatorNumbers(display.textContent);
        const rawOp = key.textContent;
        if (key.textContent === '+') {
            calcMemory.operation = add;
            calcMemory.resetOnClick = true;
        } else if (key.textContent === '-') {
            calcMemory.operation = subtract;
            calcMemory.resetOnClick = true;
        } else if (key.textContent === '*') {
            calcMemory.operation = multiply;
            calcMemory.resetOnClick = true;
        } else if (key.textContent === '/') {
            calcMemory.operation = divide;
            calcMemory.resetOnClick = true;
        }
    })
})

const equal = document.querySelector('.equal');
equal.addEventListener('click', () => {
    results = String(operate(calcMemory.operation, calcMemory.previousNum, display.textContent));
    const parts = results.split('.');
    if (parts[1] === undefined) {
        return updateDisplay(results);
    } else if (parts[1].length > 5) {
        return updateDisplay(Number(results).toFixed(5));
    }
    return updateDisplay(results);
})

const clear = document.querySelector('.clear');
clear.addEventListener('click', () => {
    display.textContent = '';
    calcMemory.previousNum = null;
    calcMemory.operation = null;
    calcMemory.resetOnClick = true;
})