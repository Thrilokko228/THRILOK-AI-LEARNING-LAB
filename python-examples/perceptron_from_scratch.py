def predict(weights, bias, x):
    z = sum(w * value for w, value in zip(weights, x)) + bias
    return 1 if z >= 0 else 0

def train(X, y, learning_rate=0.1, epochs=20):
    weights = [0.0] * len(X[0])
    bias = 0.0
    for _ in range(epochs):
        errors = 0
        for row, target in zip(X, y):
            guess = predict(weights, bias, row)
            error = target - guess
            if error:
                errors += 1
                for j in range(len(weights)):
                    weights[j] += learning_rate * error * row[j]
                bias += learning_rate * error
        if errors == 0:
            break
    return weights, bias

X = [[0,0], [0,1], [1,0], [1,1]]
y = [0,0,0,1]
w, b = train(X, y)
print("weights:", w)
print("bias:", round(b, 2))
print("predictions:", [predict(w,b,row) for row in X])
