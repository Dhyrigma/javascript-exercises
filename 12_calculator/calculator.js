const add = function(num1, num2) {
  return num1 + num2;
	
};

const subtract = function(num1, num2) {
  return num1 - num2;

};

const sum = function(args) {
  if (!Array.isArray(args)) return 0;
  if (args.length === 0) return 0;
  return args.reduce((acc, curr) => acc + curr, 0);
};

const multiply = function(args) {
  if (!Array.isArray(args)) return 0;
  if (args.length === 0) return 0;
  return args.reduce((acc, curr) => acc * curr, 1);
};

const power = function(num1, num2) {
  if (typeof num1 !== "number" || typeof num2 !== "number") {
    return "ERROR";
  }
  if (!Number.isInteger(num1) || !Number.isInteger(num2)) {
    return "ERROR";
  }
  if (num1 < 0 || num2 < 0) {
    return "ERROR";
  }
  return Math.pow(num1, num2);
	
};

const factorial = function(num) {
  if (num < 0 || !Number.isInteger(num)) {
    return "ERROR";
  }
  if (num === 0) {
    return 1;
  }
  let result = 1;
  for (let i = 1; i <= num; i++) {
    result *= i;
  }
  return result;
};

// Do not edit below this line
module.exports = {
  add,
  subtract,
  sum,
  multiply,
  power,
  factorial
};
