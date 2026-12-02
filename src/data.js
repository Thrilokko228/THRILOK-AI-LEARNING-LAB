export const tracks = [
{ name:"Machine Learning", icon:"◈", color:"cyan", topics:["Linear Regression","Logistic Regression","Polynomial Regression","Ridge Regression","Lasso Regression","Decision Trees","Random Forest","Gradient Boosting","XGBoost","Support Vector Machines","K-Nearest Neighbors","Naive Bayes","K-Means Clustering","Hierarchical Clustering","DBSCAN","PCA","t-SNE","Isolation Forest"] },
{ name:"Deep Learning", icon:"✳", color:"violet", topics:["Artificial Neural Networks","Perceptrons","Backpropagation","Gradient Descent","Activation Functions","Convolutional Neural Networks","Recurrent Neural Networks","LSTM Networks","GRU Networks","Autoencoders","Variational Autoencoders","Generative Adversarial Networks","Diffusion Models"] },
{ name:"NLP & Transformers", icon:"⌘", color:"blue", topics:["Text Preprocessing","Word Embeddings","Word2Vec","GloVe","FastText","Attention Mechanism","Self-Attention","Transformer Architecture","BERT","GPT"] },
{ name:"Generative AI", icon:"✧", color:"pink", topics:["Large Language Models","Prompt Engineering","Retrieval-Augmented Generation","Vector Databases","Fine-Tuning"] },
{ name:"Reinforcement Learning", icon:"♧", color:"green", topics:["Markov Decision Processes","Q-Learning","Deep Q-Networks","Policy Gradients"] },
{ name:"Applied AI", icon:"⌬", color:"orange", topics:["AI Agents","Model Evaluation","Responsible AI"] }
];
export const allTopics=tracks.flatMap(t=>t.topics.map((name,i)=>({name,category:t.name,index:i})));
export const descriptions={
"Linear Regression":"Predict a continuous value by learning the best-fitting line through examples.",
"Logistic Regression":"Estimate the probability of a class using a sigmoid or related link function.",
"Polynomial Regression":"Fit curved trends by adding polynomial powers of input features.",
"Ridge Regression":"Penalize squared coefficient magnitudes to reduce variance and stabilize linear regression.",
"Lasso Regression":"Use an L1 penalty that can shrink some regression coefficients to exactly zero.",
"Decision Trees":"Make predictions by recursively splitting data with feature-based rules.",
"Random Forest":"Aggregate randomized decision trees trained on bootstrap samples and feature subsets.",
"Gradient Boosting":"Build an additive ensemble sequentially, fitting new learners to the remaining loss gradient.",
"XGBoost":"Use regularized and optimized gradient-boosted trees for structured prediction.",
"Support Vector Machines":"Find a maximum-margin decision boundary, optionally using nonlinear kernels.",
"K-Nearest Neighbors":"Predict from labels or values of the closest training examples.",
"Naive Bayes":"Apply Bayes theorem with a conditional-independence assumption between features.",
"K-Means Clustering":"Discover groups by repeatedly assigning points to their nearest centroid.",
"Hierarchical Clustering":"Build nested groups by repeatedly merging the closest clusters and inspecting a dendrogram.",
"DBSCAN":"Group dense regions of points and identify isolated observations as noise using epsilon and minimum-points settings.",
"PCA":"Reduce feature dimensions by projecting centered data onto directions that preserve the most variance.",
"t-SNE":"Visualize high-dimensional data in two or three dimensions while emphasizing local neighborhood relationships.",
"Isolation Forest":"Detect unusual observations by measuring how quickly random decision trees isolate each point.",
"Perceptrons":"Compute a weighted sum of inputs and apply a threshold to make a binary prediction.",
"Activation Functions":"Apply nonlinear transformations such as sigmoid, tanh and ReLU to neuron outputs.",
"Backpropagation":"Calculate neural-network gradients backward through layers using the chain rule.",
"Convolutional Neural Networks":"Learn spatial image features using convolution filters, nonlinear activations and pooling.",
"Recurrent Neural Networks":"Process sequential data with a hidden state that carries context from earlier time steps.",
"LSTM Networks":"Use forget, input and output gates to control information stored in recurrent cell memory.",
"GRU Networks":"Use reset and update gates to control how recurrent hidden states are combined.",
"Autoencoders":"Compress inputs into a latent code and learn to reconstruct the original data.",
"Variational Autoencoders":"Learn a probabilistic latent space using reparameterized sampling and KL regularization.",
"Generative Adversarial Networks":"Train a generator and discriminator in an adversarial game to create realistic synthetic samples.",
"Diffusion Models":"Generate data by learning to reverse a gradual noise-adding process.",
"Text Preprocessing":"Normalize and tokenize raw text into model-ready tokens.",
"Word Embeddings":"Represent words as dense numeric vectors that encode patterns of usage.",
"Word2Vec":"Learn word vectors by predicting words from their surrounding context.",
"GloVe":"Learn word vectors from global word co-occurrence statistics.",
"FastText":"Represent words using character n-gram subword vectors.",
"Attention Mechanism":"Use relevance scores to create weighted combinations of value representations.",
"Transformer Architecture":"Process sequences using attention, feed-forward blocks and positional information.",
"BERT":"Use a bidirectional Transformer encoder pretrained with masked language modeling.",
"GPT":"Predict the next token autoregressively using a decoder-only Transformer.",
"Markov Decision Processes":"Model sequential decisions using states, actions, transition probabilities and rewards.",
"Q-Learning":"Learn action values from rewards and next-state estimates without requiring an environment model.",
"Deep Q-Networks":"Use a neural network to approximate Q-values for large or complex state spaces.",
"Policy Gradients":"Optimize a parameterized action policy directly using gradients of expected reward.",
"AI Agents":"Observe context, plan actions, use tools and verify progress toward a goal.",
"Model Evaluation":"Measure model quality on held-out data using task-appropriate metrics and error analysis.",
"Responsible AI":"Design and deploy AI with attention to fairness, privacy, safety, transparency and accountability.",
"Large Language Models":"Generate and understand text by modeling token sequences with large neural networks.",
"Prompt Engineering":"Design task instructions, context and output constraints to guide language-model responses.",
"Retrieval-Augmented Generation":"Retrieve relevant external evidence and provide it as context to a language model.",
"Vector Databases":"Store embeddings and retrieve similar vectors using nearest-neighbor search.",
"Fine-Tuning":"Continue training a pretrained model on curated examples to adapt it to a task or domain.",
"Self-Attention":"Let each token build a context-aware representation by weighting other tokens.",
"Artificial Neural Networks":"Combine weighted inputs, biases and nonlinear activation functions to learn patterns.",
"Gradient Descent":"Improve model parameters by moving opposite the gradient of a loss function."
};
export const pythonExamples={
"Linear Regression":`import numpy as np
from sklearn.linear_model import LinearRegression

X = np.array([[1], [2], [3], [4], [5]])
y = np.array([2, 3, 5, 4, 6])

model = LinearRegression()
model.fit(X, y)

print("slope:", model.coef_[0])
print("intercept:", model.intercept_)
print("prediction at x=6:", model.predict([[6]])[0])`,
"K-Means Clustering":`import numpy as np
from sklearn.cluster import KMeans

X = np.array([[1, 2], [1, 3], [2, 2],
              [8, 8], [9, 8], [8, 9]])
model = KMeans(n_clusters=2, random_state=42, n_init=10)
labels = model.fit_predict(X)
print("cluster labels:", labels)
print("centers:", model.cluster_centers_)`,
"Logistic Regression":`from sklearn.linear_model import LogisticRegression

X = [[0], [1], [2], [3], [4], [5]]
y = [0, 0, 0, 1, 1, 1]
model = LogisticRegression().fit(X, y)
print("class:", model.predict([[2.5]])[0])
print("probabilities:", model.predict_proba([[2.5]])[0])`
};