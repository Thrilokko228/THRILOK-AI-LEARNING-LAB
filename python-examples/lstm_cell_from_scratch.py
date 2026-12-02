import math
sigmoid=lambda z:1/(1+math.exp(-z))
def lstm_step(x,h,c):
    f=sigmoid(x+1.0); i=sigmoid(x); o=sigmoid(x); g=math.tanh(x)
    new_c=f*c+i*g
    new_h=o*math.tanh(new_c)
    return new_h,new_c
h,c=0.0,0.5
for x in [0.4,0.8,-0.2,0.6]:
    h,c=lstm_step(x,h,c)
    print("hidden:",round(h,3),"cell:",round(c,3))
