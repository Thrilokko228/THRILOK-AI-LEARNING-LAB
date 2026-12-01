"""Simple linear regression trained with gradient descent."""

points = [(1.0, 2.0), (2.0, 3.0), (3.0, 5.0), (4.0, 4.0)]
slope = 0.0
intercept = 0.0
learning_rate = 0.01

for step in range(1000):
    slope_gradient = 0.0
    intercept_gradient = 0.0
    for x, y in points:
        error = (slope * x + intercept) - y
        slope_gradient += 2 * x * error
        intercept_gradient += 2 * error
    slope_gradient /= len(points)
    intercept_gradient /= len(points)
    slope -= learning_rate * slope_gradient
    intercept -= learning_rate * intercept_gradient

mse = sum((slope * x + intercept - y) ** 2 for x, y in points) / len(points)
print(f"slope: {slope:.3f}")
print(f"intercept: {intercept:.3f}")
print(f"MSE: {mse:.3f}")
print(f"prediction at x=5: {slope * 5 + intercept:.3f}")
