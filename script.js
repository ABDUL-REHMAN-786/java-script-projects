const display = document.getElementById("display");
let currentInput = "0";

function updateDisplay() {
  display.textContent = currentInput;
}

function appendNumber(num) {
  if (currentInput === "0" || currentInput === "Error") currentInput = "";
  currentInput += num;
  updateDisplay();
}

function appendOperator(op) {
  if (/[+\-*/%]$/.test(currentInput) || currentInput === "Error") return;
  currentInput += op;
  updateDisplay();
}

function appendDot() {
  if (currentInput === "Error") currentInput = "0";
  if (!currentInput.endsWith(".")) {
    currentInput += ".";
    updateDisplay();
  }
}

function clearDisplay() {
  currentInput = "0";
  updateDisplay();
}

function clearEntry() {
  if (currentInput === "Error") {
    currentInput = "0";
  } else {
    currentInput = currentInput.slice(0, -1);
    if (currentInput === "" || currentInput === "-") currentInput = "0";
  }
  updateDisplay();
}

function calculate() {
  try {
    let result = eval(currentInput.replace(/×/g, "*").replace(/÷/g, "/"));
    if (result === undefined || isNaN(result)) {
      currentInput = "Error";
    } else {
      currentInput = result.toString();
    }
  } catch (e) {
    currentInput = "Error";
  }
  updateDisplay();
}

function toggleTheme() {
  document.body.classList.toggle("dark");
}
