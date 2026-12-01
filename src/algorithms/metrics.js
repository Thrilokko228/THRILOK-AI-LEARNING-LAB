export function accuracy(actual, predicted) {
  if (actual.length !== predicted.length || actual.length === 0) {
    throw new Error("Actual and predicted arrays must have the same non-zero length.");
  }
  return actual.filter((value, index) => value === predicted[index]).length / actual.length;
}

export function confusionMatrix(actual, predicted, labels) {
  if (actual.length !== predicted.length) throw new Error("Array lengths must match.");
  const classes = labels ?? [...new Set([...actual, ...predicted])].sort();
  const matrix = classes.map(() => classes.map(() => 0));
  actual.forEach((truth, index) => {
    const row = classes.indexOf(truth);
    const column = classes.indexOf(predicted[index]);
    if (row >= 0 && column >= 0) matrix[row][column] += 1;
  });
  return { labels: classes, matrix };
}
