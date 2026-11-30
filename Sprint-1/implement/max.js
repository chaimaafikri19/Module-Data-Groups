function findMax(elements) {
  let max = -Infinity;

  for (const element of elements) {
    // only look at real numbers, and keep the biggest one found so far
    if (typeof element === "number" && element > max) {
      max = element;
    }
  }

  return max;
}

module.exports = findMax;
