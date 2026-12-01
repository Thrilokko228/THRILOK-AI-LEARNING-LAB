"""Linear Regression from scratch using batch gradient descent.

Dataset: study hours (x) and test score (y).
No third-party packages are required.
"""
x_values = [1.0, 2.0, 3.0, 4.0, 5.0]
y_values = [2.0, 3.0, 5.0, 4.0, 6.0]

weight = 0.0
bias = 0.0
learning_rate = 0.01
epochs = 5000
n = len(x_values)

for epoch in range(epochs):
    weight_gradient = 0.0
    bias_gradient = 0.0

    for x, actual in zip(x_values, y_values):
        prediction = weight * x + bias
        error = prediction - actual
        weight_gradient += 2 * x * error
        bias_gradient += 2 * error

    weight_gradient /= n
    bias_gradient /= n
    weight -= learning_rate * weight_gradient
    bias -= learning_rate * bias_gradient

predictions = [weight * x + bias for x in x_values]
mse = sum((pred - actual) ** 2
          for pred, actual in zip(predictions, y_values)) / n

print(f"Learned slope: {weight:.3f}")
print(f"Learned intercept: {bias:.3f}")
print(f"Training MSE: {mse:.3f}")
print(f"Prediction for 6 study hours: {weight * 6 + bias:.3f}")
