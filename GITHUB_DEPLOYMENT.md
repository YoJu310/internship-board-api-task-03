# GitHub Push & Deployment Guide

## 📌 STEP-BY-STEP GITHUB SETUP

### Step 1: Create GitHub Repository

1. Go to [github.com](https://github.com) and sign in
2. Click **"+"** icon in top right → **"New repository"**
3. Fill in details:
   - **Repository name**: `internship-board`
   - **Description**: "Responsive internship listing board with vanilla JS"
   - **Visibility**: Public
   - **Initialize with**: ✗ (Don't check anything)
4. Click **"Create repository"**
5. Copy the repository URL (looks like `https://github.com/YOUR_USERNAME/internship-board.git`)

### Step 2: Setup Git Locally

```bash
# 1. Check if git is installed
git --version

# If not installed, download from: https://git-scm.com/

# 2. Configure git (first time only)
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# Verify configuration
git config --global --list
```

### Step 3: Initialize & Push to GitHub

```bash
# 1. Navigate to your project directory
cd /path/to/your/internship-board

# 2. Initialize git repository
git init

# 3. Add all files
git add .

# 4. Create initial commit
git commit -m "Initial commit: Add responsive internship board project"

# 5. Add remote repository
git remote add origin https://github.com/YOUR_USERNAME/internship-board.git

# 6. Rename branch to main (if needed)
git branch -M main

# 7. Push to GitHub
git push -u origin main

# For subsequent pushes, just use:
git push
```

### Step 4: Verify on GitHub

1. Go to https://github.com/YOUR_USERNAME/internship-board
2. Verify all files are visible:
   - index.html
   - styles.css
   - script.js
   - data.json
   - README.md
   - .gitignore

---

## 🚀 DEPLOYMENT OPTIONS

### Option 1: Vercel (EASIEST - Recommended)

**Advantages:**
- ✅ Automatic deployments on git push
- ✅ Free tier includes custom domain
- ✅ Instant updates
- ✅ No configuration needed

**Steps:**

```bash
# 1. Install Vercel CLI
npm install -g vercel

# 2. Login to Vercel
vercel login
# (Will open browser for authentication)

# 3. Deploy from your project directory
vercel

# Follow prompts:
# - Confirm project settings
# - Select framework: "Other"
# - Accept defaults for rest

# 4. Your live URL will appear!
# Example: https://internship-board-abc123.vercel.app
```

**Automatic Updates:**
- Every time you push to GitHub, Vercel auto-deploys
- No additional steps needed!

**Custom Domain:**
1. Go to Vercel Dashboard → Select project
2. Click "Settings" → "Domains"
3. Add your custom domain

---

### Option 2: GitHub Pages (FREE)

**Advantages:**
- ✅ Free hosting
- ✅ GitHub integrated
- ✅ Custom domain support

**Steps:**

```bash
# 1. Create gh-pages branch
git checkout -b gh-pages

# 2. Push to GitHub
git push origin gh-pages

# 3. Go to GitHub repo settings
# Repo → Settings → Pages

# 4. Configure:
# - Branch: Select "gh-pages"
# - Folder: Select "/ (root)"
# - Click Save

# 5. Wait 2-3 minutes for deployment
# URL: https://YOUR_USERNAME.github.io/internship-board
```

**For Automatic Deployment:**
Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v2
    - name: Deploy to GitHub Pages
      uses: JamesIves/github-pages-deploy-action@v4
      with:
        branch: gh-pages
        folder: .
```

---

### Option 3: Netlify

**Advantages:**
- ✅ Easy setup
- ✅ Good performance
- ✅ Free tier

**Steps:**

1. Go to [netlify.com](https://netlify.com)
2. Click **"Sign up"** → **"GitHub"**
3. Authorize Netlify with GitHub
4. Click **"New site from Git"**
5. Select your GitHub account
6. Find & select `internship-board` repository
7. Click Deploy Site
8. Wait for build to complete
9. Your URL: `https://random-name.netlify.app`

**Custom Domain:**
1. Click "Domain settings"
2. Add your custom domain
3. Update DNS records as instructed

---

### Option 4: Heroku (Alternative)

**Note:** Heroku free tier ended, but you can use their alternative.

---

### Option 5: Standard Web Hosting (Bluehost, GoDaddy, etc.)

**Steps:**

1. Log into your hosting control panel (cPanel)
2. Go to **File Manager**
3. Navigate to **public_html** folder
4. Upload all your files:
   - index.html
   - styles.css
   - script.js
   - data.json
   - README.md
5. Access via your domain URL

---

## 📋 RECOMMENDED WORKFLOW

### Daily Development

```bash
# 1. Make changes to your files
# (Edit HTML, CSS, JavaScript)

# 2. Test locally
# Open http://localhost:8000 in browser

# 3. Stage changes
git add .

# 4. Commit changes
git commit -m "Descriptive message about changes"

# 5. Push to GitHub
git push

# 6. Deployment (automatic if using Vercel/GitHub Actions)
```

### Good Commit Messages

```bash
# ✅ Good examples
git commit -m "Add search functionality to filter internships"
git commit -m "Fix responsive layout for mobile devices"
git commit -m "Improve accessibility with ARIA labels"
git commit -m "Add error handling for data loading"

# ❌ Avoid these
git commit -m "updates"
git commit -m "fix"
git commit -m "asdf"
```

---

## ✅ PRE-DEPLOYMENT CHECKLIST

Before pushing to production:

- [ ] All files are in project directory
- [ ] `data.json` has valid JSON syntax
- [ ] No console errors (F12 → Console tab)
- [ ] Tested on mobile (F12 → Toggle device toolbar)
- [ ] Search works correctly
- [ ] Filters work correctly
- [ ] Modal opens and closes
- [ ] No broken links in README
- [ ] Git initialized: `git status` shows files
- [ ] Remote added: `git remote -v` shows origin
- [ ] Files committed: `git log` shows commits

---

## 🔧 TROUBLESHOOTING

### Problem: "fatal: not a git repository"

```bash
# Solution: Initialize git
git init
git add .
git commit -m "Initial commit"
```

### Problem: "fatal: could not read Username"

```bash
# Solution: Configure git
git config --global user.name "Your Name"
git config --global user.email "your@email.com"
```

### Problem: "Permission denied (publickey)"

```bash
# Solution: Setup SSH key
# 1. Generate key
ssh-keygen -t ed25519 -C "your@email.com"

# 2. Add key to ssh-agent
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519

# 3. Add public key to GitHub
# Go to Settings → SSH Keys → New SSH Key
# Paste contents of ~/.ssh/id_ed25519.pub
```

### Problem: Deployment shows blank page

```bash
# Check:
# 1. All file paths are correct (case-sensitive on Linux)
# 2. data.json is in root directory
# 3. No 404 errors in browser console
# 4. index.html is at root level
```

### Problem: Styles not loading on GitHub Pages

```bash
# Solution: Use relative paths in index.html
<!-- Instead of: -->
<link rel="stylesheet" href="/styles.css">

<!-- Use: -->
<link rel="stylesheet" href="styles.css">
```

---

## 🔐 SECURITY NOTES

### Never commit:
- ❌ `.env` files with API keys
- ❌ Password files
- ❌ Private credentials
- ❌ node_modules/ (add to .gitignore)

### If you accidentally committed secrets:

```bash
# 1. Remove file from git history
git rm --cached filename.env

# 2. Add to .gitignore
echo "filename.env" >> .gitignore

# 3. Commit changes
git add .gitignore
git commit -m "Remove sensitive files"
git push
```

---

## 📊 MONITORING DEPLOYMENTS

### Vercel Dashboard
- Go to vercel.com → Dashboard
- See all deployments and their status
- View build logs
- Rollback to previous version if needed

### GitHub Pages
- Check "Settings" → "Pages" section
- See deployment status
- View deployment history

### Netlify Dashboard
- Go to netlify.com → Sites
- See all deployments
- Analytics and performance metrics

---

## 🎯 FINAL SUBMISSION

Once deployed, your submission should include:

1. **GitHub Repository URL**
   - `https://github.com/YOUR_USERNAME/internship-board`

2. **Live Deployed URL**
   - `https://internship-board-abc.vercel.app`
   - OR `https://YOUR_USERNAME.github.io/internship-board`
   - OR your custom domain

3. **README with:**
   - ✅ Features description
   - ✅ Setup instructions
   - ✅ Deployment details
   - ✅ Testing notes
   - ✅ Accessibility features

4. **Code Quality:**
   - ✅ No console errors
   - ✅ Clean commit history
   - ✅ Proper documentation
   - ✅ Follows best practices

---

## 🎉 YOU'RE DONE!

Your Responsive Internship Board is now:
- ✅ On GitHub (version controlled)
- ✅ Deployed live (accessible to everyone)
- ✅ Fully functional (search, filter, pagination)
- ✅ Responsive (mobile to desktop)
- ✅ Accessible (keyboard & screen reader support)

Share your link with others! 🚀

