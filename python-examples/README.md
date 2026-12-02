# Python examples

This folder contains small Python examples that complement the browser lessons.

## Run an example

From the repository root:

```bash
python python-examples/linear_regression_from_scratch.py
```

Use Python 3.11 or newer. Some examples use optional packages such as NumPy, scikit-learn or PyTorch; check the imports at the top of each file before running those examples. The browser learning platform does not download model weights.

## Automated checks

GitHub Actions runs `scripts/verify_python_examples.py` on every push and pull request. It:
- syntax-checks every `.py` file;
- executes examples that use only the Python standard library;
- reports examples with external dependencies as syntax-only, without installing heavy ML frameworks;
- fails the build if a runnable example exits with an error or exceeds its time limit.

Passing this check confirms that a script runs in the CI environment; it does not prove that its algorithm is statistically appropriate for every dataset. Review the assumptions and limitations in each lesson.
