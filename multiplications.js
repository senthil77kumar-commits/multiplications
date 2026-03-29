// 🔹 Basic Multiplication Function
function multiply(a, b) {
  return a * b;
}

let result1 = multiply(3, 4);
console.log("Basic result:", result1); // 12


// 🔹 Multiplication with message
function multiplyWithMessage(a, b) {
  let result = a * b;
  console.log("The result is:", result);
}

multiplyWithMessage(7, 8); // 56


// 🔹 Multiply 3 numbers
function multiplyThree(a, b, c) {
  return a * b * c;
}

let result2 = multiplyThree(2, 3, 4);
console.log("3 numbers result:", result2); // 24


// 🔹 Arrow Function (modern way)
const multiplyArrow = (a, b) => a * b;

console.log("Arrow function result:", multiplyArrow(5, 6)); // 30


// 🔹 Simple Calculator (only multiplication)
function calculator(num1, num2) {
  return num1 * num2;
}

console.log("Calculator result:", calculator(9, 3)); // 27


// 🔹 Taking user input (browser prompt)
let num1 = Number(prompt("Enter first number:"));
let num2 = Number(prompt("Enter second number:"));

let userResult = multiply(num1, num2);
console.log("User result:", userResult);