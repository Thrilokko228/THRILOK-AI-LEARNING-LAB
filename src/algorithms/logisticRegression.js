export function sigmoid(score) {
  // Stable sigmoid: avoids overflow for very large positive/negative scores.
  if (score >= 0) {
    const exp = Math.exp(-score);
    return 1 / (1 + exp);
  }
  const exp = Math.exp(score);
  return exp / (1 + exp);
}

export function predictProbability(features, weights, bias = 0) {
  if (features.length !== weights.length) {
    throw new Error("Feature and weight arrays must have the same length.");
  }
  const score = features.reduce((sum, feature, index) => sum + feature * weights[index], bias);
  return sigmoid(score);
}

export function classifyProbability(probability, threshold = 0.5) {
  if (probability < 0 || probability > 1) {
    throw new RangeError("Probability must be between 0 and 1.");
  }
  if (threshold < 0 || threshold > 1) {
    throw new RangeError("Threshold must be between 0 and 1.");
  }
  return probability >= threshold ? 1 : 0;
}

export function binaryLogLoss(labels, probabilities, epsilon = 1e-15) {
  if (labels.length !== probabilities.length || labels.length === 0) {
    throw new Error("Labels and probabilities must have the same non-zero length.");
  }
  const total = labels.reduce((sum, label, index) => {
    if (label !== 0 && label !== 1) throw new Error("Labels must be binary (0 or 1).");
    const probability = Math.min(1 - epsilon, Math.max(epsilon, probabilities[index]));
    return sum - (label * Math.log(probability) + (1 - label) * Math.log(1 - probability));
  }, 0);
  return total / labels.length;
}
