# THRILOK AI LEARNING LAB

A lightweight, browser-based AI learning platform for Machine Learning, Deep Learning, NLP & Transformers, Generative AI, Reinforcement Learning and Applied AI.

## Curriculum

- **53 topics** across six learning paths.
- Topic workspaces: Visualize, Concepts, Mathematics, Python Code and Practice, including three-question assessments with feedback and scoring.
- A shared lesson framework with definitions, purpose, algorithm steps, conceptual process maps, formula/symbol areas, examples, knowledge checks and interview prompts.
- Interactive Linear Regression / Gradient Descent playground with live MSE, slope, intercept, learning-rate control and single-step updates.
- Interactive playgrounds for regression, classification, polynomial features, regularization, tree impurity, ensembles, SVM margins, KNN, Naive Bayes, clustering, PCA/t-SNE, anomaly detection, neural networks, CNN filters, RNN/LSTM/GRU state, autoencoders, VAEs, GANs, diffusion, NLP, Transformers, RAG, vector search, reinforcement learning and applied AI.
- From-scratch Python examples and automated algorithm tests for the implemented algorithms, including regression, clustering, dimensionality reduction, anomaly detection, neural networks, convolution, recurrent cells, autoencoders, VAEs, GANs, diffusion and NLP utilities.

## Lesson coverage status

All 53 curriculum topics have topic-specific lesson workspaces. Each topic now has an authored equation, defined symbols and a small numerical worked example in addition to its concept notes, Python learning path, practice and interactive teaching visualization. Six core lessons also have expanded detailed content seeds. Some visualizations are simplified educational simulations rather than production model implementations; limitations are stated in the lessons.

**Completion status:** The full curriculum is connected and all 53 topics have topic-specific numerical examples. This is not yet a claim that every lesson is production-finished: deeper digit-by-digit derivations, verified outputs for every standalone third-party-dependent Python sample, additional edge-case tests and accessibility review remain. The project does not claim every lesson is a production-grade model implementation. Lesson status labels distinguish detailed content seeds from worked-example coverage.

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

GitHub Actions runs the JavaScript test suite, syntax-checks all Python examples, executes standard-library-only Python examples, and builds the production app on pushes and pull requests.

## Principles

1. Build algorithms from first principles where practical.
2. Visualizations should reflect calculations, not decorative animation.
3. Explain every symbol and step in beginner-friendly English.
4. Include mathematical derivations, worked examples, Python implementations and validation.
5. Keep the core experience free and lightweight; avoid large model downloads.

## License

MIT
