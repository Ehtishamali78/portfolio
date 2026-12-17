# Ehtisham Ali — Portfolio

A dark, responsive personal portfolio built with Next.js App Router, TypeScript and Tailwind CSS.

## Run locally

Requirements: Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Publish with GitHub Pages

1. Create a **public** GitHub repository named `portfolio` under your GitHub account.
2. Upload the contents of this project folder to the repository root (the `app`, `public`, `.github`, and config files should be at the top level).
3. Commit the files to the `main` branch.
4. In the GitHub repository, open **Settings → Pages**.
5. Under **Build and deployment → Source**, select **GitHub Actions**.
6. Open the **Actions** tab and wait for **Deploy portfolio to GitHub Pages** to finish successfully.
7. Your site should be available at https://ehtishamali78.github.io/portfolio/.

The included GitHub Actions workflow builds the Next.js app as a static site and deploys it automatically whenever you push changes to `main`.

## Before publishing

- Review the included `public/cv.pdf` and confirm you want your CV publicly downloadable.
- Add your confirmed certification names, providers and dates. The supplied CV mentions a 94% technical certification assessment but does not name the certification.
- Confirm the wording and dates in the experience section.
- Add approved project screenshots and live URLs for projects that are currently private or unavailable.
- Review all content and links before deployment.

## Notes

- This repository is configured for the GitHub Pages project URL `/portfolio/`.
- If you choose a different repository name, the workflow automatically uses that repository name for the Pages base path.
- This is a static export. Features requiring a Next.js server (such as server actions or API routes) are not supported by GitHub Pages.
- Wandermigo is presented as a freelance/client project, not as a completed public product.
- Project links are only included where a known GitHub repository was available.
- Certifications are not listed until the exact credentials are confirmed.
