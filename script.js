const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

let currentInput = '';
let operator = '';
let previousInput = '';

function updateDisplay(value) {
  display.textContent = value || '0';
}

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const action = button.dataset.action;
    const value = button.textContent;

    if (button.classList.contains('number')) {
      currentInput += value;
      updateDisplay(currentInput);
    } else if (action === 'clear') {
      currentInput = '';
      previousInput = '';
      operator = '';
      updateDisplay('0');
    } else if (action === 'delete') {
      currentInput = currentInput.slice(0, -1);
      updateDisplay(currentInput);
    } else if (action === 'percent') {
      currentInput = (parseFloat(currentInput) / 100).toString();
      updateDisplay(currentInput);
    } else if (action === '=') {
      if (operator && previousInput !== '' && currentInput !== '') {
        const result = calculate(Number(previousInput), Number(currentInput), operator);
        updateDisplay(result);
        currentInput = result.toString();
        operator = '';
        previousInput = '';
      }
    } else if (['+', '-', '*', '/'].includes(action)) {
      if (currentInput === '') return;
      if (previousInput !== '') {
        const result = calculate(Number(previousInput), Number(currentInput), operator);
        previousInput = result.toString();
        updateDisplay(result);
      } else {
        previousInput = currentInput;
      }
      currentInput = '';
      operator = action;
    }
  });
});

function calculate(a, b, op) {
  switch (op) {
    case '+': return a + b;
    case '-': return a - b;
    case '*': return a * b;
    case '/': return b !== 0 ? a / b : 'Error';
    default: return 0;
  }
}
