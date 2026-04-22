// 1
function calculateDifference(a, b) {
  return a - b;
}

// 2
function isOdd(num) {
  return num % 2 !== 0;
}

// 3
function findMin(arr) {
  return Math.min(...arr);
}

// 4
function filterEvenNumbers(arr) {
  return arr.filter(num => num % 2 === 0);
}

// 5
function sortArrayDescending(arr) {
  return arr.sort((a, b) => b - a);
}

// 6
function lowercaseFirstLetter(str) {
  return str.charAt(0).toLowerCase() + str.slice(1);
}

// 7
function findAverage(arr) {
  let sum = arr.reduce((acc, num) => acc + num, 0);
  return sum / arr.length;
}

// 8
function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}


// 🔥 function call (IMPORTANT)
console.log(calculateDifference(10, 5));
console.log(isOdd(7));
console.log(findMin([3, 5, 1, 9]));
console.log(filterEvenNumbers([1, 2, 3, 4, 5, 6]));
console.log(sortArrayDescending([10, 3, 8, 1]));
console.log(lowercaseFirstLetter("Hello"));
console.log(findAverage([10, 20, 30]));
console.log(isLeapYear(2024));