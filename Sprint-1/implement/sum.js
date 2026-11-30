function sum(elements) {
  let total = 0;

  for (const element of elements) {
    // only add real numbers, ignore text, null, undefined
    if (typeof element === "number") {
      total += element;
    }
  }

  return total;
}

module.exports = sum;
