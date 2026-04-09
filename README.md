# AutoTech Master - Deployment Guide

This project is ready to be deployed to **Netlify** via **GitHub**.

## Steps to Deploy

### 1. Push to GitHub
1. Create a new repository on [GitHub](https://github.com/new).
2. Initialize git in your local project (if not already done):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```
3. Connect to your GitHub repo and push:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git branch -M main
   git push -u origin main
   ```

### 2. Connect to Netlify
1. Log in to [Netlify](https://app.netlify.com/).
2. Click **"Add new site"** > **"Import an existing project"**.
3. Select **GitHub** and authorize Netlify.
4. Choose your `AutoTech Master` repository.
5. Netlify will automatically detect the settings from `netlify.toml`:
   - **Build Command:** `npm run build`
   - **Publish Directory:** `dist`
6. Click **"Deploy site"**.

## Environment Variables
If you use the Gemini AI features, make sure to add your `GEMINI_API_KEY` in the Netlify dashboard:
- Go to **Site settings** > **Environment variables**.
- Add `GEMINI_API_KEY` with your actual key.

## SPA Routing
The `netlify.toml` file already includes the necessary redirect rules to ensure that refreshing the page works correctly for this Single Page Application (SPA).
