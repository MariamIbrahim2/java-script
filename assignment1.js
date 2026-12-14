// 1. Convert string "123" to number and add 7
const num = Number("123") + 7;
console.log(num); 

// 2. Check if value is falsy and return "Invalid"
function checkFalsy(value) {
  if (!value) {
    return "Invalid";
  }
  return value;
}
console.log(checkFalsy(0)); 

// 3. Print numbers 1 to 10 skipping even numbers using continue
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) {
    continue;
  }
  console.log(i); 

// 4. Filter even numbers from array
const numbers = [1, 2, 3, 4, 5];
const evenNumbers = numbers.filter((num) => num % 2 === 0);
console.log(evenNumbers);

// 5. Merge two arrays using spread operator
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const merged = [...arr1, ...arr2];
console.log(merged); 

// 6. Switch statement for day of week
function getDayName(dayNumber) {
  switch (dayNumber) {
    case 1:
      return "Sunday";
    case 2:
      return "Monday";
    case 3:
      return "Tuesday";
    case 4:
      return "Wednesday";
    case 5:
      return "Thursday";
    case 6:
      return "Friday";
    case 7:
      return "Saturday";
    default:
      return "Invalid day";
  }
}
console.log(getDayName(2));

// 7. Return lengths of strings using map
const words = ["a", "ab", "abc"];
const lengths = words.map((word) => word.length);
console.log(lengths); 

// 8. Check if number is divisible by 3 and 5
function checkDivisibility(num) {
  if (num % 3 === 0 && num % 5 === 0) {
    return "Divisible by both";
  }
  return "Not divisible by both";
}

// 9. Arrow function to return square of a number
const square = (num) => num * num;
console.log(square(5)); 

// 10. Destructure object and return formatted string
function formatPerson({ name, age }) {
  return `${name} is ${age} years old`;
}
const person = { name: "John", age: 25 };
console.log(formatPerson(person));

// 11. Function accepting multiple parameters (two or more) and returning their sum
function sumAll(...numbers) {
  return numbers.reduce((total, current) => total + current, 0);
}
console.log(sumAll(1, 2, 3, 4, 5));

// 12. Function returning a promise that resolves after 3 seconds with "Success"
function delayedSuccess() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Success");
    }, 3000);
  });
}
delayedSuccess().then((msg) => console.log(msg));

// 13. Function to find the largest number in an array
function findLargestNumber(arr) {
  return Math.max(...arr);
}
console.log(findLargestNumber([1, 3, 7, 2, 4]));

// 14. Function taking an object and returning an array containing only its keys
function getObjectKeys(obj) {
  return Object.keys(obj);
}
console.log(getObjectKeys({ name: "John", age: 30 })); 

// 15. Function splitting a string into an array of words based on spaces
function splitIntoWords(str) {
  return str.split(" ");
}
console.log(splitIntoWords("The quick brown fox"));}