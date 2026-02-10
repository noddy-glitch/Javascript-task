const display = document.getElementById("display");
const buttonsContainer = document.getElementById("buttons");

// Array of button values
const buttonValues = [
  "C", "⌫", "÷", "×",
  "7", "8", "9", "−",
  "4", "5", "6", "+",
  "1", "2", "3", "=",
  "0", ".",
];

// Create buttons dynamically
buttonValues.forEach(value => {
  const button = document.createElement("button");
  button.textContent = value;

  // Add class for styling "0"
  if (value === "0") button.classList.add("zero");

  // Add event listener
  button.addEventListener("click", () => handleButton(value));

  buttonsContainer.appendChild(button);
});

function handleButton(value) {
  if (value === "C") {
    clearDisplay();
  } else if (value === "⌫") {
    deleteLast();
  } else if (value === "=") {
    calculateResult();
  } else {
    appendValue(value);
  }
}

function appendValue(value) {
  if (value === "÷") value = "/";
  if (value === "×") value = "*";
  if (value === "−") value = "-"; 

  display.value += value;
}

function clearDisplay() {
  display.value = "";
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
}

function calculateResult() {
  try {
    display.value = eval(display.value); // fixed here
  } catch {
    display.value = "Error";
  }
}
