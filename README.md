# THRILOK AI LEARNING LAB

A lightweight, browser-based AI learning platform for Machine Learning, Deep Learning, NLP & Transformers, Generative AI, Reinforcement Learning and Applied AI.

## Curriculum

- **53 topics** across six learning paths.
- Topic workspaces: Visualize, Concepts, Mathematics, Python Code and Practice.
- A shared lesson framework with definitions, purpose, algorithm steps, conceptual process maps, formula/symbol areas, examples, knowledge checks and interview prompts.
- Interactive Linear Regression / Gradient Descent playground with live MSE, slope, intercept, learning-rate control and single-step updates.
- Interactive playgrounds for regression, classification, polynomial features, regularization, tree impurity, ensembles, SVM margins, KNN, Naive Bayes, clustering, PCA/t-SNE, anomaly detection, neural networks, CNN filters, RNN/LSTM/GRU state, autoencoders, VAEs, GANs, diffusion, NLP, Transformers, RAG, vector search, reinforcement learning and applied AI.
- From-scratch Python examples and automated algorithm tests for the implemented algorithms, including regression, clustering, dimensionality reduction, anomaly detection, neural networks, convolution, recurrent cells, autoencoders, VAEs, GANs, diffusion and NLP utilities.

## Lesson coverage status

Every curriculum topic now has a structured lesson outline. All 53 curriculum topics now have topic-specific lesson workspaces across Machine Learning, Deep Learning, NLP & Transformers, Generative AI, Reinforcement Learning and Applied AI. Each workspace includes topic-specific concepts, mathematical foundations, Python starting points, practice and an interactive teaching visualization. Some visualizations are simplified educational simulations rather than production model implementations; limitations are stated in the lessons.

**Important:** A structured outline is not the same as a fully completed lesson. The platform is now populated across the full 53-topic curriculum. Further quality work remains: deeper worked numerical examples, expected outputs for every code sample, additional algorithm-level tests and accessibility review. The project does not claim every lesson is a production-grade model implementation. The interface labels outline and detailed-seed states rather than claiming all 53 lessons are complete.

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
