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
    currentNum: null,
    resetOnClick: true,
    operation: null,
    calculted: true,
}

function manageCalculatorNumbers(num) {
    if (calcMemory.previousNum === null) {
        calcMemory.previousNum = null;
    }
    else if (calcMemory.calculted === false) {
        calcMemory.currentNum = display.textContent;
        display.textContent = operate(calcMemory.operation, calcMemory.currentNum, calcMemory.previousNum);
        calcMemory.previousNum = display.textContent;
    } else if (calcMemory.calculted === true) {
        calcMemory.previousNum = num;
    }
}

const display = document.querySelector('.display');
function updateDisplay(num) {
    display.textContent = num;
}

const numKeys = document.querySelectorAll('.num');
numKeys.forEach((key) => {
    if (key.textContent === '.') {
        return;
    }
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

const decimalKey = document.querySelector('.decimal');
decimalKey.addEventListener('click', () => {
    if (display.textContent.includes('.')) {
        return
    } else if (calcMemory.resetOnClick === true) {
        display.textContent = '';
        const append = display.textContent + decimalKey.textContent;
        calcMemory.resetOnClick = false;
        return updateDisplay(append);
    } else {
        const append = display.textContent + decimalKey.textContent;
        return updateDisplay(append);
    }
})

const operations = document.querySelectorAll('.op');
operations.forEach((key) => {
    key.addEventListener('click', () => {
        manageCalculatorNumbers(display.textContent);
        if (key.textContent === '+') {
            calcMemory.operation = add;
            calcMemory.resetOnClick = true;
            calcMemory.calculted = false;
        } else if (key.textContent === '-') {
            calcMemory.operation = subtract;
            calcMemory.resetOnClick = true;
            calcMemory.calculted = false;
        } else if (key.textContent === '*') {
            calcMemory.operation = multiply;
            calcMemory.resetOnClick = true;
            calcMemory.calculted = false;
        } else if (key.textContent === '/') {
            calcMemory.operation = divide;
            calcMemory.resetOnClick = true;
            calcMemory.calculted = false;
        }
    })
})



const equal = document.querySelector('.equal');
equal.addEventListener('click', () => {
    results = operate(calcMemory.operation, calcMemory.previousNum, display.textContent);
    calcMemory.calculted = true;
    // calcMemory.previousNum = results;
    results = String(results);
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
    display.textContent = '0';
    calcMemory.previousNum = null;
    calcMemory.operation = null;
    calcMemory.resetOnClick = true;
})

/*
5 + 10 = solved
5 + 17 + 3 - not solved:
prev:5
curr: 17
reset: 
operation:+
calc:false */
