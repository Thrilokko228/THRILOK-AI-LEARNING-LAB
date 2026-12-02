import { workedExamples } from "./workedExamples.js";
// Reusable lesson content model for every item in the 53-topic curriculum.
// "planned" means the lesson outline exists but its full worked content is not yet authored.
const detailed = {
  "Linear Regression": {
    definition: "Linear regression learns a straight-line relationship between input features and a continuous target. For one feature, the prediction is y-hat = wx + b.",
    why: "Use it as a clear baseline for predicting quantities such as prices, demand, temperature or delivery time, and for understanding model fitting.",
    steps: ["Collect paired examples (x, y).", "Choose an initial slope (w) and intercept (b).", "Predict each target with wx + b.", "Measure errors with mean squared error.", "Adjust parameters to reduce the error.", "Evaluate on data the model did not train on."],
    formula: "ŷ = wx + b     MSE = (1/n) Σ(ŷᵢ − yᵢ)²",
    symbols: "ŷ = predicted value; x = input; w = slope/weight; b = intercept/bias; n = number of examples.",
    example: "If a simple fitted model is ŷ = 2x + 1, then an input x = 4 gives ŷ = 2(4) + 1 = 9. This is a prediction, not a guarantee.",
    quiz: { q: "What does the slope w control in a one-feature linear model?", options: ["The rate at which the prediction changes with x", "The number of training rows", "The model's file size"], answer: 0, explain: "The slope is the change in predicted y for a one-unit increase in x." },
    interview: "What is the difference between a model parameter and a hyperparameter?"
  },
  "Logistic Regression": {
    definition: "Logistic regression is a supervised classification algorithm. It calculates a score from the input features and converts it into a probability using a logistic (sigmoid) function for binary classification.",
    why: "It is a useful, interpretable baseline for problems such as spam detection, churn prediction and disease-risk classification.",
    steps: ["Prepare numeric features and class labels.", "Compute z = w·x + b.", "Convert z to a probability with the sigmoid.", "Choose a decision threshold for a class prediction.", "Learn weights by minimizing log loss.", "Evaluate with precision, recall, F1 and a confusion matrix."],
    formula: "p(y=1|x) = σ(z) = 1 / (1 + e⁻ᶻ),   z = w·x + b",
    symbols: "p = predicted probability; σ = sigmoid; z = linear score; w = weights; x = features; b = bias.",
    example: "If the model outputs p = 0.82 and the decision threshold is 0.50, it predicts the positive class. The probability is not automatically a measure of certainty.",
    quiz: { q: "What does the sigmoid function produce?", options: ["A value between 0 and 1", "Any integer", "A cluster centroid"], answer: 0, explain: "The sigmoid maps a real-valued score to the interval (0, 1)." },
    interview: "Why is log loss commonly used to train logistic regression?"
  },
  "K-Means Clustering": {
    definition: "K-Means is an unsupervised algorithm that divides observations into K clusters by assigning each point to its nearest centroid and updating each centroid to the mean of its assigned points.",
    why: "It is used for exploratory grouping, customer segmentation, image compression and summarizing large datasets.",
    steps: ["Choose K, the number of clusters.", "Initialize K centroids.", "Assign each point to its nearest centroid.", "Recalculate each centroid as the mean of its cluster.", "Repeat assignment and update until convergence or an iteration limit."],
    formula: "J = Σᵢ Σₖ rᵢₖ ||xᵢ − μₖ||²",
    symbols: "xᵢ = data point; μₖ = centroid k; rᵢₖ = 1 when point i belongs to cluster k, otherwise 0; J = within-cluster sum of squares.",
    example: "If K = 2, nearby points around (1, 2) may form one group while points around (8, 8) form another. The algorithm discovers groups from distances, not class labels.",
    quiz: { q: "What does K specify before K-Means starts?", options: ["The number of clusters", "The number of features", "The learning rate"], answer: 0, explain: "K is the requested number of clusters." },
    interview: "Why should features often be scaled before distance-based clustering?"
  },
  "Gradient Descent": {
    definition: "Gradient descent is an optimization method that repeatedly changes parameters in the direction that most quickly decreases a differentiable loss locally.",
    why: "It is a foundational way to train many machine-learning and deep-learning models by minimizing an objective function.",
    steps: ["Define a loss function.", "Calculate its gradient with respect to each parameter.", "Multiply the gradient by the learning rate.", "Subtract that update from the current parameters.", "Repeat and monitor the loss."],
    formula: "θₜ₊₁ = θₜ − α ∇J(θₜ)",
    symbols: "θ = model parameters; α = learning rate; J = objective/loss; ∇J = gradient.",
    example: "If a parameter is 5, its gradient is 2 and the learning rate is 0.1, the next parameter is 5 − (0.1 × 2) = 4.8.",
    quiz: { q: "What can happen when the learning rate is much too large?", options: ["Updates may overshoot or diverge", "The model always becomes perfect", "The gradient becomes a label"], answer: 0, explain: "Large updates can jump across a minimum and make loss unstable." },
    interview: "Compare batch, stochastic and mini-batch gradient descent."
  },
  "Artificial Neural Networks": {
    definition: "An artificial neural network is a collection of connected computational units (neurons) arranged in layers. Each unit combines inputs with weights and a bias, then applies an activation function.",
    why: "Neural networks can learn complex nonlinear relationships for tasks such as classification, forecasting, speech and image recognition.",
    steps: ["Pass input features into the first layer.", "Compute weighted sums plus biases.", "Apply activation functions.", "Pass activations through later layers (forward pass).", "Calculate prediction error with a loss.", "Use backpropagation and an optimizer to update weights."],
    formula: "a = φ(Wx + b)",
    symbols: "x = input vector; W = weight matrix; b = bias vector; φ = activation function; a = output activations.",
    example: "A neuron with input x = 0.5, weight w = 2 and bias b = 0.1 has z = 2(0.5) + 0.1 = 1.1 before its activation function.",
    quiz: { q: "Why do hidden layers use nonlinear activation functions?", options: ["To let the network learn nonlinear patterns", "To remove all weights", "To sort the dataset"], answer: 0, explain: "Without nonlinear activations, stacked linear layers collapse into one linear transformation." },
    interview: "Explain the roles of weights, biases, activation functions and backpropagation."
  },
  "Self-Attention": {
    definition: "Self-attention lets each token build a context-aware representation by comparing its query with keys from tokens in the same sequence, then combining their value vectors.",
    why: "It helps transformer models use relationships between tokens, including tokens that are far apart in a sequence.",
    steps: ["Convert token representations into queries, keys and values.", "Compute query-key similarity scores.", "Scale scores and apply a softmax.", "Use the resulting weights to combine value vectors.", "Repeat across heads in multi-head attention when used."],
    formula: "Attention(Q,K,V) = softmax(QKᵀ / √dₖ)V",
    symbols: "Q = queries; K = keys; V = values; dₖ = key-vector dimension; softmax = normalized attention weights.",
    example: "When processing 'The animal did not cross the road because it was tired', attention can help the representation of 'it' use information from 'animal'. Actual weights are learned from model parameters and context.",
    quiz: { q: "Which vectors are combined using attention weights?", options: ["Value vectors", "Only position numbers", "Training labels"], answer: 0, explain: "Softmax scores weight the value vectors to form the attention output." },
    interview: "Why are attention scores divided by the square root of the key dimension?"
  }
};

const topicNotes = {
"Polynomial Regression":"Extends linear regression with powers of input features so a curved relationship can be represented while remaining linear in its coefficients.",
"Ridge Regression":"Linear regression with an L2 penalty that discourages large coefficients and can reduce variance.",
"Lasso Regression":"Linear regression with an L1 penalty; it can shrink some coefficients exactly to zero.",
"Decision Trees":"A tree of feature-based questions that recursively splits data to make predictions.",
"Random Forest":"An ensemble of decision trees trained with data and feature randomness, then combined for prediction.",
"Gradient Boosting":"Builds an additive model sequentially, with each new weak learner improving the current ensemble.",
"XGBoost":"An optimized gradient-boosted tree system with regularization and efficient training techniques.",
"Support Vector Machines":"Finds a decision boundary with a maximum margin; kernels can represent nonlinear boundaries.",
"K-Nearest Neighbors":"Predicts from the labels or values of the closest training examples under a chosen distance measure.",
"Naive Bayes":"A probabilistic classifier that applies Bayes' theorem with conditional feature-independence assumptions.",
"Hierarchical Clustering":"Builds a nested hierarchy of clusters, often visualized as a dendrogram.",
"DBSCAN":"Groups dense regions and marks sparse points as noise using neighborhood radius and minimum-point settings.",
"PCA":"Projects data onto orthogonal directions that capture the greatest variance.",
"t-SNE":"Creates a low-dimensional visualization that aims to preserve local neighborhood relationships.",
"Isolation Forest":"Detects anomalies by isolating observations with randomized feature splits.",
"Perceptrons":"A basic linear-threshold neuron that updates weights when it misclassifies an example.",
"Backpropagation":"Computes gradients through a network by applying the chain rule from output layers toward earlier layers.",
"Activation Functions":"Nonlinear functions such as ReLU, sigmoid and tanh applied to neuron outputs.",
"Convolutional Neural Networks":"Use learned filters and local receptive fields to detect spatial patterns, especially in images.",
"Recurrent Neural Networks":"Process sequences while carrying a hidden state from one time step to the next.",
"LSTM Networks":"Use gated memory cells to help recurrent networks preserve information over longer sequences.",
"GRU Networks":"Use update and reset gates to control information flow in a recurrent unit.",
"Autoencoders":"Learn to compress inputs into a latent representation and reconstruct them.",
"Variational Autoencoders":"Learn a probabilistic latent space and generate samples by decoding latent variables.",
"Generative Adversarial Networks":"Train a generator and discriminator in competition so the generator learns to create realistic samples.",
"Diffusion Models":"Learn to reverse a gradual noising process to generate samples from noise.",
"Text Preprocessing":"Transforms raw text into a consistent representation through steps such as normalization, tokenization and filtering.",
"Word Embeddings":"Represent words or tokens as dense numeric vectors that encode useful patterns of meaning and usage.",
"Word2Vec":"Learns word vectors by predicting nearby context words or a target word from its context.",
"GloVe":"Learns word vectors from global word co-occurrence statistics.",
"FastText":"Represents words using character n-gram components, helping with rare and unseen word forms.",
"Attention Mechanism":"Computes weighted combinations of information so a model can focus on relevant parts of an input.",
"Transformer Architecture":"Uses attention and feed-forward blocks, with positional information, to process sequences in parallel.",
"BERT":"A bidirectional transformer encoder pretrained with masked-language objectives and adapted to language tasks.",
"GPT":"A decoder-only transformer family trained to predict the next token autoregressively.",
"Large Language Models":"Large neural language models trained on broad text data to predict and generate token sequences.",
"Prompt Engineering":"Designs instructions, context and examples to guide a language model toward a desired output.",
"Retrieval-Augmented Generation":"Retrieves relevant external information and supplies it to a language model when generating an answer.",
"Vector Databases":"Store and search vector representations, often using nearest-neighbor similarity for retrieval.",
"Fine-Tuning":"Continues model training on task- or domain-specific examples to adapt model behavior.",
"Markov Decision Processes":"Model sequential decisions using states, actions, transition probabilities and rewards.",
"Q-Learning":"Learns action values from reward and next-state estimates without requiring a model of the environment.",
"Deep Q-Networks":"Use a neural network to approximate Q-values in reinforcement learning.",
"Policy Gradients":"Optimize a parameterized policy directly using gradients of expected reward.",
"AI Agents":"Systems that observe context, choose actions and use tools or feedback to pursue a goal.",
"Model Evaluation":"Measures model performance with suitable metrics, test data and error analysis.",
"Responsible AI":"Designs, evaluates and deploys AI with attention to safety, fairness, privacy, transparency and accountability."
};

export function getLesson(topicName, category = "Learning path") {
  const base = detailed[topicName];
  const worked = workedExamples[topicName];
  const definition = base?.definition || topicNotes[topicName] || `${topicName} is a core concept in ${category}. This lesson introduces its purpose, workflow, assumptions and practical use.`;
  return {
    title: topicName,
    category,
    status: base ? "content-seed" : worked ? "worked-example" : "outline",
    definition,
    why: base?.why || (topicNotes[topicName] ? `This method is useful when a task matches its strengths: ${topicNotes[topicName].toLowerCase()} Understand its assumptions and validate it on data representative of the real task.` : `Understanding ${topicName} helps you recognize when this technique is useful, what assumptions it makes and how to evaluate its results.`),
    steps: base?.steps || ["Understand the problem and the data involved.", "Learn the key components and terminology.", "Follow the algorithm or system workflow.", "Inspect the mathematical objective and important parameters.", "Implement a small example in Python.", "Evaluate results, limitations and practical trade-offs."],
    formula: base?.formula || worked?.formula || "Start by defining the objective and the quantities the method operates on.",
    symbols: base?.symbols || worked?.symbols || "Identify every input, parameter, output and unit before calculating.",
    example: base?.example || worked?.example || `Use a small hand-worked dataset to trace the inputs, intermediate calculations and output of ${topicName}.`,
    quiz: base?.quiz || { q: `Which is the best first step when learning ${topicName}?`, options: ["Understand its problem, inputs and outputs", "Memorize code without understanding", "Ignore assumptions and evaluation"], answer: 0, explain: "Start by understanding the problem, inputs, outputs and assumptions." },
    interview: base?.interview || `Explain the core idea of ${topicName}, its assumptions, strengths, limitations and a practical use case.`,
    visualSteps: base?.steps || (worked ? ["Problem and input", "Apply the topic-specific equation", "Calculate intermediate values", "Interpret and validate the result"] : ["Input / data", "Core process", "Output / prediction"])
  };
}

export const lessonCoverage = {
  totalTopics: 53,
  structuredTopics: 53,
  dedicatedLessons: 53,
  detailedContentSeeds: Object.keys(detailed).length + Object.keys(workedExamples).length,
  note: "All 53 curriculum topics have topic-specific workspaces, with authored explanations or numerical worked examples. Code-output verification, deeper derivations and accessibility remain ongoing quality work."
};
