# GitHub Pages deployment

The repository includes a production build workflow at `.github/workflows/deploy.yml`.

## One-time repository setting

1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Save the setting.
4. Open **Actions → Deploy to GitHub Pages** and run the workflow, or push a commit to `main` after enabling Pages.

The workflow builds the Vite app with the repository subpath and publishes the `dist` directory. The expected project URL is:

`https://thrilokko228.github.io/THRILOK-AI-LEARNING-LAB/`

That URL is only live after GitHub Pages is enabled and the deployment workflow completes successfully. A successful CI build alone does not prove the public site is deployed.

## Local development

Run `npm install`, then `npm run dev`. The Vite base path is `/` locally and the repository subpath only in GitHub Actions builds.
