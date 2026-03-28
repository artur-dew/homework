function processArray(arr) {
  return arr
    .map(x => Math.abs(x))
    .map(x => (x % 2 === 0 ? x ** 2 : x))
    .reduce((sum, x) => sum + x, 0);
}


function checkTwoArr(arr1, arr2) {
  const squared = arr1.map(x => x ** 2);
  return squared.sort().join(',') === arr2.sort().join(',');
}


function sortArray(arr1, arr2, value) {
  const merged = [...arr1, ...arr2];

  if (typeof value === "string") {
    return new Array(merged.length).fill(value);
  }

  return merged.sort((a, b) => a - b);
}


function numberSplit(n) {
  const half = Math.floor(n / 2);
  return [half, n - half];
}


function sortByLength(arr) {
  return arr.sort((a, b) => a.length - b.length);
}


function processEven(arr) {
  return arr
    .filter(x => x % 2 === 0)
    .sort((a, b) => a - b)
    .map(x => x * 2);
}


function reverseImage(matrix) {
  return matrix
    .reverse()
    .map(row => row.reverse());
}


function changeNumberToString(start, end) {
  const words = ["zero","one","two","three","four","five","six","seven","eight","nine"];
  
  let result = [];
  for (let i = start; i <= end; i++) {
    result.push(words[i]);
  }

  return result;
}


function addToArray(n) {
  let result = [];
  let temp = [];

  for (let i = 1; i <= n; i++) {
    temp.push(i);
    if (temp.length === 3 || i === n) {
      result.push(temp);
      temp = [];
    }
  }

  return result;
}


function mostVowels(arr) {
  const vowels = "aeiou";
  
  let maxWord = "";
  let maxCount = 0;

  for (let word of arr) {
    let count = [...word].filter(c => vowels.includes(c.toLowerCase())).length;

    if (count > maxCount) {
      maxCount = count;
      maxWord = word;
    }
  }

  return maxWord;
}