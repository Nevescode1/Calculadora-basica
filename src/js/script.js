document.addEventListener('DOMContentLoaded', () => {
  const display = document.getElementById('display');
  const buttons = document.querySelector('.buttons');

  let currentInput = '';
  let operator = '';
  let previousInput = '';

  buttons.addEventListener('click', (event) => {
    const target = event.target;
    const value = target.textContent;

    if (target.matches('button')) {
      handleInput(value);
    }
  });

  function handleInput(value) {
    if (isNumber(value)) {
      currentInput += value;
      updateDisplay(currentInput);
    } else if (isOperator(value)) {
      handleOperator(value);
    } else if (value === '=') {
      calculateResult();
    } else if (value === 'C') {
      clearDisplay();
    }
  }

  function isNumber(value) {
    return !isNaN(parseFloat(value)) && isFinite(value);
  }

  function isOperator(value) {
    return ['+', '-', '*', '/'].includes(value);
  }

  function handleOperator(value) {
    if (currentInput === '') return;
    if (previousInput !== '') {
      calculateResult();
    }
    operator = value;
    previousInput = currentInput;
    currentInput = '';
  }

  function calculateResult() {
    if (previousInput === '' || currentInput === '') return;
    let result;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);

    switch (operator) {
      case '+':
        result = prev + current;
        break;
      case '-':
        result = prev - current;
        break;
      case '*':
        result = prev * current;
        break;
      case '/':
        result = prev / current;
        break;
      default:
        return;
    }

    currentInput = result.toString();
    operator = '';
    previousInput = '';
    updateDisplay(currentInput);
  }

  function clearDisplay() {
    currentInput = '';
    operator = '';
    previousInput = '';
    updateDisplay('0');
  }

  function updateDisplay(value) {
    display.value = value;
  }

  clearDisplay();
});
