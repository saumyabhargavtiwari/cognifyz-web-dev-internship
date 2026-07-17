// 1. Button that changes color when clicked
const colorBtn = document.getElementById("colorBtn");
const colors = ["tomato", "seagreen", "goldenrod", "darkslateblue", "orange"];

colorBtn.addEventListener("click", function () {
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  colorBtn.style.backgroundColor = randomColor;
});

// 2. Greeting alert based on current time
const greetBtn = document.getElementById("greetBtn");

greetBtn.addEventListener("click", function () {
  const hour = new Date().getHours();
  let greeting;

  if (hour < 12) {
    greeting = "Good Morning!";
  } else if (hour < 17) {
    greeting = "Good Afternoon!";
  } else {
    greeting = "Good Evening!";
  }

  alert(greeting);
});

// 3. Basic calculator that adds two numbers
const addBtn = document.getElementById("addBtn");
const resultEl = document.getElementById("result");

addBtn.addEventListener("click", function () {
  const num1 = parseFloat(document.getElementById("num1").value);
  const num2 = parseFloat(document.getElementById("num2").value);

  if (isNaN(num1) || isNaN(num2)) {
    resultEl.textContent = "Please enter valid numbers.";
  } else {
    resultEl.textContent = "Result: " + (num1 + num2);
  }
});