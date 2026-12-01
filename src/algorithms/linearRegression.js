// Linear regression utilities used by lessons and browser simulations.
export function predictLinear(x, slope, intercept) {
  return slope * x + intercept;
}

export function meanSquaredError(points, slope, intercept) {
  if (!points.length) return 0;
  return points.reduce((sum, point) => {
    const error = point.y - predictLinear(point.x, slope, intercept);
    return sum + error * error;
  }, 0) / points.length;
}

export function gradientStep(points, slope, intercept, learningRate) {
  if (!points.length) throw new Error("At least one training point is required.");
  if (!(learningRate > 0)) throw new Error("Learning rate must be positive.");
  let slopeGradient = 0;
  let interceptGradient = 0;
  for (const point of points) {
    const error = predictLinear(point.x, slope, intercept) - point.y;
    slopeGradient += 2 * point.x * error;
    interceptGradient += 2 * error;
  }
  slopeGradient /= points.length;
  interceptGradient /= points.length;
  return {
    slope: slope - learningRate * slopeGradient,
    intercept: intercept - learningRate * interceptGradient,
    slopeGradient,
    interceptGradient
  };
}
