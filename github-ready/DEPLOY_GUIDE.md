# GitHub & Vercel Deployment Guide

This directory (`github-ready`) contains the clean, production-ready source code and assets for the **Premium Cinematic 3D Personal Portfolio**.

All build caches (`.next`), local dependencies (`node_modules`), and temporary files have been excluded. Every asset is optimized to be under 25 MB, ensuring smooth uploads to GitHub and zero-configuration deployment to Vercel.

---

## Option 1: Push to GitHub via Terminal / Command Prompt (Recommended)

Open **Terminal**, **PowerShell**, or **Command Prompt** inside this folder:

```bash
cd "D:\AI Master Mind 8 week Training\Week 8\my-portfolio\github-ready"
```

Then run:

```bash
# 1. Initialize git
git init -b main

# 2. Stage all files
git add .

# 3. Create your initial commit
git commit -m "Initial commit: Cinematic 3D Personal Portfolio"

# 4. Link to your GitHub repository (replace with your repo URL)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY_NAME.git

# 5. Push to GitHub
git push -u origin main
```

---

## Option 2: Upload Files Manually via GitHub Web Interface

1. Go to your GitHub repository in your browser: `https://github.com/YOUR_USERNAME/YOUR_REPO`.
2. Click **Add file** -> **Upload files**.
3. Open the folder:
   ```
   D:\AI Master Mind 8 week Training\Week 8\my-portfolio\github-ready
   ```
4. Drag and drop all files and folders (`public`, `scripts`, `src`, `package.json`, etc.) into the GitHub upload area.
5. Click **Commit changes**.

---

## Deploying to Vercel (1-Click Setup)

Once your code is in GitHub:

1. Go to [https://vercel.com](https://vercel.com) and log in.
2. Click **Add New...** -> **Project**.
3. Select your GitHub repository from the list and click **Import**.
4. In the **Configure Project** screen:
   - **Framework Preset**: Next.js (automatically detected)
   - **Root Directory**: `./` (default)
   - **Build Command**: `npm run build` (default, automatically generates asset manifest)
   - **Output Directory**: `.next` (default)
   - **Install Command**: `npm install` (default)
5. Click **Deploy**.

Vercel will install dependencies, run `npm run assets:generate` via `prebuild`, compile all static pages, and provide a live URL (e.g., `https://your-portfolio.vercel.app`).

---

## Adding New Media in the Future

When you add photos, videos, or project visuals to `public/assets/`:
1. Commit the changes and push to GitHub.
2. Vercel will automatically trigger a new deployment and regenerate the asset manifest at build time.
