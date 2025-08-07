// Declaração de variáveis
const numberButtons = document.querySelectorAll("[data-number]");
const operationButtons = document.querySelectorAll("[data-operator]");
const clearButton = document.querySelector("[data-clear]");
const deleteButton = document.querySelector("[data-delete]");
const equalsButton = document.querySelector("[data-equals]");
const previousOperandTextElement = document.querySelector(
  "[data-previous-operand]"
);
const currentOperandTextElement = document.querySelector(
  "[data-current-operand]"
);

// Manter os dados no previous-operand e no current-operand
class Calculator {
  constructor(previousOperandTextElement, currentOperandTextElement) {
    this.previousOperandTextElement = previousOperandTextElement;
    this.currentOperandTextElement = currentOperandTextElement;
    this.clear();
  }

  //   Método para inserir os numeros na calculador
  appendNumber(number) {
    if (this.currentOperand.includes(".") && number === ".") return;
    this.currentOperand = `${this.currentOperand}${number.toString()}`;
  }

  // Formatação dos numeros
  formatDisplayNumber(number) {
    const stringNumber = number.toString();

    const integerDigits = parseFloat(stringNumber.split(".")[0]);
    const decimalDigits = stringNumber.split(".")[1];

    let integerDisplay;

    if (isNaN(integerDigits)) {
      integerDisplay = "";
    } else {
      integerDisplay = integerDigits.toLocaleString("en", {
        maximumFractionDigits: 0,
      });
    }

    if (decimalDigits != null) {
      return `${integerDisplay}.${decimalDigits}`;
    } else {
      return integerDisplay;
    }
  }

  //   Método para realização das operações
  calculate() {
    let result;

    // Converter o previous e currentOperand para float
    const _previousOperand = parseFloat(this.previousOperand);
    const _currentOperand = parseFloat(this.currentOperand);

    if (isNaN(_previousOperand) || isNaN(_currentOperand)) return;

    switch (this.operation) {
      case "+":
        result = _previousOperand + _currentOperand;
        break;
      case "-":
        result = _previousOperand - _currentOperand;
        break;
      case "÷":
        result = _previousOperand / _currentOperand;
        break;
      case "*":
        result = _previousOperand * _currentOperand;
        break;
      default:
        return;
    }

    this.currentOperand = result;
    this.previousOperand = "";
    this.operation = undefined;
  }

  //   Método para inserir as operações
  chooseOperation(operation) {
    if (this.currentOperand === "") return;
    if (this.previousOperand !== "") {
      this.calculate();
    }
    this.operation = operation;

    this.previousOperand = this.currentOperand;
    this.currentOperand = "";
  }

  // Método para deletar um caractere
  delete() {
    this.currentOperand = this.currentOperand.toString().slice(0, -1);
  }

  //   Método de limpeza (botão AC)
  clear() {
    this.previousOperand = ""; // Deixa o previous operand vazio
    this.currentOperand = ""; // Deixa o current operand vazio
    this.operation = undefined; // Deixa o operation indefinido (operation responsável por armazenar a operação (+, -, *, /))
  }

  //   Método para atualizar o display com os novos valores e/ou tela limpa/item deletado
  updateDisplay() {
    this.previousOperandTextElement.innerText = `${this.formatDisplayNumber(
      this.previousOperand
    )} ${this.operation || ""}`;
    this.currentOperandTextElement.innerText = this.formatDisplayNumber(
      this.currentOperand
    );
  }
}

// Instanciar Calculator
const calculator = new Calculator(
  previousOperandTextElement,
  currentOperandTextElement
);

// Eventos

// Evento para click de numeros
for (const numberButton of numberButtons) {
  numberButton.addEventListener("click", () => {
    calculator.appendNumber(numberButton.innerText);
    calculator.updateDisplay();
  });
}

// Evento para clicks de operadores
for (const operationButton of operationButtons) {
  operationButton.addEventListener("click", () => {
    calculator.chooseOperation(operationButton.innerText);
    calculator.updateDisplay();
  });
}

// Evento para limpar o campo
clearButton.addEventListener("click", () => {
  calculator.clear();
  calculator.updateDisplay();
});

// Evento para sinal de igual
equalsButton.addEventListener("click", () => {
  calculator.calculate();
  calculator.updateDisplay();
});

// Evento para botão de deletar caracter
deleteButton.addEventListener("click", () => {
  calculator.delete();
  calculator.updateDisplay();
});
