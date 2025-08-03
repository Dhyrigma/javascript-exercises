const leapYears = function(number) {
  // Check if the year is a leap year
  if (number % 4 === 0) {
    if (number % 100 === 0) {
      if (number % 400 === 0) {
        return true; // Divisible by 400, it's a leap year
      }
      return false; // Divisible by 100 but not by 400, not a leap year
    }
    return true; // Divisible by 4 but not by 100, it's a leap year
  }
  return false; // Not divisible by 4, not a leap year

};

// Do not edit below this line
module.exports = leapYears;
