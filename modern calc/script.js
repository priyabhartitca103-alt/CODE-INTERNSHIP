
let display = '0';
let previousValue = null;
let operation = null;
let waitingForNewValue = false;


const displayElement = document.getElementById('display');


function updateDisplay() {
    const displayValue = display.length > 12 ? parseFloat(display).toExponential(6) : display;
    displayElement.textContent = displayValue;
}


function inputNumber(num) {
    if (waitingForNewValue) {
        display = num;
        waitingForNewValue = false;
    } else {
        display = display === '0' ? num : display + num;
    }
    updateDisplay();
    clearOperationHighlight();
}


function inputDecimal() {
    if (waitingForNewValue) {
        display = '0.';
        waitingForNewValue = false;
    } else if (display.indexOf('.') === -1) {
        display = display + '.';
    }
    updateDisplay();
    clearOperationHighlight();
}


function clearAll() {
    display = '0';
    previousValue = null;
    operation = null;
    waitingForNewValue = false;
    updateDisplay();
    clearOperationHighlight();
}


function clearEntry() {
    display = '0';
    updateDisplay();
}


function toggleSign() {
    if (display !== '0') {
        display = display.charAt(0) === '-' ? display.slice(1) : '-' + display;
        updateDisplay();
    }
}


function setOperation(nextOperation) {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
        previousValue = inputValue;
    } else if (operation) {
        const currentValue = previousValue || 0;
        const newValue = performCalculation(currentValue, inputValue, operation);
        
        if (newValue === null) {
            showError();
            return;
        }

        display = formatNumber(newValue);
        previousValue = newValue;
        updateDisplay();
    }

    waitingForNewValue = true;
    operation = nextOperation;
    highlightOperation(nextOperation);
}


function performCalculation(prev, current, op) {
    switch (op) {
        case '+':
            return prev + current;
        case '-':
            return prev - current;
        case '×':
            return prev * current;
        case '÷':
            if (current === 0) {
                return null; 
            }
            return prev / current;
        default:
            return current;
    }
}


function calculate() {
    const inputValue = parseFloat(display);

    if (previousValue !== null && operation) {
        const newValue = performCalculation(previousValue, inputValue, operation);
        
        if (newValue === null) {
            showError();
            return;
        }

        display = formatNumber(newValue);
        previousValue = null;
        operation = null;
        waitingForNewValue = true;
        updateDisplay();
        clearOperationHighlight();
    }
}


function formatNumber(num) {
    
    if (Math.abs(num) > 999999999 || (Math.abs(num) < 0.000001 && num !== 0)) {
        return num.toExponential(6);
    }
    
    const formatted = parseFloat(num.toPrecision(12)).toString();
    
    
    if (formatted.length > 12) {
        return num.toExponential(6);
    }
    
    return formatted;
}


function showError() {
    display = 'Error';
    previousValue = null;
    operation = null;
    waitingForNewValue = true;
    displayElement.classList.add('error');
    updateDisplay();
    clearOperationHighlight();
    
    setTimeout(() => {
        displayElement.classList.remove('error');
        clearAll();
    }, 1500);
}


function highlightOperation(op) {
    clearOperationHighlight();
    const buttons = document.querySelectorAll('.btn-operation');
    buttons.forEach(button => {
        if (button.textContent === op) {
            button.classList.add('active');
        }
    });
}


function clearOperationHighlight() {
    const buttons = document.querySelectorAll('.btn-operation');
    buttons.forEach(button => {
        button.classList.remove('active');
    });
}


document.addEventListener('keydown', function(event) {
    const key = event.key;

    
    if (key === '/' || key === 'Enter') {
        event.preventDefault();
    }

    if (key >= '0' && key <= '9') {
        inputNumber(key);
    } else if (key === '.') {
        inputDecimal();
    } else if (key === '+') {
        setOperation('+');
    } else if (key === '-') {
        setOperation('-');
    } else if (key === '*') {
        setOperation('×');
    } else if (key === '/') {
        setOperation('÷');
    } else if (key === 'Enter' || key === '=') {
        calculate();
    } else if (key === 'Escape') {
        clearAll();
    } else if (key === 'Backspace') {
        if (display.length > 1 && display !== '0' && display !== 'Error') {
            display = display.slice(0, -1);
        } else {
            display = '0';
        }
        updateDisplay();
    }
});


document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('mousedown', function() {
        this.style.transform = 'translateY(0)';
    });
    
    button.addEventListener('mouseup', function() {
        this.style.transform = 'translateY(-2px)';
    });
    
    button.addEventListener('mouseleave', function() {
        this.style.transform = '';
    });
});


updateDisplay();