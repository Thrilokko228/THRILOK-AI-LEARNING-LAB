import math
sigmoid = lambda z: 1 / (1 + math.exp(-z))
X, Y = [[0,0],[0,1],[1,0],[1,1]], [0,1,1,0]
w1, b1 = [[.2,-.3],[-.4,.1]], [.1,-.2]
w2, b2, rate = [.3,-.2], .05, .5
for epoch in range(5000):
    for x, y in zip(X, Y):
        h = [sigmoid(sum(w1[i][j]*x[j] for j in range(2))+b1[i]) for i in range(2)]
        out = sigmoid(sum(w2[i]*h[i] for i in range(2))+b2)
        delta_out = (out-y)*out*(1-out)
        old_w2 = w2[:]
        for i in range(2): w2[i] -= rate*delta_out*h[i]
        b2 -= rate*delta_out
        for i in range(2):
            delta_h = delta_out*old_w2[i]*h[i]*(1-h[i])
            for j in range(2): w1[i][j] -= rate*delta_h*x[j]
            b1[i] -= rate*delta_h
print("XOR probabilities:")
for x in X:
    h=[sigmoid(sum(w1[i][j]*x[j] for j in range(2))+b1[i]) for i in range(2)]
    print(round(sigmoid(sum(w2[i]*h[i] for i in range(2))+b2),3))
