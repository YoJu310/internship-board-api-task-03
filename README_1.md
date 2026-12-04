# Responsive Internship Board

A fully accessible, responsive internship listing interface built with vanilla HTML, CSS, and JavaScript. Works perfectly on mobile (360px), tablet (768px), and desktop (1200px+) devices without any frameworks.

## 📋 Project Overview

This project demonstrates best practices in:
- **Semantic HTML** for accessibility (ARIA labels, roles, semantic elements)
- **Responsive CSS** with mobile-first design
- **DOM Rendering** with vanilla JavaScript
- **State Management** for filtering and pagination
- **Error Handling** with proper validation
- **Performance Optimization** for smooth interactions

## ✨ Features

### Core Functionality
✅ **Search** - Search internships by title, company, or description
✅ **Filtering** - Filter by domain and work mode (Remote/On-site/Hybrid)
✅ **Pagination** - Navigate through 6 internships per page
✅ **Detail Modal** - View complete internship details
✅ **Responsive Design** - Optimized for all screen sizes
✅ **Keyboard Navigation** - Full keyboard accessibility
✅ **Form Validation** - Secure input validation
✅ **State Management** - Proper error and loading states

### Accessibility Features
- ARIA labels and roles for screen readers
- Semantic HTML structure
- Keyboard navigation (Tab, Enter, Escape)
- Focus management
- Error messages with proper roles
- Loading states with aria-busy
- Color contrast compliance (WCAG AA)

### States Implemented
- **Loading State** - Shows spinner while fetching data
- **Empty State** - No results message with icon
- **Error State** - Error message with retry button
- **Success State** - Displays internship cards

## 📱 Responsive Breakpoints

| Device | Width | Grid | Layout |
|--------|-------|------|--------|
| Mobile | 360px | 1 column | Vertical stack |
| Tablet | 768px | 2 columns | Compact filters |
| Desktop | 1024px | 3 columns | Full-width filters |

## 🎯 Acceptance Criteria Met

✅ **Semantic HTML** - Proper use of headings, sections, labels, buttons
✅ **Responsive CSS** - Mobile-first approach, works at 360px without horizontal scrolling
✅ **DOM Rendering** - Dynamic card generation from JSON data
✅ **Filtering** - Search + Domain + Mode filters with proper state management
✅ **Keyboard Navigation** - All interactive elements accessible via keyboard
✅ **Form Labels** - All inputs have associated labels
✅ **Error Handling** - Missing names, invalid emails, unsafe URLs rejected
✅ **Loading States** - Spinner shown while fetching
✅ **Empty States** - Message when no results found
✅ **Pagination** - 6 items per page with prev/next buttons
✅ **Modal Dialog** - Accessible dialog for internship details
✅ **Accessibility** - ARIA labels, proper heading hierarchy, color contrast

## 🚀 Quick Start

### Prerequisites
- Any modern web browser (Chrome, Firefox, Safari, Edge)
- A code editor (VS Code recommended)
- Git installed on your computer

### Local Setup

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/internship-board.git
cd internship-board

# 2. Open in a local server (required for data.json)
# Using Python 3
python -m http.server 8000

# Using Python 2
python -m SimpleHTTPServer 8000

# Using Node.js (with http-server package)
npx http-server

# 3. Open browser and visit
http://localhost:8000
```

### Project Structure

```
internship-board/
├── index.html          # Main HTML file (semantic markup)
├── styles.css          # Responsive CSS (mobile-first)
├── script.js           # JavaScript logic (state management)
├── data.json           # Internship records (JSON seed)
├── README.md           # This file
├── .gitignore          # Git ignore rules
└── screenshots/        # (Optional) Screenshots for documentation
    ├── mobile-view.png
    ├── tablet-view.png
    └── desktop-view.png
```

## 🎨 Design Decisions

### Color Palette
- **Primary**: #7c3aed (Purple)
- **Secondary**: #f3f4f6 (Light gray)
- **Text**: #1f2937 (Dark gray)
- **Success**: #16a34a (Green)
- **Error**: #dc2626 (Red)

### Typography
- **Font Stack**: System fonts (-apple-system, BlinkMacSystemFont, Segoe UI, Roboto)
- **Font Size Scale**: sm (0.875rem) → 2xl (2rem)
- **Line Height**: 1.6 for body, 1.3 for titles

### Spacing System
- xs: 0.5rem
- sm: 1rem
- md: 1.5rem
- lg: 2rem
- xl: 3rem

## 📊 Data Structure

### Internship Record
```json
{
  "id": "INT-001",
  "title": "Frontend Intern",
  "company": "TechCorp",
  "domain": "Full Stack Development",
  "mode": "Remote",
  "location": "India",
  "duration": "3 months",
  "stipend": "₹15,000/month",
  "openings": 3,
  "description": "...",
  "skills": ["HTML", "CSS", "JavaScript"]
}
```

### API Response Structure
```json
{
  "status": "success",
  "data": [ /* internship records */ ],
  "pagination": {
    "total": 12,
    "page": 1,
    "limit": 6,
    "pages": 2
  }
}
```

## ⌨️ Keyboard Navigation

| Key | Action |
|-----|--------|
| Tab | Navigate through interactive elements |
| Shift + Tab | Navigate backwards |
| Enter | Activate button or view internship details |
| Space | Activate button |
| Escape | Close modal dialog |
| Arrow Keys | (Optional) Navigate between cards |

## 🧪 Testing Checklist

### Functionality Testing
- [ ] Search filters results correctly
- [ ] Domain filter updates display
- [ ] Mode filter updates display
- [ ] Multiple filters work together
- [ ] Clear filters resets all filters
- [ ] Pagination works with prev/next
- [ ] Modal opens and closes correctly
- [ ] Apply button submits without errors

### Responsiveness Testing
- [ ] 360px (iPhone SE) - No horizontal scroll
- [ ] 480px (iPhone 12) - Proper layout
- [ ] 768px (iPad) - 2-column grid
- [ ] 1024px (iPad Pro) - 3-column grid
- [ ] 1440px (Desktop) - Full layout

### Accessibility Testing
- [ ] Tab through entire page - all elements reachable
- [ ] Screen reader reads content correctly
- [ ] Color contrast passes WCAG AA
- [ ] Focus indicators visible
- [ ] Error messages announced
- [ ] Loading states announced
- [ ] Modal traps focus properly

### Browser Testing
- [ ] Chrome (Latest)
- [ ] Firefox (Latest)
- [ ] Safari (Latest)
- [ ] Edge (Latest)
- [ ] Mobile browsers (Chrome, Safari iOS)

## 🚀 Deployment

### Option 1: Vercel (Recommended - Easiest)

```bash
# 1. Install Vercel CLI
npm i -g vercel

# 2. Deploy
vercel

# 3. Follow prompts and done!
```

### Option 2: GitHub Pages

```bash
# 1. Create gh-pages branch
git checkout -b gh-pages

# 2. Push to GitHub
git push origin gh-pages

# 3. Enable GitHub Pages in repo settings
# Go to Settings > Pages > Select gh-pages branch

# 4. Access at: https://YOUR_USERNAME.github.io/internship-board
```

### Option 3: Netlify

```bash
# 1. Connect GitHub repo to Netlify
# Go to netlify.com and connect your GitHub account

# 2. Select repository: internship-board

# 3. Build settings:
#    - Build command: (leave empty)
#    - Publish directory: . (current directory)

# 4. Deploy
```

### Option 4: Standard Hosting (Shared Hosting, Bluehost, etc.)

```bash
# 1. Upload files via FTP/SFTP
# 2. Ensure all files are in public_html or www directory
# 3. Access via your domain
```

## 🔒 Security & Performance

### Security Measures
- **XSS Prevention**: HTML sanitization in `sanitizeHTML()` function
- **Input Validation**: Email and URL validation before processing
- **No Sensitive Data**: Logs don't contain passwords or tokens
- **Safe API Calls**: Proper error handling for network requests

### Performance Optimizations
- **Lazy Loading**: Data loaded on demand
- **Pagination**: Only 6 items rendered at a time
- **Debouncing**: Search optimized with input events
- **CSS Animations**: Using transform and opacity for performance
- **No External Dependencies**: Vanilla JS only

## 📝 Code Quality

### JavaScript Principles Applied
- **DRY (Don't Repeat Yourself)**: Reusable functions
- **Single Responsibility**: Each function has one purpose
- **Proper Error Handling**: Try-catch blocks where needed
- **Clear Naming**: Descriptive variable and function names
- **Comments**: Strategic comments for complex logic
- **State Management**: Centralized state object

### CSS Best Practices
- **Mobile-First Approach**: Base styles for mobile, scale up
- **CSS Variables**: Reusable color and spacing tokens
- **Semantic Naming**: BEM-like class naming
- **No Specificity Issues**: Proper cascade management
- **Print Styles**: Optimized for printing

### HTML Best Practices
- **Semantic Elements**: `<header>`, `<main>`, `<section>`, `<article>`
- **ARIA Attributes**: Proper roles and labels
- **Heading Hierarchy**: H1 > H2 > H3 (no skipped levels)
- **Form Accessibility**: Labels associated with inputs
- **Meta Tags**: Proper viewport and charset

## 🐛 Troubleshooting

### Data not loading?
- Ensure `data.json` is in the same directory as `index.html`
- Use a local server (not `file://` protocol)
- Check browser console for errors (F12)

### Styles not applying?
- Ensure `styles.css` is linked in `<head>`
- Check file paths are correct
- Clear browser cache (Ctrl+Shift+Delete)

### JavaScript not working?
- Ensure `script.js` is linked at end of `</body>`
- Check browser console for errors
- Ensure DOM is loaded before script runs

### Mobile layout broken?
- Check viewport meta tag is present
- Verify CSS media queries are correct
- Test in actual mobile device or Chrome DevTools mobile view

## 📚 Learning Resources

- [MDN - Semantic HTML](https://developer.mozilla.org/en-US/docs/Glossary/semantics)
- [MDN - ARIA](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA)
- [CSS-Tricks - A Complete Guide to Grid](https://css-tricks.com/snippets/css/complete-guide-grid/)
- [JavaScript.info](https://javascript.info/)
- [Web Accessibility by Google](https://www.udacity.com/course/web-accessibility--ud891)

## 📋 Submission Checklist

Before submitting, verify:

- [ ] All files committed to GitHub
- [ ] README.md is complete and accurate
- [ ] data.json has at least 12 internships
- [ ] Deployed link works (Vercel/GitHub Pages/Netlify)
- [ ] No console errors (F12 to check)
- [ ] Mobile view (360px) has no horizontal scroll
- [ ] Search functionality works
- [ ] Filters work independently and together
- [ ] Modal opens/closes correctly
- [ ] Keyboard navigation works (Tab, Enter, Escape)
- [ ] Loading state shows briefly
- [ ] Empty state works when filtering
- [ ] Pagination works correctly
- [ ] All ARIA labels are present
- [ ] Color contrast meets WCAG AA
- [ ] Code is commented and clean

## 📞 Support

If you encounter issues:
1. Check the Troubleshooting section above
2. Search existing GitHub issues
3. Create a new issue with detailed description
4. Include browser version and steps to reproduce

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Created as part of the Edvyro Full Stack Development Internship Program.

---

**Happy coding! 🚀**
