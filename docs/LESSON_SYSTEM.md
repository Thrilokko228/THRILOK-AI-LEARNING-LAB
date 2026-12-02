# Lesson System and Rollout

## Standard lesson structure

Every one of the 53 curriculum topics uses the same learning contract:

1. **Simple definition** — explain the concept without assuming prior knowledge.
2. **Why it matters** — describe the problem it solves and when to use it.
3. **How it works** — numbered steps and a labelled conceptual process map.
4. **Visual explanation** — a static diagram plus a topic-specific interactive simulation where appropriate.
5. **Mathematics** — define every symbol, derive the equation step by step, and solve a small numerical example.
6. **Python implementation** — first-principles implementation, library implementation when useful, and expected output.
7. **Real-world example** — connect the method to a practical use case.
8. **Practice** — exercises, a checked knowledge question, and interview prompts.
9. **Validation** — tests for algorithms and numerical behavior.

## Current implementation status

- All 53 topics have a structured lesson record and a reusable lesson UI.
- Dedicated detailed lessons and interactive modules are implemented for Linear Regression, Logistic Regression, K-Means Clustering, Hierarchical Clustering, DBSCAN, PCA and t-SNE. Additional topic-specific content seeds exist for Gradient Descent, Artificial Neural Networks and Self-Attention.
- Existing browser demos include Linear Regression / Gradient Descent, K-Means, Hierarchical Clustering with a dendrogram, DBSCAN with an inspectable point-by-point trace, PCA with explained-variance projection and t-SNE with a neighborhood-preserving embedding, an illustrative attention-weight explorer and a single-neuron calculator.
- The attention-weight explorer is explicitly illustrative; it is not claiming to expose attention weights from a trained language model.
- Other topics still show a structured outline and are not marked as fully completed. Dedicated modules are added in curriculum order; a topic is only counted as complete when it meets the completion rule below.

## Rollout order

### Phase 1 — Foundations
Linear Regression, Logistic Regression, Polynomial Regression, Ridge, Lasso, Decision Trees, K-Nearest Neighbors, Naive Bayes, K-Means, Hierarchical Clustering, DBSCAN, PCA and model metrics.

### Phase 2 — Neural networks
Perceptrons, activation functions, forward propagation, backpropagation, optimizers, CNNs, RNNs, LSTMs, GRUs, autoencoders, VAEs, GANs and diffusion.

### Phase 3 — NLP and Transformers
Text preprocessing, embeddings (Word2Vec, GloVe, FastText), attention, self-attention, transformer blocks, BERT and GPT.

### Phase 4 — Generative and applied AI
LLMs, prompting, RAG, vector databases, fine-tuning, agents, evaluation and responsible AI.

### Phase 5 — Reinforcement learning
MDPs, Q-learning, DQN and policy gradients.

## Completion rule

A topic should only be marked complete after its explanation, diagram, interactive behavior (where appropriate), mathematical derivation, runnable Python example with expected output, practice content and tests have been reviewed. A placeholder or generated generic outline must never be presented as a finished lesson.
