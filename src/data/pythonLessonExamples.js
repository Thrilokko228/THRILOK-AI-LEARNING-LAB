// Small, executable, dependency-free Python demonstrations for every curriculum topic.
// Each example isolates one central calculation; it is not a production training pipeline.
export const pythonLessonExamples = {
"Linear Regression": { code:`x, y, w, b = 4, 9, 2, 1
prediction = w * x + b
error = prediction - y
print("prediction:", prediction)
print("squared error:", error ** 2)`, output:"prediction: 9\nsquared error: 0", note:"Evaluates a one-feature linear model and its squared error." },
"Logistic Regression": { code:`import math
z = 1.2
probability = 1 / (1 + math.exp(-z))
prediction = int(probability >= 0.5)
print("probability:", round(probability, 3))
print("class:", prediction)`, output:"probability: 0.769\nclass: 1", note:"Applies the sigmoid to a linear score and thresholds the probability." },
"Polynomial Regression": { code:`x = 2
b0, b1, b2 = 1, 2, 0.5
prediction = b0 + b1*x + b2*x**2
print("prediction:", prediction)`, output:"prediction: 7.0", note:"Evaluates a quadratic feature model." },
"Ridge Regression": { code:`mse, penalty_strength, weights = 4, 0.5, [1, 2]
penalty = penalty_strength * sum(w*w for w in weights)
print("L2 penalty:", penalty)
print("objective:", mse + penalty)`, output:"L2 penalty: 2.5\nobjective: 6.5", note:"Adds an L2 coefficient penalty to mean squared error." },
"Lasso Regression": { code:`mse, penalty_strength, weights = 3, 0.2, [1, -2, 2]
penalty = penalty_strength * sum(abs(w) for w in weights)
print("L1 penalty:", penalty)
print("objective:", mse + penalty)`, output:"L1 penalty: 1.0\nobjective: 4.0", note:"Adds an L1 coefficient penalty to mean squared error." },
"Decision Trees": { code:`positive, negative = 6, 4
n = positive + negative
p, q = positive/n, negative/n
gini = 1 - p*p - q*q
print("gini:", round(gini, 2))`, output:"gini: 0.48", note:"Computes Gini impurity for a binary classification node." },
"Random Forest": { code:`from collections import Counter
tree_votes = ["cat", "cat", "dog", "cat", "dog"]
label, count = Counter(tree_votes).most_common(1)[0]
print("prediction:", label)
print("votes:", count, "of", len(tree_votes))`, output:"prediction: cat\nvotes: 3 of 5", note:"Combines individual decision-tree votes by majority voting." },
"Gradient Boosting": { code:`current_score = 10.0
weak_learner_output = 2.0
learning_rate = 0.1
updated_score = current_score + learning_rate * weak_learner_output
print("updated ensemble score:", round(updated_score, 2))`, output:"updated ensemble score: 10.2", note:"Adds a learning-rate-scaled weak learner contribution." },
"XGBoost": { code:`training_loss = 8.0
tree_complexity_penalties = [1.0, 2.0]
objective = training_loss + sum(tree_complexity_penalties)
print("regularized objective:", objective)`, output:"regularized objective: 11.0", note:"Illustrates data loss plus tree-complexity regularization." },
"Support Vector Machines": { code:`w = (1.0, 0.0)
x = (5.0, 2.0)
b = -3.0
score = sum(a*c for a, c in zip(w, x)) + b
print("decision score:", score)
print("predicted side:", 1 if score >= 0 else -1)`, output:"decision score: 2.0\npredicted side: 1", note:"Evaluates which side of a linear decision boundary a point lies on." },
"K-Nearest Neighbors": { code:`import math
query = (1, 2)
points = [((4, 6), "A"), ((2, 2), "B")]
ranked = sorted((math.dist(query, point), label) for point, label in points)
print("nearest distance:", ranked[0][0])
print("predicted label (k=1):", ranked[0][1])`, output:"nearest distance: 1.0\npredicted label (k=1): B", note:"Finds the nearest labelled example using Euclidean distance." },
"Naive Bayes": { code:`prior = 0.6
likelihoods = [0.5, 0.2]
unnormalized_posterior = prior
for likelihood in likelihoods:
    unnormalized_posterior *= likelihood
print("unnormalized posterior:", round(unnormalized_posterior, 3))`, output:"unnormalized posterior: 0.06", note:"Multiplies a class prior by feature likelihoods under the naive conditional-independence assumption." },
"K-Means Clustering": { code:`points = [1.0, 2.0, 3.0]
centroid = sum(points) / len(points)
print("updated centroid:", centroid)`, output:"updated centroid: 2.0", note:"Performs one centroid update by taking the mean of assigned one-dimensional points." },
"Hierarchical Clustering": { code:`cluster_a = [1.0, 2.0]
cluster_b = [5.0]
single_link_distance = min(abs(a-b) for a in cluster_a for b in cluster_b)
print("single-link distance:", single_link_distance)`, output:"single-link distance: 3.0", note:"Computes the minimum pairwise distance between two clusters." },
"DBSCAN": { code:`epsilon = 1.5
min_points = 3
distances_from_point = [0.0, 0.7, 1.2, 2.0]
neighbors = [d for d in distances_from_point if d <= epsilon]
print("neighbors including point:", len(neighbors))
print("is core point:", len(neighbors) >= min_points)`, output:"neighbors including point: 3\nis core point: True", note:"Checks whether a point has at least MinPts observations inside its epsilon-neighborhood." },
"PCA": { code:`centered_point = (3.0, 4.0)
first_component = (0.6, 0.8)
projection = sum(x*w for x, w in zip(centered_point, first_component))
print("first principal-component score:", projection)`, output:"first principal-component score: 5.0", note:"Projects a centered point onto one principal direction." },
"t-SNE": { code:`import math
p, q = 0.2, 0.1
kl_contribution = p * math.log(p/q)
print("pair KL contribution:", round(kl_contribution, 3), "nats")`, output:"pair KL contribution: 0.139 nats", note:"Computes one pair's contribution to the KL-divergence objective." },
"Isolation Forest": { code:`normalized_path_length = 0.25
score = 2 ** (-normalized_path_length)
print("anomaly score:", round(score, 3))`, output:"anomaly score: 0.841", note:"Shows how a shorter normalized isolation path yields a higher anomaly score." },
"Artificial Neural Networks": { code:`inputs = [0.5, 1.0]
weights = [2.0, -0.5]
bias = 0.1
z = sum(x*w for x, w in zip(inputs, weights)) + bias
print("weighted input:", round(z, 2))`, output:"weighted input: 0.6", note:"Calculates one neuron's weighted sum before its activation function." },
"Perceptrons": { code:`inputs = [2, 1]
weights = [1, -1]
bias = 0
score = sum(x*w for x, w in zip(inputs, weights)) + bias
prediction = int(score >= 0)
print("score:", score)
print("prediction:", prediction)`, output:"score: 1\nprediction: 1", note:"Applies a threshold to a neuron's weighted input." },
"Backpropagation": { code:`dL_da, da_dz, dz_dw = 4.0, 0.5, 2.0
gradient = dL_da * da_dz * dz_dw
print("weight gradient:", gradient)`, output:"weight gradient: 4.0", note:"Applies the chain rule to multiply local derivatives along a computational path." },
"Gradient Descent": { code:`parameter = 5.0
gradient = 2.0
learning_rate = 0.1
parameter -= learning_rate * gradient
print("updated parameter:", parameter)`, output:"updated parameter: 4.8", note:"Updates a parameter in the negative-gradient direction." },
"Activation Functions": { code:`import math
def sigmoid(x):
    return 1 / (1 + math.exp(-x))
print("ReLU(-2):", max(0, -2))
print("ReLU(3):", max(0, 3))
print("sigmoid(0):", sigmoid(0))`, output:"ReLU(-2): 0\nReLU(3): 3\nsigmoid(0): 0.5", note:"Evaluates ReLU and sigmoid at simple inputs." },
"Convolutional Neural Networks": { code:`image_patch = [[1, 2], [3, 4]]
kernel = [[1, 1], [1, 1]]
value = sum(image_patch[i][j] * kernel[i][j]
            for i in range(2) for j in range(2))
print("single filter output:", value)`, output:"single filter output: 10", note:"Applies a 2×2 filter to one image patch (without padding or stride complications)." },
"Recurrent Neural Networks": { code:`import math
previous_state = 0.2
input_value = 0.5
weighted_input = 1.0 * input_value + 0.5 * previous_state
new_state = math.tanh(weighted_input)
print("new hidden state:", round(new_state, 3))`, output:"new hidden state: 0.604", note:"Computes one simplified tanh recurrent state update." },
"LSTM Networks": { code:`forget_gate, old_cell = 0.8, 2.0
input_gate, candidate = 0.5, 1.0
new_cell = forget_gate*old_cell + input_gate*candidate
print("new cell state:", round(new_cell, 2))`, output:"new cell state: 2.1", note:"Combines retained memory and gated candidate information." },
"GRU Networks": { code:`update_gate = 0.25
previous_state, candidate_state = 4.0, 8.0
new_state = (1-update_gate)*previous_state + update_gate*candidate_state
print("new hidden state:", new_state)`, output:"new hidden state: 5.0", note:"Interpolates between the previous state and candidate state using the update gate." },
"Autoencoders": { code:`original = [1.0, 0.0]
reconstruction = [0.8, 0.1]
mse = sum((x-y)**2 for x, y in zip(original, reconstruction)) / len(original)
print("reconstruction MSE:", round(mse, 3))`, output:"reconstruction MSE: 0.025", note:"Computes mean squared reconstruction error for a two-value input." },
"Variational Autoencoders": { code:`reconstruction_loss = 2.0
kl_divergence = 0.3
total_loss = reconstruction_loss + kl_divergence
print("VAE loss:", round(total_loss, 2))`, output:"VAE loss: 2.3", note:"Combines reconstruction loss and KL regularization for a simple VAE objective illustration." },
"Generative Adversarial Networks": { code:`real_probability = 0.9
fake_probability = 0.2
print("discriminator(real):", real_probability)
print("discriminator(fake):", fake_probability)
print("real ranked higher:", real_probability > fake_probability)`, output:"discriminator(real): 0.9\ndiscriminator(fake): 0.2\nreal ranked higher: True", note:"Illustrates discriminator outputs; it does not train a generator or discriminator." },
"Diffusion Models": { code:`import math
clean_value, noise, alpha_bar = 4.0, 0.0, 0.75
noisy_value = math.sqrt(alpha_bar)*clean_value + math.sqrt(1-alpha_bar)*noise
print("noisy sample:", round(noisy_value, 3))`, output:"noisy sample: 3.464", note:"Evaluates one forward diffusion noising equation for a scalar sample." },
"Text Preprocessing": { code:`import re
text = "  AI   is FUN! "
normalized = text.lower().strip()
tokens = re.findall(r"[a-z]+", normalized)
print("tokens:", tokens)`, output:"tokens: ['ai', 'is', 'fun']", note:"Lowercases, trims and tokenizes a short text string." },
"Word Embeddings": { code:`import math
u, v = (1, 0), (0.8, 0.6)
dot = sum(a*b for a, b in zip(u, v))
cosine = dot / (math.sqrt(sum(a*a for a in u))*math.sqrt(sum(b*b for b in v)))
print("cosine similarity:", round(cosine, 2))`, output:"cosine similarity: 0.8", note:"Calculates cosine similarity between two illustrative embedding vectors." },
"Word2Vec": { code:`import math
logits = [2.0, 1.0, 0.0]
exp_values = [math.exp(x) for x in logits]
total = sum(exp_values)
probabilities = [round(x/total, 3) for x in exp_values]
print("context probabilities:", probabilities)`, output:"context probabilities: [0.665, 0.245, 0.09]", note:"Applies softmax to example context-prediction scores; these are illustrative logits, not trained Word2Vec weights." },
"GloVe": { code:`import math
cooccurrence_count = 10
target = math.log(cooccurrence_count)
print("log co-occurrence target:", round(target, 3))`, output:"log co-occurrence target: 2.303", note:"Transforms a word-pair co-occurrence count using the logarithm used by GloVe's objective." },
"FastText": { code:`ngram_vectors = [(1, 0), (0, 1), (1, 1)]
word_vector = tuple(sum(v[i] for v in ngram_vectors) for i in range(2))
print("composed word vector:", word_vector)`, output:"composed word vector: (2, 2)", note:"Composes a word representation by summing its illustrative character n-gram vectors." },
"Attention Mechanism": { code:`scores = [0.0, 0.0]
values = [2.0, 6.0]
weights = [0.5, 0.5]
output = sum(w*v for w, v in zip(weights, values))
print("attention weights:", weights)
print("attention output:", output)`, output:"attention weights: [0.5, 0.5]\nattention output: 4.0", note:"Combines value vectors using normalized attention weights." },
"Self-Attention": { code:`import math
query, keys = 1.0, [1.0, 2.0]
scale = math.sqrt(1)
scores = [query*k/scale for k in keys]
exp_scores = [math.exp(s) for s in scores]
total = sum(exp_scores)
weights = [round(v/total, 3) for v in exp_scores]
print("self-attention weights:", weights)`, output:"self-attention weights: [0.269, 0.731]", note:"Computes scaled query-key scores and softmax weights for one query over two tokens." },
"Transformer Architecture": { code:`token_state = 2.0
attention_output = 3.0
residual_sum = token_state + attention_output
print("residual sum before normalization:", residual_sum)`, output:"residual sum before normalization: 5.0", note:"Illustrates the residual connection around an attention sublayer; layer normalization is omitted." },
"BERT": { code:`sentence = ["the", "[MASK]", "is", "blue"]
candidates = {"sky": 0.8, "grass": 0.15, "car": 0.05}
best = max(candidates, key=candidates.get)
print("masked sentence:", " ".join(sentence))
print("top candidate:", best)`, output:"masked sentence: the [MASK] is blue\ntop candidate: sky", note:"Illustrates masked-token prediction with mock candidate scores; it does not run pretrained BERT." },
"GPT": { code:`next_token_probabilities = {"sun": 0.7, "moon": 0.2, "rain": 0.1}
next_token = max(next_token_probabilities, key=next_token_probabilities.get)
print("greedy next token:", next_token)`, output:"greedy next token: sun", note:"Demonstrates greedy next-token selection from illustrative probabilities, not a live GPT model." },
"Large Language Models": { code:`import math
correct_token_probability = 0.25
negative_log_likelihood = -math.log(correct_token_probability)
print("next-token loss:", round(negative_log_likelihood, 3), "nats")`, output:"next-token loss: 1.386 nats", note:"Calculates next-token negative log-likelihood for one target token." },
"Prompt Engineering": { code:`instruction = "Summarize the report"
context = "The report describes rising energy demand."
constraint = "Use only the supplied facts."
format_rule = "Return exactly three bullet points."
prompt = "\\n".join([instruction, context, constraint, format_rule])
print(prompt)`, output:"Summarize the report\nThe report describes rising energy demand.\nUse only the supplied facts.\nReturn exactly three bullet points.", note:"Builds a prompt from task, context, constraints and output format." },
"Retrieval-Augmented Generation": { code:`chunks = [("A", 0.91), ("B", 0.83), ("C", 0.42)]
top_k = sorted(chunks, key=lambda item: item[1], reverse=True)[:2]
print("retrieved:", [name for name, score in top_k])`, output:"retrieved: ['A', 'B']", note:"Selects the top two evidence chunks by similarity score before generation." },
"Vector Databases": { code:`import math
query = (1.0, 0.0)
vectors = {"document_A": (0.9, 0.1), "document_B": (0.0, 1.0)}
def cosine(a, b):
    dot = sum(x*y for x, y in zip(a, b))
    return dot / (math.sqrt(sum(x*x for x in a))*math.sqrt(sum(y*y for y in b)))
ranked = sorted(((name, cosine(query, vec)) for name, vec in vectors.items()), key=lambda x: x[1], reverse=True)
print("nearest:", ranked[0][0])
print("similarity:", round(ranked[0][1], 3))`, output:"nearest: document_A\nsimilarity: 0.994", note:"Ranks two stored vectors by cosine similarity to a query vector." },
"Fine-Tuning": { code:`parameter = 1.0
gradient = 0.4
learning_rate = 0.1
updated = parameter - learning_rate*gradient
print("updated parameter:", round(updated, 2))`, output:"updated parameter: 0.96", note:"Shows one gradient update on a model parameter; no pretrained model is loaded." },
"Markov Decision Processes": { code:`immediate_reward = 2.0
discount = 0.9
next_state_value = 10.0
target = immediate_reward + discount*next_state_value
print("one-step value target:", target)`, output:"one-step value target: 11.0", note:"Calculates an immediate reward plus discounted next-state value for a deterministic transition." },
"Q-Learning": { code:`old_q, alpha = 2.0, 0.5
reward, gamma, next_best_q = 1.0, 0.9, 4.0
target = reward + gamma*next_best_q
updated_q = old_q + alpha*(target-old_q)
print("target:", round(target, 2))
print("updated Q:", round(updated_q, 2))`, output:"target: 4.6\nupdated Q: 3.3", note:"Performs one tabular Q-learning update." },
"Deep Q-Networks": { code:`target_q, predicted_q = 5.0, 3.0
td_error = target_q - predicted_q
loss = td_error**2
print("TD error:", td_error)
print("squared TD loss:", loss)`, output:"TD error: 2.0\nsquared TD loss: 4.0", note:"Computes one squared temporal-difference error used by DQN training." },
"Policy Gradients": { code:`log_policy_gradient = 0.4
observed_return = 5.0
sample_gradient = log_policy_gradient * observed_return
print("sample policy gradient:", sample_gradient)`, output:"sample policy gradient: 2.0", note:"Computes one REINFORCE-style sample contribution to a policy gradient estimate." },
"AI Agents": { code:`goal = "summarize a file"
steps = ["observe request", "locate file", "read content", "summarize", "verify summary"]
print("goal:", goal)
for number, step in enumerate(steps, 1):
    print(f"{number}. {step}")`, output:"goal: summarize a file\n1. observe request\n2. locate file\n3. read content\n4. summarize\n5. verify summary", note:"Models an agent's observe-plan-act-verify loop as a transparent deterministic trace." },
"Model Evaluation": { code:`tp, fp, fn = 8, 2, 2
precision = tp/(tp+fp)
recall = tp/(tp+fn)
f1 = 2*precision*recall/(precision+recall)
print("precision:", round(precision, 2))
print("recall:", round(recall, 2))
print("F1:", round(f1, 2))`, output:"precision: 0.8\nrecall: 0.8\nF1: 0.8", note:"Calculates precision, recall and F1 from a binary confusion-matrix count." },
"Responsible AI": { code:`reviews = {
    "privacy": "check data minimization and consent",
    "fairness": "compare outcomes across relevant groups",
    "safety": "test foreseeable failure modes",
    "accountability": "assign an owner and appeal process",
}
for principle, action in reviews.items():
    print(f"{principle}: {action}")`, output:"privacy: check data minimization and consent\nfairness: compare outcomes across relevant groups\nsafety: test foreseeable failure modes\naccountability: assign an owner and appeal process", note:"Turns responsible-AI principles into concrete review actions; this is a checklist, not a formal risk certification." }
};
