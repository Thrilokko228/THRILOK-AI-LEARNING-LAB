# Production deployment

The repository includes a GitHub Actions workflow at `.github/workflows/deploy.yml`. It builds the Vite app and publishes the `dist` folder to GitHub Pages. The Vite base path is configured for this repository.

## One-time repository setup

The workflow cannot create the Pages site with the current repository token permissions. GitHub currently reports that no Pages site is configured. A repository owner or administrator must enable it once:

1. Open the repository on GitHub.
2. Select **Settings**.
3. Open **Pages** in the left navigation.
4. Under **Build and deployment**, set **Source** to **GitHub Actions**.
5. Save the setting if GitHub shows a Save button.

## Publish

1. Open the repository's **Actions** tab.
2. Select **Deploy to GitHub Pages**.
3. Choose **Run workflow** on the `main` branch.

The workflow then configures, builds and deploys the site. Wait until both the build and deploy jobs show success before sharing the site URL.

Expected project URL after a successful deployment:

`https://thrilokko228.github.io/THRILOK-AI-LEARNING-LAB/`

This URL is not live or verified until the deployment workflow succeeds. The normal build-and-test workflow is separate and can pass while Pages is not enabled.
