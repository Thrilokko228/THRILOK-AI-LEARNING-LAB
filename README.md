# THRILOK AI LEARNING LAB

A lightweight, browser-based AI learning platform for Machine Learning, Deep Learning, NLP & Transformers, Generative AI, Reinforcement Learning and Applied AI.

## Curriculum

- **53 topics** across six learning paths.
- Topic workspaces: Visualize, Concepts, Mathematics, Python Code and Practice.
- A shared lesson framework with definitions, purpose, algorithm steps, conceptual process maps, formula/symbol areas, examples, knowledge checks and interview prompts.
- Interactive Linear Regression / Gradient Descent playground with live MSE, slope, intercept, learning-rate control and single-step updates.
- Interactive K-Means and Hierarchical Clustering playgrounds, a step-by-step DBSCAN density explorer, PCA and t-SNE dimensionality-reduction explorers, an Isolation Forest anomaly explorer, illustrative attention-weight explorer and live single-neuron calculator.
- From-scratch Python examples and automated algorithm tests for the implemented algorithms, including regression, clustering, dimensionality reduction, anomaly detection, neural networks, convolution, recurrent cells, autoencoders, VAEs, GANs, diffusion and NLP utilities.

## Lesson coverage status

Every curriculum topic now has a structured lesson outline. Dedicated lesson workspaces now cover 28 of the 53 topics: the implemented Machine Learning modules through Isolation Forest; Perceptrons, Backpropagation, Activation Functions, CNNs, RNNs, LSTMs, GRUs, Autoencoders, VAEs, GANs and Diffusion Models; plus Text Preprocessing, Word Embeddings, Word2Vec, GloVe, FastText, Attention, Transformers, BERT and GPT. The remaining topics are still in progress.

**Important:** A structured outline is not the same as a fully completed lesson. The remaining 25 topics still need their full topic-specific simulations, derivations, Python implementations, verified outputs and expanded practice. Some implemented lessons use simplified teaching models; their limitations are stated in the lesson. The interface labels outline and detailed-seed states rather than claiming all 53 lessons are complete.

See [docs/LESSON_SYSTEM.md](docs/LESSON_SYSTEM.md) for the lesson standard and rollout plan.

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Tests and production build

```bash
npm test
npm run build
npm run preview
```

GitHub Actions runs the test suite and production build on pushes and pull requests.

## Principles

1. Build algorithms from first principles where practical.
2. Visualizations should reflect calculations, not decorative animation.
3. Explain every symbol and step in beginner-friendly English.
4. Include mathematical derivations, worked examples, Python implementations and validation.
5. Keep the core experience free and lightweight; avoid large model downloads.

## License

MIT
