function checkEvenOrOdd(input) {
  if (typeof input !== "number" || !Number.isInteger(input)) {
    return "Giá trị nhập vào không phải là số nguyên.";
  }

  if (input % 2 === 0) {
    return `Số ${input} là số chẵn.`;
  } else {
    return `Số ${input} là số lẻ.`;
  }
}

console.log(checkEvenOrOdd(4));     
console.log(checkEvenOrOdd(7));     
console.log(checkEvenOrOdd("abc")); 
console.log(checkEvenOrOdd(3.5));   