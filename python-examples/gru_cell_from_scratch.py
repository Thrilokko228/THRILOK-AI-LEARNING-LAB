import math
sigmoid=lambda z:1/(1+math.exp(-z))
def gru_step(x,h):
    update=sigmoid(x)
    reset=sigmoid(x)
    candidate=math.tanh(x+0.7*reset*h)
    return (1-update)*h+update*candidate
h=0.0
for x in [0.2,0.8,-0.3,0.5,1.0]:
    h=gru_step(x,h)
    print(round(h,3))
