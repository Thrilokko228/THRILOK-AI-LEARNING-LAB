import math
def rnn(sequence, wx=1.0, wh=0.7, bias=0.0):
    hidden = 0.0
    states = []
    for value in sequence:
        z = wx * value + wh * hidden + bias
        hidden = math.tanh(z)
        states.append(round(hidden, 3))
    return states
sequence = [0.2, 0.8, -0.3, 0.5, 1.0]
print("hidden states:", rnn(sequence))
