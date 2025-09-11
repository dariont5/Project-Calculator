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
        calcMemory.continue = true;
        if (calcMemory.resetOnClick === true) {
            display.textContent = '';
            const append = display.textContent + key.textContent;
            calcMemory.resetOnClick = false;
            return updateDisplay(append);
        } else if (display.textContent === '0') {
            display.textContent = '';
            const append = display.textContent + key.textContent;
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

const calcMemory = {
    previousNum: null,
    currentNum: null,
    resetOnClick: true,
    operation: null,
    continue: true,
    hold: false,
}

function manageCalculatorNumbers(num) {
    if (calcMemory.previousNum === null) {
        calcMemory.previousNum = num;
    } else if (calcMemory.hold === true && calcMemory.continue === true){
        let results;
        calcMemory.previousNum = display.textContent;
        results = operate(calcMemory.operation, calcMemory.previousNum, calcMemory.currentNum);
        calcMemory.previousNum = results;
        results = rounding(results);
        updateDisplay(results);
    } else if (calcMemory.continue === true) {
        calcMemory.currentNum = display.textContent;
        let results;
        results = operate(calcMemory.operation, calcMemory.previousNum, calcMemory.currentNum);
        calcMemory.previousNum = results;
        results = rounding(results);
        updateDisplay(results);
    }
}

function operationFunctionMatching(operation) {
    if (operation === '+') {
        calcMemory.operation = add;
    } else if (operation === '-') {
        calcMemory.operation = subtract;
    } else if (operation === '*') {
        calcMemory.operation = multiply;
    } else if (operation === '/') {
        calcMemory.operation = divide;
    }
}

function rounding(results) {
    results = String(results);
    const parts = results.split('.');
    if (parts[1] === undefined) {
        return results;
    } else if (parts[1].length > 5) {
        return Number(results).toFixed(5);
    }
    return results;
}

const operations = document.querySelectorAll('.op');
operations.forEach((key) => {
    key.addEventListener('click', () => {
        calcMemory.resetOnClick = true;
        manageCalculatorNumbers(display.textContent);
        operationFunctionMatching(key.textContent);
        calcMemory.continue = false;
        calcMemory.hold = false;
    })
})

const equal = document.querySelector('.equal');
equal.addEventListener('click', () => {
    calcMemory.continue = true;
    if (calcMemory.previousNum === null) {
        return
    }
    manageCalculatorNumbers(display.textContent);
    calcMemory.hold = true;
    calcMemory.continue = false;
    calcMemory.resetOnClick = true;
})


function fakeClick(button) {
    button.dispatchEvent(new Event('click'));
}

const signChange = document.querySelector('.sign');
signChange.addEventListener('click', () => {
    fakeClick([...operations].find(button => button.textContent === '*'));
    display.textContent = '-1';
    calcMemory.resetOnClick = false;
    fakeClick(equal);
})

const backspace = document.querySelector('.backspace');
backspace.addEventListener('click', () => {
    if (display.textContent === '0') {
        return
    } else if (display.textContent.length === 1) {
        display.textContent = '0';
        calcMemory.previousNum = null;
        calcMemory.currentNum = null;
    } else {
        display.textContent = display.textContent.slice(0,-1);
    }
})

const clear = document.querySelector('.clear');
clear.addEventListener('click', () => {
    display.textContent = '0';
    calcMemory.previousNum = null;
    calcMemory.currentNum = null;
    calcMemory.resetOnClick = true;
    calcMemory.operation = null;
    calcMemory.continue = true;
    calcMemory.hold = false;
})