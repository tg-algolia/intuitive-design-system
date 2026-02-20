# Deploying to Netlify

This guide will help you deploy your Intuitive Design System Search to Netlify.

## 📋 Prerequisites

- A [Netlify account](https://app.netlify.com/signup) (free tier works great!)
- Your Algolia credentials already configured in `design-system-search.js` ✅

## 🚀 Deployment Options

### Option 1: Drag & Drop (Easiest - 2 minutes)

1. **Prepare your files**
   - Make sure all files are in the `/Users/tylergreff/Documents/intuitive` folder
   - Required files:
     - `design-system-search.html`
     - `design-system-search.css`
     - `design-system-search.js`
     - `netlify.toml` (optional but recommended)

2. **Deploy to Netlify**
   - Go to [app.netlify.com/drop](https://app.netlify.com/drop)
   - Drag the entire `intuitive` folder onto the drop zone
   - Wait for deployment (usually 10-30 seconds)
   - Done! 🎉

3. **Get your URL**
   - Netlify will give you a URL like `https://random-name-123.netlify.app`
   - You can customize this in Site settings → Domain management

### Option 2: Deploy from Git (Recommended for ongoing updates)

#### Step 1: Initialize Git Repository

```bash
cd /Users/tylergreff/Documents/intuitive

# Initialize git (if not already done)
git init

# Add all files
git add design-system-search.html
git add design-system-search.css
git add design-system-search.js
git add netlify.toml
git add README.md

# Create first commit
git commit -m "Initial commit: Intuitive Design System Search"
```

#### Step 2: Push to GitHub

```bash
# Create a new repository on GitHub first, then:
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

#### Step 3: Connect to Netlify

1. Go to [app.netlify.com](https://app.netlify.com)
2. Click "Add new site" → "Import an existing project"
3. Choose "GitHub" and authorize Netlify
4. Select your repository
5. Configure build settings:
   - **Build command:** Leave empty (no build needed)
   - **Publish directory:** `.` (current directory)
6. Click "Deploy site"

Your site will deploy in about 30 seconds!

### Option 3: Netlify CLI (For developers)

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy
cd /Users/tylergreff/Documents/intuitive
netlify deploy

# When prompted:
# - Create & configure a new site: Yes
# - Publish directory: . (just press Enter)

# For production deployment
netlify deploy --prod
```

## 🔧 Post-Deployment Configuration

### 1. Set a Custom Domain (Optional)

1. Go to your site in Netlify Dashboard
2. Click "Domain settings"
3. Choose one:
   - **Free subdomain:** Click "Options" → "Edit site name" → Enter `intuitive-design-system`
   - **Custom domain:** Click "Add custom domain" and follow instructions

### 2. Enable HTTPS

- HTTPS is automatically enabled on all Netlify sites ✅
- Your site will be available at both `http://` and `https://`
- Netlify provides free SSL certificates

### 3. Set Up Branch Deploys (Git deployment only)

If using Git deployment:
- Every push to `main` automatically deploys to production
- Create feature branches for testing:
  ```bash
  git checkout -b feature/new-design
  # Make changes
  git push origin feature/new-design
  ```
- Netlify creates a preview URL for each branch

## 📁 Files Deployed

Your deployment will include:

```
✅ design-system-search.html  - Main page
✅ design-system-search.css   - Styles
✅ design-system-search.js    - Search logic (with your Algolia credentials)
✅ netlify.toml               - Netlify configuration
```

**Note:** The `.json` data files don't need to be deployed since your data is already in Algolia.

## 🎯 Your Live URL

After deployment, you'll get a URL like:
```
https://intuitive-design-system.netlify.app
```

Or with a custom domain:
```
https://search.intuitive.com
```

## 🔄 Updating Your Site

### If using drag & drop:
- Make changes to your files locally
- Drag the folder to Netlify again (it will update, not create a new site)

### If using Git:
```bash
# Make your changes
git add .
git commit -m "Update search page"
git push

# Netlify automatically deploys! 🚀
```

### If using CLI:
```bash
netlify deploy --prod
```

## ⚙️ Advanced Configuration

### Environment Variables (for future use)

If you want to hide your Algolia API keys from the source code:

1. In Netlify Dashboard → Site settings → Environment variables
2. Add:
   - `ALGOLIA_APP_ID` = `T3J6BKODKM`
   - `ALGOLIA_SEARCH_KEY` = `85be8167f9237efc6997e81f8af59f73`

3. Update `design-system-search.js`:
   ```javascript
   // This won't work with static sites, you'd need a build process
   // Keeping API keys in the file is fine for search-only keys
   ```

**Note:** For static sites, it's safe to include the **search-only API key** in your code. This key can only search, not modify your index.

### Custom Redirects

Edit `netlify.toml` to add redirects:

```toml
[[redirects]]
  from = "/search"
  to = "/design-system-search.html"
  status = 200

[[redirects]]
  from = "/*"
  to = "/design-system-search.html"
  status = 200
```

### Analytics

Enable Netlify Analytics:
1. Go to your site in Netlify
2. Click "Analytics" tab
3. Enable analytics ($9/month) for visitor insights

Or use free alternatives:
- Google Analytics
- Plausible Analytics
- Fathom Analytics

## 🐛 Troubleshooting

### Site deploys but search doesn't work

1. Check browser console for errors
2. Verify Algolia credentials are correct in `design-system-search.js`
3. Make sure all 3 files (HTML, CSS, JS) were deployed
4. Check that files are in the root directory, not in a subdomain

### CSS/JS not loading

1. Check that file paths are correct (they should be relative)
2. In `design-system-search.html`, verify:
   ```html
   <link rel="stylesheet" href="design-system-search.css" />
   <script src="design-system-search.js"></script>
   ```
3. Make sure files are in the same directory

### 404 Page Not Found

- Make sure `design-system-search.html` is in the root directory
- The main page should be named `index.html` OR accessed via the full filename
- You can rename `design-system-search.html` to `index.html` for easier access

## 📊 Performance Tips

1. **Enable Asset Optimization** (Netlify Dashboard → Build & deploy → Post processing)
   - ✅ Bundle CSS
   - ✅ Minify CSS
   - ✅ Minify JS
   - ✅ Compress images

2. **CDN Caching** - Already configured in `netlify.toml` ✅

3. **Lighthouse Score**
   - Your site should score 90+ on performance
   - Test at [web.dev/measure](https://web.dev/measure)

## 🎉 Success Checklist

- [ ] Site is deployed and accessible
- [ ] Search is working (try searching for "button" or "accessibility")
- [ ] Filters are working
- [ ] Images are loading
- [ ] Mobile responsive (test on phone)
- [ ] HTTPS is enabled
- [ ] Custom domain configured (if applicable)

## 📚 Resources

- [Netlify Documentation](https://docs.netlify.com/)
- [Netlify Support](https://www.netlify.com/support/)
- [Netlify Community](https://answers.netlify.com/)

---

**Need help?** Check the [main README](README.md) or the [Algolia documentation](https://www.algolia.com/doc/).
