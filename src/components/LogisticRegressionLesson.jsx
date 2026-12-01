import React, { useState } from "react";

const pythonCode = `# Binary Logistic Regression from scratch (one feature)
# Dataset: hours studied -> passed (1) or not passed (0)
x_values = [1.0, 2.0, 3.0, 4.0, 5.0, 6.0]
y_values = [0, 0, 0, 1, 1, 1]

def sigmoid(z):
    # Clip z to keep exp() numerically safe in this teaching example.
    z = max(-500.0, min(500.0, z))
    return 1.0 / (1.0 + __import__("math").exp(-z))

weight = 0.0
bias = 0.0
learning_rate = 0.1
epochs = 5000
n = len(x_values)

for epoch in range(epochs):
    weight_gradient = 0.0
    bias_gradient = 0.0

    for x, actual in zip(x_values, y_values):
        probability = sigmoid(weight * x + bias)
        error = probability - actual
        weight_gradient += x * error
        bias_gradient += error

    weight -= learning_rate * weight_gradient / n
    bias -= learning_rate * bias_gradient / n

def predict_probability(x):
    return sigmoid(weight * x + bias)

print(f"Learned weight: {weight:.3f}")
print(f"Learned bias: {bias:.3f}")
print(f"Probability of passing after 2 hours: {predict_probability(2):.3f}")
print(f"Probability of passing after 5 hours: {predict_probability(5):.3f}")
print(f"Class at threshold 0.5 for 5 hours: {int(predict_probability(5) >= 0.5)}")`;

function SigmoidDiagram() {
  return <div className="lr-diagram" role="img" aria-label="Input features flow into a linear score, then sigmoid converts the score to a probability, and a threshold gives a class prediction">
    <div><small>INPUT FEATURES</small><b>Study hours (x)</b></div><span>→</span>
    <div><small>LINEAR SCORE</small><b>z = wx + b</b></div><span>→</span>
    <div><small>SIGMOID</small><b>p = 1 / (1 + e⁻ᶻ)</b></div><span>→</span>
    <div><small>DECISION</small><b>Pass / Not pass</b></div>
  </div>;
}

function Mathematics() {
  return <>
    <div className="lesson-block">
      <h3>1 · Start with a linear score</h3>
      <div className="lesson-equation">z = w₁x₁ + w₂x₂ + ... + wₙxₙ + b = w·x + b</div>
      <p>Each feature is multiplied by a learned weight. The bias shifts the score. Unlike linear regression, this score is not yet the final class probability.</p>
    </div>
    <div className="lesson-block">
      <h3>2 · Convert the score to a probability</h3>
      <div className="lesson-equation">σ(z) = 1 / (1 + e⁻ᶻ)</div>
      <ol><li>If z = 0, then e⁰ = 1.</li><li>σ(0) = 1 / (1 + 1) = 0.5.</li><li>If z is positive, sigmoid is above 0.5.</li><li>If z is negative, sigmoid is below 0.5.</li></ol>
      <p>The output is strictly between 0 and 1, so it can be interpreted as a model-estimated probability for the positive class, provided the model is appropriately calibrated.</p>
    </div>
    <div className="lesson-block">
      <h3>3 · Turn probability into a class</h3>
      <div className="lesson-equation">ŷ = 1 if p ≥ threshold; otherwise ŷ = 0</div>
      <p>Example: if p = 0.82 and the threshold is 0.50, predict class 1. If the threshold is raised to 0.90, the same probability predicts class 0. Lowering the threshold often increases recall and may reduce precision; the right threshold depends on the costs of errors.</p>
    </div>
    <div className="lesson-block">
      <h3>4 · Binary cross-entropy / log loss</h3>
      <div className="lesson-equation">L = −[y log(p) + (1 − y) log(1 − p)]</div>
      <p>For one example with actual label y = 1 and predicted probability p = 0.8:</p>
      <ol><li>Substitute: L = −[1 log(0.8) + 0 log(0.2)].</li><li>So L = −log(0.8).</li><li>Using natural logarithms, L ≈ 0.223.</li></ol>
      <p>A confident correct prediction receives a small loss. A confident wrong prediction receives a large loss. For multiple examples, average the individual losses.</p>
    </div>
    <div className="lesson-block">
      <h3>5 · Gradient and parameter update</h3>
      <div className="lesson-equation">∂J/∂wⱼ = (1/n) Σ (pᵢ − yᵢ)xᵢⱼ<br/>∂J/∂b = (1/n) Σ (pᵢ − yᵢ)</div>
      <p>For logistic regression with sigmoid and binary cross-entropy, the derivative simplifies to prediction error (p − y) multiplied by the feature. Gradient descent subtracts learning-rate times each gradient from the corresponding parameter.</p>
    </div>
    <div className="lesson-block">
      <h3>6 · Assumptions and limitations</h3>
      <ul><li>The log-odds are modeled as a linear combination of the input features.</li><li>Training examples should be independent for the usual basic formulation.</li><li>Strongly correlated features can make coefficients unstable or hard to interpret.</li><li>Class imbalance, poor calibration and a badly chosen threshold can make accuracy misleading.</li><li>Feature scaling can help optimization, especially when feature magnitudes differ greatly.</li></ul>
    </div>
  </>;
}

function Practice() {
  const [choice, setChoice] = useState("");
  const [checked, setChecked] = useState(false);
  return <>
    <div className="lesson-block">
      <h3>Knowledge check</h3>
      <p>A binary classifier predicts a positive-class probability of 0.72. With a threshold of 0.60, what class does it predict?</p>
      <div className="lesson-choices">{["0 (negative)", "1 (positive)", "Cannot decide without MSE"].map(value => <button key={value} className={choice === value ? "selected" : ""} onClick={() => { setChoice(value); setChecked(false); }}>{value}</button>)}</div>
      <button className="lesson-check" disabled={!choice} onClick={() => setChecked(true)}>Check answer</button>
      {checked && <p className={choice === "1 (positive)" ? "quiz-correct" : "quiz-incorrect"}>{choice === "1 (positive)" ? "Correct! " : "Not quite. "}0.72 is greater than or equal to 0.60, so the predicted class is 1.</p>}
    </div>
    <div className="lesson-block"><h3>Hands-on exercise</h3><p>Open the Visualize tab. Keep the threshold at 0.50 and change the input feature. Then raise the threshold to 0.80. Notice how the probability stays the same while the predicted class can change.</p></div>
    <div className="lesson-block"><h3>Real-world challenge</h3><p>A bank wants to flag potentially fraudulent transactions. Explain why false negatives and false positives have different costs, and how you would choose a decision threshold using validation data.</p></div>
    <div className="lesson-block"><h3>Interview questions</h3><ol><li>Why is logistic regression used for classification despite its name?</li><li>What does the sigmoid function do?</li><li>Why is binary cross-entropy preferred to mean squared error for standard logistic regression?</li><li>How do precision, recall and the decision threshold relate?</li></ol></div>
  </>;
}

export default function LogisticRegressionLesson({ tab }) {
  return <section className="lesson-panel">
    <div className="lesson-panel-heading"><div><span className="eyebrow">COMPLETE LESSON · SUPERVISED LEARNING</span><h2>Logistic Regression</h2></div><span className="lesson-state seed">DETAILED LESSON</span></div>
    {tab === "Concepts" && <>
      <div className="lesson-block"><h3>01 · Simple definition</h3><p>Logistic Regression is a supervised machine-learning algorithm commonly used for classification. It calculates a weighted score from input features and passes that score through the sigmoid function to estimate the probability of a class. Despite its name, standard logistic regression is a classification method.</p></div>
      <div className="lesson-block"><h3>02 · Why it matters</h3><p>It is a strong, interpretable baseline for binary decisions such as spam/not spam, customer churn/stay, or transaction suspicious/not suspicious. It provides probabilities that can be converted into decisions using a threshold.</p></div>
      <div className="lesson-block"><h3>03 · Labelled process diagram</h3><SigmoidDiagram/><p className="hint">The model learns weights from labelled examples. The threshold is a decision rule selected for the task; it is not necessarily fixed at 0.5.</p></div>
      <div className="lesson-block"><h3>04 · Training workflow</h3><ol><li>Collect feature vectors and binary labels (0 or 1).</li><li>Prepare the data and handle missing values; scale features when useful.</li><li>Calculate a linear score z = w·x + b.</li><li>Apply sigmoid to obtain a positive-class probability.</li><li>Minimize binary cross-entropy using an optimizer such as gradient descent.</li><li>Choose a threshold on validation data and evaluate with a confusion matrix, precision, recall, F1 and ROC-AUC where appropriate.</li></ol></div>
      <div className="lesson-block"><h3>05 · Worked real-world example</h3><p>Suppose a model estimates whether a learner will pass an exam. Its output is p(pass) = 0.78. With a threshold of 0.50, the predicted class is pass (1). If missing a likely failure is more costly, a school might choose a different threshold after evaluating validation results. The output is an estimate, not a guarantee or a causal explanation.</p></div>
    </>}
    {tab === "Mathematics" && <Mathematics />}
    {tab === "Python Code" && <>
      <div className="lesson-block"><h3>Binary logistic regression from scratch</h3><p>This one-feature example uses only Python built-ins. It learns a weight and bias with batch gradient descent on binary cross-entropy's simplified gradients.</p><pre>{pythonCode}</pre><p><b>Expected output:</b> the learned weight should be positive; the predicted probability for 5 hours should be higher than for 2 hours, and the 5-hour class should be 1. Exact parameter values are deterministic for this code, but are not needed to understand the relationship.</p></div>
      <div className="lesson-block"><h3>Understand the code</h3><ol><li>The feature list stores study hours; labels are 0 or 1.</li><li>Sigmoid converts the linear score into a probability.</li><li>The difference between predicted probability and actual label gives the per-example error term.</li><li>The code averages gradients across all training examples and updates weight and bias.</li><li>The final function returns a probability; the threshold converts it into a class.</li></ol></div>
    </>}
    {tab === "Practice" && <Practice />}
  </section>;
}
