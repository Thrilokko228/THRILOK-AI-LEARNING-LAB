import math
def sigmoid(x): return 1 / (1 + math.exp(-x))
def relu(x): return max(0, x)
def tanh(x): return math.tanh(x)
def leaky_relu(x, alpha=0.01): return x if x >= 0 else alpha*x
x=-2
print("sigmoid:", round(sigmoid(x),4))
print("tanh:", round(tanh(x),4))
print("relu:", relu(x))
print("leaky relu:", leaky_relu(x))
