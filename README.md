# THRILOK AI LEARNING LAB

A lightweight, browser-based AI learning platform for Machine Learning, Deep Learning, NLP & Transformers, Generative AI, Reinforcement Learning and Applied AI.

## Curriculum

- **53 topics** across six learning paths.
- Topic workspaces: Visualize, Concepts, Mathematics, Python Code and Practice.
- A shared lesson framework with definitions, purpose, algorithm steps, conceptual process maps, formula/symbol areas, examples, knowledge checks and interview prompts.
- Interactive Linear Regression / Gradient Descent playground with live MSE, slope, intercept, learning-rate control and single-step updates.
- Interactive K-Means and Hierarchical Clustering playgrounds, a step-by-step DBSCAN density explorer, PCA and t-SNE dimensionality-reduction explorers, an Isolation Forest anomaly explorer, illustrative attention-weight explorer and live single-neuron calculator.
- From-scratch Python examples and automated algorithm tests for selected topics, including Linear Regression, Logistic Regression, K-Means, Hierarchical Clustering, DBSCAN, PCA, t-SNE and Isolation Forest.

## Lesson coverage status

Every curriculum topic now has a structured lesson outline. Dedicated detailed lessons and interactive modules are available for Linear Regression, Logistic Regression, K-Means Clustering, Hierarchical Clustering and DBSCAN, alongside selected topic-specific content seeds for Gradient Descent, Artificial Neural Networks and Self-Attention.

**Important:** A structured outline is not the same as a fully completed lesson. Dedicated interactive simulations, complete mathematical derivations, from-scratch Python implementations, verified expected outputs and expanded quizzes are still being developed topic by topic. The interface labels outline and detailed-seed states rather than claiming all 53 lessons are complete.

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
