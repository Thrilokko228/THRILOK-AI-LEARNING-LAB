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

- All 53 topics have a structured lesson record and a reusable lesson UI; all topics include a topic-specific equation, symbol definitions and a numerical worked example.
- All 53 curriculum topics have topic-specific Python teaching demonstrations with documented expected output. A Node test executes each demonstration with Python and compares the actual stdout with its expected output on every CI run. These are deliberately small, dependency-free calculation examples, not full production training pipelines.
- All 53 curriculum topics are connected to topic-specific lesson workspaces. Shared lesson components cover related topics while providing distinct topic explanations, equations, code examples and interactive controls.
- Browser simulations include regression optimization, classification probability, clustering and dendrograms, density clustering, PCA/t-SNE projections, anomaly scoring, perceptron gates, activation curves, backpropagation on XOR, convolution filters, recurrent hidden states, LSTM/GRU gates, latent-space compression and sampling, adversarial losses, diffusion noising, tokenization, embedding similarity, attention and causal masking.
- The attention-weight explorer and several neural/generative demonstrations are explicitly educational simulations; they do not claim to expose outputs from or train a production-scale pretrained model.
- CI also syntax-checks all standalone Python example files and executes the standard-library-only scripts. Continued refinement is still needed for deeper digit-by-digit derivations, more topic-specific exercises and edge-case tests, accessibility review and visual QA across screen sizes.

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

A topic should only be marked fully complete after its explanation, diagram, interactive behavior (where appropriate), mathematical derivation, runnable Python example with expected output, practice content and tests have been reviewed. A worked-example seed is useful progress, but is not equivalent to a fully reviewed lesson. A placeholder or generated generic outline must never be presented as a finished lesson.
