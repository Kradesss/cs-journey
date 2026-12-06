# Testing Checklist

Use this checklist to test the CS Journey website before submission or deployment.

## 1. Quick Setup Test

- [ ] Open the project folder and confirm all main files exist (`index.html`, `about.html`, `blog.html`, `contact.html`)
- [ ] Open `index.html` in a browser (or use VS Code Live Server)
- [ ] Confirm no missing-file errors appear for CSS/JS on the Home page

## 2. Navigation Tests

### Desktop
- [ ] Click **Home** from every page
- [ ] Click **About** from every page
- [ ] Click **Blog** from every page
- [ ] Click **Contact** from every page
- [ ] Confirm the active page is highlighted in the navigation
- [ ] Confirm the header stays visible when scrolling (sticky header)

### Mobile (resize browser to phone width)
- [ ] Confirm the **Menu** button appears
- [ ] Tap **Menu** to open navigation links
- [ ] Tap **Menu/Close** to hide navigation links
- [ ] Tap a nav link and confirm the menu closes
- [ ] Confirm text and buttons do not overflow off the screen

## 3. Dark / Light Mode Tests

- [ ] Confirm the site loads in **dark mode by default** (first visit / cleared storage)
- [ ] Click the theme toggle button to switch to light mode
- [ ] Confirm colors change correctly (background, text, cards, header)
- [ ] Refresh the page and confirm the selected mode stays the same
- [ ] Navigate to another page and confirm the mode stays the same
- [ ] Switch back to dark mode and confirm it works

## 4. Home Page Tests

- [ ] Hero section displays name, title, intro, and buttons
- [ ] "Read My Journey" button goes to `blog.html`
- [ ] "About Me" button goes to `about.html`
- [ ] Profile card shows DK placeholder (or photo if `profile.jpg` exists)
- [ ] Featured academic cards display correctly
- [ ] Featured OJT cards display correctly
- [ ] "Read the Reflection" button goes to the final reflection post
- [ ] Footer links work (GitHub and email)

## 5. About Page Tests

- [ ] Profile card displays correctly (photo or DK placeholder)
- [ ] Personal details are correct (name, school, course, year, email, GitHub)
- [ ] GitHub link opens the correct profile
- [ ] Email link opens the mail app
- [ ] Skills section displays HTML, CSS, Python, Java
- [ ] Career goals section displays clearly
- [ ] Timeline shows 4 years
- [ ] Featured Projects section shows 4 project/experience cards
- [ ] No broken images appear

## 6. Blog Page Tests

- [ ] All 8 posts appear when "All Posts" is selected
- [ ] Click **Academic** filter: only academic posts show
- [ ] Click **OJT Experience** filter: only OJT posts show
- [ ] Click **Reflection** filter: only reflection post shows
- [ ] Click **All Posts** again: all posts return
- [ ] Every "Read Article" link opens the correct post

## 7. Blog Post Tests (check each post)

Posts to test:
- [ ] `blog/first-year-foundations.html`
- [ ] `blog/second-year-growth.html`
- [ ] `blog/third-year-challenges.html`
- [ ] `blog/fourth-year-future-goals.html`
- [ ] `blog/ojt-experience.html`
- [ ] `blog/ojt-learning.html`
- [ ] `blog/ojt-reflection.html`
- [ ] `blog/college-ending.html`

For each post, confirm:
- [ ] Page loads correctly
- [ ] Cover art displays (no broken image)
- [ ] Title, subtitle, and content are readable
- [ ] "Back to Blog" / previous / next buttons work
- [ ] Sidebar links work
- [ ] Footer links work
- [ ] Dark/light mode works on the post page

## 8. Contact Page Tests

- [ ] Email link opens mail app to `kevindiarota@gmail.com`
- [ ] GitHub link opens `https://github.com/Kradesss`
- [ ] Form shows an error if fields are empty
- [ ] Filling all fields and clicking "Send Message" opens the email app (mailto)
- [ ] The mailto draft includes name, email, subject, and message
- [ ] Form note explains that no data is stored on a server

## 9. Profile Image Fallback Test

- [ ] With no `images/profile/profile.jpg` file: DK initials placeholder is visible
- [ ] No broken image icon appears
- [ ] Add `images/profile/profile.jpg` and refresh: photo appears
- [ ] Placeholder is hidden when the photo loads successfully

## 10. Responsive Design Tests

Test these screen sizes (use browser DevTools):

- [ ] Mobile (375px wide)
- [ ] Tablet (768px wide)
- [ ] Laptop/Desktop (1280px+ wide)

Check:
- [ ] No horizontal scrolling
- [ ] Text is readable
- [ ] Buttons are tappable/clickable
- [ ] Cards stack properly on small screens
- [ ] Images/covers scale correctly
- [ ] Footer layout adjusts properly

## 11. Content Accuracy Test

- [ ] Name is correct everywhere: **Dan Kerubin A. Diarota**
- [ ] School/course/year are correct
- [ ] GitHub and email links are correct
- [ ] OJT company, dates, and 504 hours are correct
- [ ] Thesis title is correct
- [ ] No fake screenshots, metrics, or claims

## 12. Final Pre-Deployment Test

- [ ] All links work (no 404s for internal pages)
- [ ] Console has no major errors (F12 > Console)
- [ ] README.md is updated
- [ ] CONTENT_CHECKLIST.md reviewed
- [ ] Profile photo added (or DK placeholder accepted)
- [ ] Project is ready to push to GitHub / deploy to Vercel
