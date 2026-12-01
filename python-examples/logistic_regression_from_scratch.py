"""Binary logistic regression trained from scratch using Python's standard library."""
import math

# Study hours and whether each learner passed (1) or did not pass (0).
x_values = [1.0, 2.0, 3.0, 4.0, 5.0, 6.0]
y_values = [0, 0, 0, 1, 1, 1]


def sigmoid(score):
    # Clip the score to keep exp() numerically safe for this small demo.
    score = max(-500.0, min(500.0, score))
    return 1.0 / (1.0 + math.exp(-score))


weight = 0.0
bias = 0.0
learning_rate = 0.1
epochs = 5000
count = len(x_values)

for _ in range(epochs):
    weight_gradient = 0.0
    bias_gradient = 0.0

    for x, actual in zip(x_values, y_values):
        probability = sigmoid(weight * x + bias)
        error = probability - actual
        weight_gradient += x * error
        bias_gradient += error

    weight -= learning_rate * weight_gradient / count
    bias -= learning_rate * bias_gradient / count


def predict_probability(x):
    return sigmoid(weight * x + bias)


def predict_class(x, threshold=0.5):
    return int(predict_probability(x) >= threshold)


print(f"Learned weight: {weight:.3f}")
print(f"Learned bias: {bias:.3f}")
print(f"Probability of passing after 2 hours: {predict_probability(2):.3f}")
print(f"Probability of passing after 5 hours: {predict_probability(5):.3f}")
print(f"Class at threshold 0.5 for 5 hours: {predict_class(5)}")
