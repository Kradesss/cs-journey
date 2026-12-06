# CS Journey - Recitation Guide

This guide will help you explain your website clearly during your recitation.  
The project was built using **HTML, CSS, and Vanilla JavaScript** only, so you can explain it without advanced concepts.

---

## 1. Project Summary (Short Introduction)

You can start like this:

> “My project is called **CS Journey**. It is a personal portfolio and blog website that presents my background as a BS Computer Science student, my academic journey, my OJT experience, and my career goals. I built it using HTML for structure, CSS for design, and simple JavaScript for interactivity.”

---

## 2. Folder Structure

```text
cs-journey/
├── index.html          (Home page)
├── about.html          (About page)
├── blog.html           (Blog list page)
├── contact.html        (Contact page)
├── css/style.css       (All styles)
├── js/main.js          (All JavaScript)
├── images/profile/     (Profile photo location)
└── blog/               (Individual blog post pages)
```

**How to explain it:**
- HTML files contain the content and structure of each page.
- `style.css` controls the design (colors, layout, spacing, responsiveness).
- `main.js` controls interactive behavior (menu, dark mode, filter, form).
- The `blog` folder contains separate pages for each article.

---

## 3. How the Website Works

### HTML (Structure)
- Each page has the same main parts: **header/navigation**, **main content**, and **footer**.
- This makes the website consistent and easy to navigate.
- Semantic tags like `<header>`, `<section>`, `<article>`, `<nav>`, and `<footer>` were used to organize the content clearly.

### CSS (Design)
- The design uses a **Royal Purple** theme.
- **Dark mode is the default**.
- Light mode works by adding a `light-mode` class to the `<body>`.
- CSS variables (`:root`) store colors like background, text, and primary color. This makes theme switching easy.
- The layout uses **Flexbox** and **CSS Grid** for alignment and responsive sections.
- Media queries adjust the layout for tablets and mobile phones.

### JavaScript (Interactivity)
The JavaScript is simple and divided into functions:

1. `setupMobileMenu()`  
   - Shows/hides the navigation menu on small screens.

2. `setupThemeToggle()`  
   - Switches between dark and light mode.
   - Saves the user’s choice in `localStorage` so it stays after refresh.

3. `setupProfileImageFallback()`  
   - Checks if `images/profile/profile.jpg` exists.
   - If it exists, the photo is shown.
   - If not, the **DK** initials placeholder is shown (no broken image).

4. `setupBlogFilter()`  
   - Filters blog posts by category (All, Academic, OJT, Reflection).

5. `setupContactForm()`  
   - Validates the form and opens the user’s email app using a `mailto:` link.

---

## 4. Page-by-Page Explanation

### Home (`index.html`)
- Introduces me (Dan Kerubin A. Diarota) and the purpose of CS Journey.
- Includes a hero section, featured academic posts, OJT highlights, skills preview, and a final reflection preview.
- Buttons link to the Blog and About pages.

### About (`about.html`)
- Contains my personal information, skills, career goals, and academic timeline.
- Includes a Featured Projects section with 4 real experiences:
  1. AI-Assisted Hybrid Work Task Management System (thesis)
  2. Daily Time Record System (OJT)
  3. Inventory System (OJT)
  4. Fragranza Olio Website (OJT)

### Blog (`blog.html`)
- Displays all 8 blog posts.
- Has filter buttons to show specific categories.
- Each card links to a full article page.

### Contact (`contact.html`)
- Shows my email, GitHub, and school details.
- Includes a contact form that opens an email draft (mailto).

### Blog Post Pages (`blog/*.html`)
- Each post uses the same article layout for consistency.
- Includes a cover art banner, article content, takeaway box, and previous/next navigation.

---

## 5. Key Features to Demonstrate

During the demo, show these:

1. **Dark/Light mode toggle** (and refresh to show it is saved)
2. **Responsive design** (resize browser or use mobile view)
3. **Mobile menu** (on small screen)
4. **Blog filter** (Academic / OJT / Reflection)
5. **Profile placeholder** (DK initials when no photo is added)
6. **Contact form mailto** (opens email app)
7. **Blog navigation** (open a post and use next/previous links)

---

## 6. Common Questions and Simple Answers

**Q: Why did you use HTML, CSS, and JavaScript only?**  
A: Because the project requirements focused on a simple, understandable static website. This also makes it easy to explain and deploy for free.

**Q: How does dark mode work?**  
A: The button toggles a `light-mode` class on the body. CSS variables change the colors, and JavaScript saves the choice in `localStorage`.

**Q: What happens if there is no profile picture?**  
A: The website displays a DK initials placeholder. When `images/profile/profile.jpg` is added, the image automatically replaces the placeholder.

**Q: How does the blog filter work?**  
A: Each button has a category value. JavaScript checks each blog card’s category and shows or hides it based on the selected filter.

**Q: Does the contact form save data to a database?**  
A: No. It uses `mailto:` to open the user’s email app with the message prepared. There is no backend server.

**Q: Where did you get the images?**  
A: I used original CSS-based decorative cover art so there are no broken images. I can add my real profile photo later.

**Q: How can you deploy this?**  
A: I can push it to GitHub and deploy it on Vercel as a static site (no build command needed).

---

## 7. How to Edit the Website (Simple)

- To change text: open the corresponding `.html` file and edit the content.
- To change colors/design: edit `css/style.css` (colors are in the `:root` variables).
- To change interactive behavior: edit `js/main.js`.
- To add profile photo: place `profile.jpg` in `images/profile/`.

---

## 8. Short Closing Statement

You can end with:

> “CS Journey represents my growth as a Computer Science student. It shows what I learned in school, what I experienced during my OJT, and the direction I want to take as a future web or game developer.”
