function sumArrays(...arrays) {
  const result = arrays.map(arr => {
    if (!Array.isArray(arr)) return 0;

    return arr.reduce((sum, value) => sum + value, 0);
  });

  return result;
}

const totalSums = sumArrays([1, 2, 3], [4, 5], [10], []);
console.log(totalSums); 
