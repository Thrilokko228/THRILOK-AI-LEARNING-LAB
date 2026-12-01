import React, { useState } from "react";

const pythonCode = \`# Linear Regression from scratch (one feature)
# Dataset: study hours (x) and test score (y)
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
print(f"Prediction for 6 study hours: {weight * 6 + bias:.3f}")\`;

function ConceptDiagram() {
  return <div className="lr-diagram" role="img" aria-label="Input feature goes into a linear model, which produces a continuous prediction that is compared with the actual value to calculate error">
    <div><small>INPUT FEATURE</small><b>Study hours (x)</b></div><span>→</span>
    <div><small>LINEAR MODEL</small><b>ŷ = wx + b</b></div><span>→</span>
    <div><small>PREDICTION</small><b>Predicted score (ŷ)</b></div><span>→</span>
    <div><small>COMPARE</small><b>Actual − predicted</b></div>
  </div>;
}

function Mathematics() {
  return <>
    <div className="lesson-block">
      <h3>1 · The prediction equation</h3>
      <div className="lesson-equation">ŷ = wx + b</div>
      <p><b>ŷ</b> is the predicted output, <b>x</b> is the input, <b>w</b> is the slope (weight), and <b>b</b> is the intercept (bias). The line's slope controls its tilt; the intercept controls where it crosses the vertical axis.</p>
    </div>
    <div className="lesson-block">
      <h3>2 · Calculate one prediction and its error</h3>
      <p>Suppose w = 2, b = 1, and x = 3.</p>
      <ol><li>Multiply: 2 × 3 = 6.</li><li>Add the intercept: 6 + 1 = 7.</li><li>Prediction: ŷ = 7.</li><li>If the actual value is 8, error = prediction − actual = 7 − 8 = −1.</li><li>Squared error = (−1)² = 1.</li></ol>
    </div>
    <div className="lesson-block">
      <h3>3 · Mean Squared Error (MSE)</h3>
      <div className="lesson-equation">MSE = (1/n) Σ (ŷᵢ − yᵢ)²</div>
      <p>For three actual values [2, 3, 5] and predictions [1, 2, 3]:</p>
      <ol><li>Errors: 1 − 2 = −1; 2 − 3 = −1; 3 − 5 = −2.</li><li>Squared errors: 1, 1, 4.</li><li>Add them: 1 + 1 + 4 = 6.</li><li>Divide by 3 examples: MSE = 6 ÷ 3 = <b>2</b>.</li></ol>
      <p>Lower MSE means smaller average squared error on the evaluated dataset. Squaring makes large errors count more and removes negative signs.</p>
    </div>
    <div className="lesson-block">
      <h3>4 · Gradient descent update</h3>
      <div className="lesson-equation">w ← w − α(2/n)Σxᵢ(ŷᵢ − yᵢ)<br/>b ← b − α(2/n)Σ(ŷᵢ − yᵢ)</div>
      <p>For the small dataset x = [1, 2, 3], y = [2, 3, 5], start with w = 1 and b = 0.</p>
      <ol><li>Predictions are [1, 2, 3].</li><li>Prediction errors are [−1, −1, −2].</li><li>Slope gradient = (2/3)[1(−1) + 2(−1) + 3(−2)] = (2/3)(−9) = −6.</li><li>Intercept gradient = (2/3)[−1 − 1 − 2] = −8/3 ≈ −2.667.</li><li>With learning rate α = 0.1: new w = 1 − 0.1(−6) = 1.6.</li><li>New b = 0 − 0.1(−2.667) ≈ 0.267.</li></ol>
      <p>One update moves the parameters. Repeating updates can reduce training loss; a learning rate that is too large can make training unstable.</p>
    </div>
    <div className="lesson-block">
      <h3>5 · Assumptions and limitations</h3>
      <ul><li>The relationship is reasonably represented by a linear function of the chosen features.</li><li>Ordinary least squares inference commonly assumes independent errors with constant variance; normal errors are relevant for some statistical tests and intervals.</li><li>Outliers can strongly affect a least-squares fit.</li><li>A good training fit does not guarantee good performance on unseen data. Use a held-out test set.</li></ul>
    </div>
  </>;
}

function Practice() {
  const [choice, setChoice] = useState("");
  const [checked, setChecked] = useState(false);
  return <>
    <div className="lesson-block">
      <h3>Knowledge check</h3>
      <p>A model is ŷ = 3x + 2. What does it predict when x = 4?</p>
      <div className="lesson-choices">{["10", "12", "14"].map(value => <button key={value} className={choice === value ? "selected" : ""} onClick={() => { setChoice(value); setChecked(false); }}>{value}</button>)}</div>
      <button className="lesson-check" disabled={!choice} onClick={() => setChecked(true)}>Check answer</button>
      {checked && <p className={choice === "14" ? "quiz-correct" : "quiz-incorrect"}>{choice === "14" ? "Correct! " : "Not quite. "}3 × 4 = 12, then 12 + 2 = 14.</p>}
    </div>
    <div className="lesson-block"><h3>Hands-on exercise</h3><p>Use the interactive Visualize tab. First reset the model, then take 10 gradient steps. Record the MSE after steps 0, 1, 5 and 10. Does the loss decrease every time? Try a larger learning rate and explain what changes.</p></div>
    <div className="lesson-block"><h3>Real-world challenge</h3><p>A small shop wants to estimate daily sales from advertising spend. Identify the input feature, target, training examples, prediction and one factor that could make this model unreliable.</p></div>
    <div className="lesson-block"><h3>Interview questions</h3><ol><li>What do slope and intercept represent?</li><li>Why is MSE differentiable and useful for gradient descent?</li><li>What is the difference between underfitting and overfitting?</li><li>Why should you evaluate on data not used for training?</li></ol></div>
  </>;
}

export default function LinearRegressionLesson({ tab }) {
  return <section className="lesson-panel">
    <div className="lesson-panel-heading"><div><span className="eyebrow">COMPLETE LESSON · SUPERVISED LEARNING</span><h2>Linear Regression</h2></div><span className="lesson-state seed">DETAILED LESSON</span></div>
    {tab === "Concepts" && <>
      <div className="lesson-block"><h3>01 · Simple definition</h3><p>Linear Regression is a supervised machine-learning algorithm that learns a line (or, with multiple features, a linear equation) to predict a continuous numerical value. Examples include predicting house prices, sales, travel time or exam scores.</p></div>
      <div className="lesson-block"><h3>02 · Why it matters</h3><p>It is a simple, interpretable baseline. It helps you understand how a model learns from examples, how prediction errors are measured, and how parameters are optimized.</p></div>
      <div className="lesson-block"><h3>03 · Labelled process diagram</h3><ConceptDiagram/><p className="hint">Training compares predictions with known target values. After training, new input features can be passed to the fitted model to produce estimates.</p></div>
      <div className="lesson-block"><h3>04 · Training workflow</h3><ol><li>Collect input features and known numerical targets.</li><li>Choose initial slope and intercept values.</li><li>Calculate predictions using ŷ = wx + b.</li><li>Measure prediction errors with a loss such as MSE.</li><li>Update parameters using an optimizer such as gradient descent or solve the least-squares problem.</li><li>Evaluate on unseen examples and inspect residuals.</li></ol></div>
      <div className="lesson-block"><h3>05 · Worked real-world example</h3><p>Imagine predicting an exam score from study hours. The input x is hours studied; the target y is the observed score. If a trained model is ŷ = 8x + 35, a learner who studies 4 hours receives an estimated score of 8 × 4 + 35 = 67. This is an estimate, not a guarantee: sleep, prior knowledge and exam difficulty are not represented by this one-feature model.</p></div>
    </>}
    {tab === "Mathematics" && <Mathematics />}
    {tab === "Python Code" && <>
      <div className="lesson-block"><h3>From-scratch Python implementation</h3><p>This example uses only Python's built-in features. It learns slope and intercept by batch gradient descent, then reports training MSE and a prediction for a new input.</p><pre>{pythonCode}</pre><p><b>Expected output:</b> values should be close to slope 0.900, intercept 1.300, training MSE 0.380, and prediction 6.700. Small last-digit differences can occur due to rounding.</p></div>
      <div className="lesson-block"><h3>Understand the code</h3><ol><li>The two lists hold paired training inputs and targets.</li><li>The nested loops calculate prediction errors and accumulate gradients.</li><li>Dividing by n averages the gradients across the dataset.</li><li>The weight and bias are updated in the negative-gradient direction.</li><li>The final loop calculates predictions; MSE measures average squared training error.</li></ol></div>
    </>}
    {tab === "Practice" && <Practice />}
  </section>;
}
