function insertArrayAtPosition(arr1, arr2, position) {
  if (!Number.isInteger(position) || position < 0 || position > arr1.length) {
    console.log("Vị trí chèn không hợp lệ.");
    return;
  }

  const result = [
    ...arr1.slice(0, position),
    ...arr2,
    ...arr1.slice(position),
  ];

  return result;
}

const array1 = [1, 2, 3, 4];
const array2 = ["a", "b"];

console.log(insertArrayAtPosition(array1, array2, 2)); 
console.log(insertArrayAtPosition(array1, array2, 10)); 