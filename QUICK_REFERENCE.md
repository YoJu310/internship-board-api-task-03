# Quick Reference Card

## ⚡ QUICK START (5 MINUTES)

```bash
# 1. Clone repository (if you have one)
git clone https://github.com/YOUR_USERNAME/internship-board.git
cd internship-board

# 2. OR create new folder
mkdir internship-board
cd internship-board
git init

# 3. Start local server (pick one)
python -m http.server 8000              # Python 3
python -m SimpleHTTPServer 8000         # Python 2
npx http-server                         # Node.js
php -S localhost:8000                   # PHP

# 4. Open in browser
# Visit: http://localhost:8000

# 5. Push to GitHub
git add .
git commit -m "Initial commit"
git push origin main

# 6. Deploy (Vercel recommended)
npm install -g vercel
vercel
```

---

## 📁 FILE CHECKLIST

```
✅ index.html              - Main HTML file (2 KB)
✅ styles.css              - Responsive styles (15 KB)
✅ script.js               - JavaScript logic (10 KB)
✅ data.json               - Internship data (5 KB)
✅ README.md               - Project documentation
✅ .gitignore              - Git ignore rules
✅ GITHUB_DEPLOYMENT.md    - Push & deploy guide
✅ TESTING_GUIDE.md        - Testing checklist
✅ QUICK_REFERENCE.md      - This file
```

Total Size: ~32 KB (extremely lightweight!)

---

## 🎯 FEATURES AT A GLANCE

| Feature | Status | Lines |
|---------|--------|-------|
| Semantic HTML | ✅ | 100 |
| Responsive CSS | ✅ | 600 |
| Search Filter | ✅ | 50 |
| Domain Filter | ✅ | 30 |
| Mode Filter | ✅ | 30 |
| Pagination | ✅ | 40 |
| Modal Dialog | ✅ | 80 |
| Accessibility | ✅ | Integrated |
| Error Handling | ✅ | 60 |
| **TOTAL** | ✅ | **~1000 lines** |

---

## 💻 KEYBOARD SHORTCUTS

```
Tab              Navigate forward
Shift + Tab      Navigate backward
Enter / Space    Activate button or card
Escape           Close modal
Ctrl + Shift + M Toggle mobile view (DevTools)
F12              Open DevTools
Ctrl + 0         Reset zoom
Ctrl + +         Zoom in
Ctrl + -         Zoom out
```

---

## 🔧 GIT COMMANDS CHEAT SHEET

```bash
# Setup
git config --global user.name "Your Name"
git config --global user.email "your@email.com"

# Initialize & push
git init
git add .
git commit -m "message"
git remote add origin https://github.com/YOU/repo.git
git branch -M main
git push -u origin main

# Daily workflow
git status                  # Check status
git add .                   # Stage all changes
git commit -m "message"     # Commit
git push                    # Push to GitHub

# Check history
git log                     # Show commit history
git log --oneline          # Short log
git diff                   # Show changes

# Undo
git restore filename       # Undo file changes
git reset --hard          # Undo all changes (careful!)
```

---

## 🚀 DEPLOYMENT COMMANDS

### Vercel
```bash
npm install -g vercel
vercel login
vercel
# Follow prompts
```

### GitHub Pages
```bash
git checkout -b gh-pages
git push origin gh-pages
# Enable in Settings > Pages
```

### Netlify
```bash
# Visit netlify.com
# Connect GitHub account
# Select repo
# Auto-deploy on push
```

---

## 🔍 DEBUGGING TIPS

### No styles showing?
```javascript
// Check in browser console
console.log(document.styleSheets); // Should show styles.css
```

### Data not loading?
```javascript
// Check fetch status
fetch('data.json')
  .then(r => console.log(r.status))
  .catch(e => console.error(e));
```

### Modal not opening?
```javascript
// Check modal element exists
console.log(document.getElementById('detail-modal'));
```

### Keyboard not working?
```javascript
// Verify event listeners
document.addEventListener('keydown', (e) => {
  console.log('Key pressed:', e.key);
});
```

---

## 📊 EXPECTED DATA

### Minimum requirements:
- ✅ At least 12 internships
- ✅ Each with: id, title, company, domain, mode, location, stipend, openings, description, skills
- ✅ At least 4 different domains
- ✅ Mix of Remote/On-site/Hybrid modes

### Domains needed:
```javascript
const domains = [
  "Full Stack Development",
  "Frontend Development", 
  "Backend Development",
  "Data Science",
  "Data Analytics",
  "UI/UX Design",
  "Cyber Security"
];
```

### Modes needed:
```javascript
const modes = [
  "Remote",
  "On-site",
  "Hybrid"
];
```

---

## ✅ SUBMISSION CHECKLIST (5 MINS)

```bash
# 1. Check all files present
ls -la
# Should see: index.html, styles.css, script.js, data.json, README.md

# 2. Test locally
python -m http.server 8000
# Visit http://localhost:8000
# Test search, filters, pagination, modal
# Press F12 - no errors should appear

# 3. Check git status
git status
# Should show "On branch main" and "nothing to commit"

# 4. Verify GitHub
# Visit https://github.com/YOU/internship-board
# Should see all files

# 5. Check deployment
# Visit deployed URL
# Should load instantly
# All features working

# 6. Final review
# ✅ Search works
# ✅ Filters work
# ✅ Pagination works
# ✅ Modal works
# ✅ Responsive (tested 360px, 768px, 1024px)
# ✅ Keyboard navigation works
# ✅ No console errors
# ✅ README complete
# ✅ GitHub link works
# ✅ Deployed URL works

# You're ready! 🎉
```

---

## 🐛 COMMON ISSUES & FIXES

```
Issue                        Solution
================================================
CORS error                   Use local server (not file://)
White blank page             Check browser console (F12)
Styles not applying          Verify path: href="styles.css"
Data not loading             Ensure data.json exists
Modal won't open             Check ID: id="detail-modal"
Filters not working          Check select elements have IDs
Pagination broken            Verify itemsPerPage = 6
Focus outline missing        Check CSS :focus-visible
Mobile layout broken         Check viewport meta tag
Git push fails               Verify remote: git remote -v
Vercel deploy fails          Check all files uploaded
GitHub Pages blank           Enable in Settings > Pages
```

---

## 📈 PERFORMANCE TARGETS

| Metric | Target | How to Check |
|--------|--------|--------------|
| Load Time | < 2s | F12 > Network |
| Lighthouse Score | 90+ | F12 > Lighthouse |
| Accessibility | 95+ | Use axe DevTools |
| Mobile Speed | 90+ | PageSpeed Insights |
| File Size | < 50KB | Check file sizes |

---

## 🔐 SECURITY CHECKLIST

- ✅ No API keys in code
- ✅ No sensitive data in logs
- ✅ Form inputs validated
- ✅ HTML sanitized
- ✅ HTTPS on deployment
- ✅ No eval() or innerHTML misuse
- ✅ CORS headers checked

---

## 📞 HELP RESOURCES

| Topic | Link |
|-------|------|
| Git Help | https://git-scm.com/doc |
| GitHub Docs | https://docs.github.com |
| MDN HTML | https://developer.mozilla.org/docs/Web/HTML |
| MDN CSS | https://developer.mozilla.org/docs/Web/CSS |
| MDN JavaScript | https://developer.mozilla.org/docs/Web/JavaScript |
| Accessibility | https://www.w3.org/WAI/ |
| ARIA | https://developer.mozilla.org/docs/Web/Accessibility/ARIA |

---

## 🎓 WHAT YOU'VE LEARNED

```
✅ Semantic HTML structure
✅ CSS Grid and Flexbox
✅ Responsive design (mobile-first)
✅ Vanilla JavaScript (no frameworks)
✅ DOM manipulation
✅ Event handling
✅ State management
✅ Git version control
✅ GitHub collaboration
✅ Web accessibility (WCAG)
✅ Form validation
✅ API integration
✅ Deployment & hosting
```

**This is production-ready code!** 🚀

---

## 🎯 NEXT STEPS

After completing Project 1:

1. **Project 2**: Build a Dynamic Portfolio
   - Use the skills learned here
   - Add animations and transitions
   - Implement more complex state

2. **Project 3**: Create an Admin Dashboard
   - Add CRUD operations
   - Backend integration
   - Database connectivity

3. **Project 4**: Build a Real-time Chat App
   - WebSocket integration
   - Real-time updates
   - Multi-user functionality

---

## 💡 PRO TIPS

1. **Keep commits small** - One feature per commit
2. **Write good messages** - "Fix search bug" > "fix"
3. **Test frequently** - Don't wait until the end
4. **Use DevTools** - F12 is your best friend
5. **Read errors** - Browser console tells you what's wrong
6. **Comment code** - Help future you
7. **Validate HTML** - Use https://validator.w3.org
8. **Check accessibility** - Use axe DevTools
9. **Optimize images** - Use TinyPNG
10. **Monitor performance** - Use Lighthouse

---

**Happy Coding! 🚀**

Need help? Check TESTING_GUIDE.md or GITHUB_DEPLOYMENT.md

Last updated: 2024
