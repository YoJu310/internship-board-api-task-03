# Testing & Accessibility Guide

## 🧪 FUNCTIONALITY TESTING

### Test 1: Search Functionality

**Steps:**
1. Open the application in browser
2. Type "Frontend" in search box
3. **Expected**: Only cards with "Frontend" in title/description show
4. Type "TechCorp" in search box
5. **Expected**: Only TechCorp internship shows
6. Delete search text
7. **Expected**: All internships show again

**Test Cases:**
```
Search Term    | Expected Results
"Frontend"     | 2-3 internship cards
"Data"         | 3-4 internship cards
"Remote"       | 0 results (search doesn't check mode)
"TechCorp"     | 1 result
"xyz123"       | Empty state message
```

---

### Test 2: Domain Filter

**Steps:**
1. Click "Filter by domain" dropdown
2. Select "Frontend Development"
3. **Expected**: Only Frontend Development internships show
4. Select different domain
5. **Expected**: Different results
6. Select "All Domains"
7. **Expected**: All internships show again

**Test Cases:**
```
Domain Selected           | Minimum Cards Expected
Full Stack Development    | 3
Frontend Development      | 2
Backend Development       | 2
Data Science             | 1
All Domains              | 12
```

---

### Test 3: Mode Filter

**Steps:**
1. Click "Filter by work mode" dropdown
2. Select "Remote"
3. **Expected**: Only Remote internships show
4. Select "On-site"
5. **Expected**: Only On-site internships show
6. Select "Hybrid"
7. **Expected**: Only Hybrid internships show

**Test Cases:**
```
Mode Selected  | Cards Expected
Remote        | 5-6
On-site       | 3-4
Hybrid        | 2-3
All Modes     | 12
```

---

### Test 4: Combined Filters

**Steps:**
1. Select Domain: "Full Stack Development"
2. Select Mode: "Remote"
3. **Expected**: Only Remote Full Stack internships (should be 1-2)
4. Type in search: "Developer"
5. **Expected**: Filters + search both applied
6. Click "Clear Filters"
7. **Expected**: All filters reset, all internships show

---

### Test 5: Pagination

**Steps:**
1. First page loads with 6 internships
2. Click "Next →" button
3. **Expected**: Page 2 shows different 6 internships
4. **Expected**: "Previous" button is enabled
5. Page info shows "Page 2 of 2"
6. Click "Previous" button
7. **Expected**: Back to Page 1
8. **Expected**: "Previous" button disabled

**Expected Behavior:**
- Page 1: Shows internships 1-6
- Page 2: Shows internships 7-12
- "Previous" disabled on page 1
- "Next" disabled on page 2

---

### Test 6: Modal Dialog

**Steps:**
1. Click any internship card
2. **Expected**: Modal opens with internship details
3. **Expected**: Modal title = internship title
4. **Expected**: Modal shows: Company, Domain, Mode, Location, Stipend, Duration, Description, Skills
5. Click "Apply Now" button
6. **Expected**: Alert shows "Application submitted"
7. **Expected**: Modal closes
8. Click card again
9. **Expected**: Modal opens again

---

### Test 7: Modal Close Options

**Steps:**
1. Open any internship card
2. Try pressing "Escape" key
3. **Expected**: Modal closes
4. Open card again
5. Click the "×" close button
6. **Expected**: Modal closes
7. Open card again
8. Click outside modal (on backdrop)
9. **Expected**: Modal closes
10. Open card again
11. Click "Close" button
12. **Expected**: Modal closes

---

### Test 8: Error & Loading States

**Steps:**
1. Open DevTools (F12)
2. Go to Network tab
3. Reload page (F5)
4. **Expected**: Loading state shows for 1-2 seconds
5. **Expected**: Spinner animation visible
6. **Expected**: Text says "Loading internships..."
7. **Expected**: After loading, cards appear

**To test error state:**
1. Rename data.json to data.json.bak
2. Reload page
3. **Expected**: Error state displays
4. **Expected**: Error icon and message show
5. **Expected**: "Retry" button is visible
6. Restore data.json to original name
7. Click "Retry" button
8. **Expected**: Internships load successfully

---

### Test 9: Empty State

**Steps:**
1. Type random search: "xyzabc123notfound"
2. **Expected**: Empty state displays
3. **Expected**: Icon and message show
4. **Expected**: No cards visible
5. Clear search
6. **Expected**: Cards reappear

---

## 📱 RESPONSIVE TESTING

### Mobile Testing (360px width)

**Using Chrome DevTools:**
1. Press F12 to open DevTools
2. Click device toggle icon (or Ctrl+Shift+M)
3. Set device width to 360px
4. Reload page

**Check List:**
- [ ] No horizontal scrollbar
- [ ] Header fits nicely
- [ ] Search input full width
- [ ] Filters stacked vertically
- [ ] Cards display in 1 column
- [ ] Modal doesn't overflow screen
- [ ] All buttons clickable (44px min height)
- [ ] Text readable (no zooming needed)
- [ ] Touch targets have proper spacing

**Common Issues:**
```
Issue                  | Solution
Text overflows        | Use word-break: break-word
Buttons too small     | Min height 44px for touch
Horizontal scroll     | Check 100vw usage
Modal too wide        | Set max-width: 90vw
Images not scaling    | Use max-width: 100%
```

---

### Tablet Testing (768px width)

**Steps:**
1. Set DevTools to 768px width
2. Check layout changes to 2-column grid
3. Verify filters are arranged horizontally
4. Ensure proper spacing

**Checklist:**
- [ ] 2 columns of internship cards
- [ ] Filters in single row
- [ ] Proper spacing between elements
- [ ] Modal readable on tablet
- [ ] All interactive elements work

---

### Desktop Testing (1024px+ width)

**Steps:**
1. Set DevTools to 1200px or maximize window
2. Check layout changes to 3-column grid
3. Verify full layout is utilized

**Checklist:**
- [ ] 3 columns of internship cards
- [ ] Proper spacing
- [ ] No excessive whitespace
- [ ] Hover effects work
- [ ] All features functional

---

### Real Device Testing

**iPhone (360-390px):**
```bash
# Using ngrok for local testing
npm install -g ngrok
ngrok http 8000
# Share ngrok URL with phone
```

**iPad (768px):**
1. Open on actual iPad
2. Verify 2-column layout
3. Test touch interactions

**Desktop:**
1. Test on 1440p monitor
2. Test on 2560p monitor (ultra-wide)
3. Check at 1024px minimum

---

## ♿ ACCESSIBILITY TESTING

### 1. Keyboard Navigation Test

**Steps:**
1. Close DevTools
2. Press Tab repeatedly
3. **Expected**: Focus moves through:
   - Search input
   - Domain filter
   - Mode filter
   - Clear Filters button
   - First card
   - Next cards
   - Next/Previous buttons
4. For each card, press Enter or Space
5. **Expected**: Modal opens
6. **Expected**: Focus moves to modal title
7. Press Escape
8. **Expected**: Modal closes
9. **Expected**: Focus returns to card

**Full Keyboard Navigation:**
```
Tab                 → Move to next element
Shift + Tab         → Move to previous element
Enter / Space       → Activate button or card
Escape              → Close modal
Arrow Keys          → (Optional) Navigate between cards
```

---

### 2. Screen Reader Testing

**Windows (NVDA - Free):**
```bash
# Download from: https://www.nvaccess.org/

# After installation:
1. Open application in Firefox
2. Start NVDA
3. NVDA reads page content
4. Navigate with arrow keys
5. Listen for form labels, button text
```

**Mac (VoiceOver - Built-in):**
```bash
# Enable: System Preferences → Accessibility → VoiceOver
# Or: Cmd + F5

# Test:
1. Open Safari
2. Enable VoiceOver (Cmd + F5)
3. VO + Right Arrow to navigate
4. Listen for content descriptions
```

**Test Checklist:**
- [ ] Page title announced: "Internship Board"
- [ ] Headings announced correctly
- [ ] Form labels read with inputs
- [ ] Buttons have descriptive text
- [ ] Images/icons have alt text or ARIA labels
- [ ] Error messages announced
- [ ] Loading state announced
- [ ] Modal announced as dialog

---

### 3. Color Contrast Test

**Online Tool:** [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)

**Test All Color Combinations:**
```
Element              | Foreground | Background | Ratio  | WCAG AA
Body text            | #1f2937    | #ffffff    | 13.6:1 | ✅ PASS
Button text          | #ffffff    | #7c3aed    | 5.4:1  | ✅ PASS
Secondary text       | #6b7280    | #ffffff    | 6.5:1  | ✅ PASS
Error text           | #dc2626    | #ffffff    | 7.0:1  | ✅ PASS
Success text         | #16a34a    | #ffffff    | 4.6:1  | ✅ PASS
Tag background       | #7c3aed    | #f3f4f6    | 3.2:1  | ❌ FAIL (review)
```

---

### 4. Focus Indicator Test

**Steps:**
1. Press Tab multiple times
2. **Expected**: Clear focus outline visible
3. **Expected**: Focus outline is at least 3px
4. **Expected**: Contrast ratio ≥ 3:1 with background

**Check:**
- [ ] Focus outline visible
- [ ] Focus outline color contrasts with background
- [ ] Focus outline on all interactive elements
- [ ] Focus outline not removed (no outline: none)

---

### 5. Zoom Test

**Steps:**
1. Press Ctrl + Plus (+) to zoom in
2. Zoom to 200%
3. **Expected**: Layout still readable
4. **Expected**: No horizontal scroll at 200%
5. **Expected**: Text still clear
6. **Expected**: All buttons still clickable
7. Reset zoom: Ctrl + 0

---

### 6. Motion & Animation Test

**For users with vestibular disorders:**
1. Check if animations can be disabled
2. Respect `prefers-reduced-motion` media query

**Add to CSS:**
```css
@media (prefers-reduced-motion: reduce) {
    * {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
    }
}
```

---

## 🔐 SECURITY TESTING

### Input Validation Test

**Test Email Validation:**
```
Input              | Expected Result
"test@email.com"   | ✅ Valid
"test.email@co.uk" | ✅ Valid
"test"             | ❌ Invalid
"@example.com"     | ❌ Invalid
"test@"            | ❌ Invalid
```

**Test URL Validation:**
```
Input                          | Expected Result
"https://example.com"          | ✅ Valid
"http://example.com"           | ✅ Valid
"example.com"                  | ❌ Invalid
"not a url"                    | ❌ Invalid
"ftp://example.com"            | ✅ Valid
```

---

### XSS Prevention Test

**Steps:**
1. Try entering in search: `<script>alert('XSS')</script>`
2. **Expected**: No alert
3. **Expected**: Text rendered as plain text
4. Try entering: `<img src=x onerror="alert('XSS')">`
5. **Expected**: No alert
6. **Expected**: Text rendered safely

---

## 📋 ACCEPTANCE CRITERIA CHECKLIST

Use this checklist for final verification:

```
REQUIREMENT                           | Status | Notes
========================================================================
Semantic HTML with proper structure   | ✅ ❌  |
Responsive CSS (no framework)         | ✅ ❌  |
Mobile (360px) without horizontal scroll | ✅ ❌ |
DOM rendering from JSON data          | ✅ ❌  |
Search functionality                  | ✅ ❌  |
Domain filter                         | ✅ ❌  |
Mode filter                           | ✅ ❌  |
Combined filters work together        | ✅ ❌  |
Pagination (6 items/page)             | ✅ ❌  |
Loading state (spinner)               | ✅ ❌  |
Empty state (no results)              | ✅ ❌  |
Error state with retry                | ✅ ❌  |
Modal for internship details          | ✅ ❌  |
Keyboard navigation                   | ✅ ❌  |
ARIA labels on all inputs             | ✅ ❌  |
Form validation (email, URL)          | ✅ ❌  |
No console errors                     | ✅ ❌  |
Tested on Chrome                      | ✅ ❌  |
Tested on Firefox                     | ✅ ❌  |
Tested on Safari                      | ✅ ❌  |
Tested on mobile device               | ✅ ❌  |
README complete                       | ✅ ❌  |
Deployed live URL working             | ✅ ❌  |
GitHub repository public              | ✅ ❌  |
Clean commit history                  | ✅ ❌  |
```

---

## 🎯 PERFORMANCE TESTING

### Lighthouse Score

**Using Chrome DevTools:**
1. Press F12
2. Click "Lighthouse" tab
3. Select "Generate report"
4. **Target Scores:**
   - Performance: 90+
   - Accessibility: 95+
   - Best Practices: 90+
   - SEO: 90+

**If scores are low:**
- Check for render-blocking resources
- Optimize image sizes
- Minimize CSS/JS
- Remove unused code

---

## 📊 BROWSER COMPATIBILITY

**Tested Versions:**
- Chrome 90+ ✅
- Firefox 88+ ✅
- Safari 14+ ✅
- Edge 90+ ✅
- iOS Safari 14+ ✅
- Chrome Mobile 90+ ✅

**Known Issues:**
```
Browser     | Issue              | Workaround
=============================================================
IE 11       | Not supported      | Use modern browser
Old Android | Flexbox may differ | Test on actual device
```

---

## 🚀 FINAL TESTING BEFORE SUBMISSION

```bash
# 1. Run local server
python -m http.server 8000

# 2. Full keyboard test
# - Tab through entire page
# - Verify all elements reachable
# - Test all interactions

# 3. Zoom test
# - Zoom to 200%
# - Check readability

# 4. Mobile test
# - Test on actual phone
# - Check touch interactions

# 5. Lighthouse
# - Run Lighthouse audit
# - Target: 90+ on all metrics

# 6. Browser test
# - Test on Chrome, Firefox, Safari
# - Note any issues

# 7. Code review
# - No console errors
# - No warnings
# - Clean code

# 8. Git verification
# - All files committed
# - Good commit messages
# - Ready for deployment
```

---

## ✅ SIGN-OFF CHECKLIST

Before submitting, confirm:

- [ ] All tests pass
- [ ] No console errors
- [ ] Responsive on all devices
- [ ] Keyboard navigation works
- [ ] Accessibility verified
- [ ] GitHub repo public
- [ ] Live URL accessible
- [ ] README complete
- [ ] Code clean and documented

**You're ready to submit! 🎉**

