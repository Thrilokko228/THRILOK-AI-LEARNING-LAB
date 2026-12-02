import React,{useMemo,useState} from "react";
import {predict,trainPerceptron} from "../algorithms/perceptron.js";
const X=[[0,0],[0,1],[1,0],[1,1]],y=[0,0,0,1];
export function PerceptronDemo(){const [w1,W1]=useState(1),[w2,W2]=useState(1),[bias,B]=useState(-1.5),[x1,X1]=useState(1),[x2,X2]=useState(1);const z=w1*x1+w2*x2+bias,p=predict([w1,w2],bias,[x1,x2]);const trained=useMemo(()=>trainPerceptron(X,y,{learningRate:.1,epochs:20}),[]);return <div className="experiment"><p>Explore a threshold neuron and train a perceptron on the AND truth table.</p><div className="metrics"><div><small>WEIGHTED SUM z</small><b>{z.toFixed(2)}</b></div><div><small>OUTPUT</small><b>{p}</b></div><div><small>TRAINED w₁</small><b>{trained.weights[0].toFixed(2)}</b></div><div><small>TRAINED w₂</small><b>{trained.weights[1].toFixed(2)}</b></div></div><label>Input x₁: <b>{x1}</b><input type="range" min="0" max="1" step="1" value={x1} onChange={e=>X1(+e.target.value)}/></label><label>Input x₂: <b>{x2}</b><input type="range" min="0" max="1" step="1" value={x2} onChange={e=>X2(+e.target.value)}/></label><label>Weight w₁: <b>{w1.toFixed(1)}</b><input type="range" min="-2" max="2" step=".1" value={w1} onChange={e=>W1(+e.target.value)}/></label><label>Weight w₂: <b>{w2.toFixed(1)}</b><input type="range" min="-2" max="2" step=".1" value={w2} onChange={e=>W2(+e.target.value)}/></label><label>Bias: <b>{bias.toFixed(1)}</b><input type="range" min="-3" max="2" step=".1" value={bias} onChange={e=>B(+e.target.value)}/></label><h3>Learned AND gate truth table</h3>{X.map((row,i)=><p key={i}>({row.join(", ")}) → predicted {trained.predictions[i]} · target {y[i]}</p>)}<p className="hint">The perceptron uses a hard threshold: output 1 when w·x + b is at least zero, otherwise output 0. A single perceptron cannot learn XOR because XOR is not linearly separable.</p></div>}
function Concepts(){return <><div className="lesson-block"><h3>01 · Definition</h3><p>A perceptron is a simple artificial neuron for binary classification. It multiplies inputs by weights, adds a bias and applies a step function to choose class 0 or 1.</p></div><div className="lesson-block"><h3>02 · Workflow</h3><div className="lr-diagram"><div><small>INPUTS</small><b>Feature values</b></div><span>→</span><div><small>WEIGHTED SUM</small><b>w·x + b</b></div><span>→</span><div><small>STEP</small><b>Threshold at zero</b></div><span>→</span><div><small>OUTPUT</small><b>Class 0 or 1</b></div></div><ol><li>Start with weights and bias.</li><li>Calculate the weighted sum of input features.</li><li>Apply the step activation function.</li><li>Compare prediction with the target.</li><li>Update weights and bias when an example is misclassified.</li></ol></div><div className="lesson-block"><h3>03 · Limitation</h3><p>A single perceptron creates a linear decision boundary. It can learn AND and OR but cannot learn XOR without additional nonlinear structure such as a hidden layer.</p></div></>}
function Mathematics(){return <><div className="lesson-block"><h3>1 · Weighted sum</h3><div className="lesson-equation">z = Σᵢ wᵢxᵢ + b</div><p>For x=(1,1), w=(1,1), b=−1.5: z = 1×1 + 1×1 − 1.5 = 0.5.</p></div><div className="lesson-block"><h3>2 · Step activation</h3><div className="lesson-equation">ŷ = 1 if z ≥ 0, otherwise 0</div><p>Since z=0.5 is non-negative, the prediction is class 1.</p></div><div className="lesson-block"><h3>3 · Perceptron update</h3><div className="lesson-equation">wᵢ ← wᵢ + η(y−ŷ)xᵢ &nbsp; · &nbsp; b ← b + η(y−ŷ)</div><p>If target y=0, prediction ŷ=1, learning rate η=0.1 and x=(1,1), error is −1. Each weight changes from 1 to 1−0.1=0.9, and bias changes from −1.5 to −1.6.</p></div></>}
function PythonCode(){return <div className="lesson-block"><h3>Python from scratch</h3><pre>{`def predict(weights, bias, x):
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
print("predictions:", [predict(w,b,row) for row in X])`}</pre><p>Expected predictions: [0, 0, 0, 1]. The exact learned weights depend on the example order and learning settings.</p></div>}
function Practice(){const [a,setA]=useState(""),[ok,setOk]=useState(false);return <><div className="lesson-block"><h3>Knowledge check</h3><p>Why can a single perceptron not learn XOR?</p><div className="lesson-choices">{["XOR is not linearly separable","It has too few input features","The step function always returns 0"].map(v=><button key={v} className={a===v?"selected":""} onClick={()=>{setA(v);setOk(false)}}>{v}</button>)}</div><button className="lesson-check" disabled={!a} onClick={()=>setOk(true)}>Check answer</button>{ok&&<p className={a==="XOR is not linearly separable"?"quiz-correct":"quiz-incorrect"}>{a==="XOR is not linearly separable"?"Correct!":"Try again."} A single linear boundary cannot separate the XOR classes.</p>}</div><div className="lesson-block"><h3>Exercise</h3><p>Change the perceptron weights and bias until the AND truth table is correct. Then try to construct an XOR solution using only one perceptron.</p></div><div className="lesson-block"><h3>Interview questions</h3><ol><li>What is a perceptron?</li><li>What is the role of bias?</li><li>Explain the perceptron learning rule.</li><li>What does linearly separable mean?</li><li>Why does XOR need a multilayer network?</li></ol></div></>}
export default function PerceptronLesson({tab}){return <section className="lesson-panel"><div className="lesson-panel-heading"><div><span className="eyebrow">COMPLETE LESSON · NEURAL NETWORK FOUNDATIONS</span><h2>Perceptrons</h2></div><span className="lesson-state seed">DETAILED LESSON</span></div>{tab==="Concepts"?<Concepts/>:tab==="Mathematics"?<Mathematics/>:tab==="Python Code"?<PythonCode/>:<Practice/>}</section>}
