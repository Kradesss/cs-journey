# CS Journey - Recitation Guide

This guide helps you explain your website clearly during your recitation.  
The project uses **HTML, CSS, and Vanilla JavaScript** only, so every feature can be explained in simple terms.

---

## 1. Short Project Introduction

> "My project is called **CS Journey**. It is a personal portfolio and blog website that shows who I am as a BS Computer Science student, my academic journey, my OJT experience, and my career goals. I built it using HTML for structure, CSS for design, and simple JavaScript for interactivity."

---

## 2. Folder Structure

```text
cs-journey/
|-- index.html          (Home page)
|-- about.html          (About page)
|-- blog.html           (Blog list page with search/filter)
|-- contact.html        (Contact page)
|-- 404.html            (Custom not-found page)
|-- css/style.css       (All styles)
|-- js/main.js          (All JavaScript)
|-- images/profile/     (Profile photo location)
`-- blog/               (8 individual blog post pages)
```

**How to explain it:**
- Each HTML file is a page.
- `style.css` controls colors, layout, spacing, and responsive design.
- `main.js` controls interactive features.
- The `blog/` folder stores each article as its own HTML page.

---

## 3. The 3 Main Source Files (for recitation)

### `index.html` (structure)
- Contains the header/navigation, hero section, featured posts, skills preview, reflection preview, and footer.
- Uses semantic tags like `<header>`, `<main>`, `<section>`, `<article>`, `<nav>`, and `<footer>`.
- The profile area has an image tag and a `DK` placeholder. JavaScript decides which one to show.

### `css/style.css` (design)
- Uses CSS variables in `:root` for the Royal Purple dark theme.
- Has a `body.light-mode` section that changes the variables for light mode.
- Uses Flexbox and Grid for layout.
- Uses media queries for mobile/tablet/desktop responsiveness.
- Includes styles for the reading progress bar, back-to-top button, blog search/filter, and 404 page.

### `js/main.js` (behavior)
- Runs after the page loads using `DOMContentLoaded`.
- Calls small functions, one for each feature.
- Uses simple JavaScript: `querySelector`, `addEventListener`, `classList`, `localStorage`, and `window.scrollTo`.

---

## 4. How the Main Features Work

### Mobile Menu
- Function: `setupMobileMenu()`
- When the menu button is clicked, it toggles the `open` class on the nav links.
- It also updates `aria-expanded` and the button label (`Open menu` / `Close menu`) for accessibility.

### Dark / Light Mode
- Function: `setupThemeToggle()`
- Default is dark mode.
- Clicking the button toggles `body.light-mode`.
- The choice is saved in `localStorage` with the key `csjourney-theme`.

### Profile Image Fallback
- Function: `setupProfileImageFallback()`
- The image path is stored in `data-src`.
- JavaScript tries to load `images/profile/profile.jpg`.
- If it loads, the photo is shown. If it fails, the DK initials placeholder stays visible.

### Blog Search + Category Filter
- Function: `setupBlogFilter()`
- Category buttons filter by `data-category`.
- The search input checks the post title and description using simple `toLowerCase()` and `indexOf()`.
- Both filters work together.
- If no posts match, a friendly empty-state message is shown.

### Contact Form (Mailto)
- Function: `setupContactForm()`
- Checks that all fields are filled.
- Checks basic email format.
- Builds a `mailto:` link and opens the user's email app.
- It does **not** send messages directly from the website.

### Copy Email
- Function: `setupCopyEmail()`
- Copies `kevindiarota@gmail.com` using the clipboard API.
- Shows a confirmation message only when copy succeeds.
- Uses a fallback method and shows a helpful error if copying fails.

### Reading Progress Bar
- Function: `setupReadingProgress()`
- Runs on article pages that have the progress bar element.
- On scroll, it calculates how much of the page was read and updates the bar width.

### Back to Top Button
- Function: `setupBackToTop()`
- The button appears after scrolling down.
- When clicked, it uses `window.scrollTo({ top: 0, behavior: "smooth" })`.

---

## 5. Responsive Design (Simple Explanation)

- Desktop: navigation links are shown in one row.
- Tablet/mobile: the menu becomes a button and the layout stacks into one column.
- I used media queries at sizes like 1024px, 860px, 700px, and 420px.
- I tested the layout at 360px, 390px, 768px, 1024px, and 1440px.

---

## 6. Accessibility Improvements

- The mobile menu button updates `aria-label` and `aria-expanded`.
- Article pages use one visible page `<h1>` (the page hero title).
- A semantic `<main>` landmark was added to pages.
- Visible keyboard focus styles were added (`:focus-visible`).
- Buttons and links can be used with the keyboard.

---

## 7. Demo Flow (Suggested)

1. Open Home page (show dark mode default).
2. Toggle light/dark mode and refresh to show it stays saved.
3. Resize to mobile width and show the hamburger menu.
4. Open Blog page, use a category filter and search together.
5. Open an article, scroll to show reading progress and back-to-top.
6. Open Contact page, show Send Email and Copy Email.
7. Open `404.html` to show the custom not-found page.

---

## 8. Common Questions and Simple Answers

**Q: Why did you use HTML, CSS, and JavaScript only?**  
A: The project is a static website, so these three are enough. It also makes the code easier to explain and deploy.

**Q: How does dark mode stay after refresh?**  
A: JavaScript saves the selected theme in `localStorage` and loads it when the page opens.

**Q: How does search work with the filter?**  
A: The code checks two things for each card: the selected category and the search text. A card is shown only if both match.

**Q: Does the contact form really send a message?**  
A: No. It opens the user's email app using a `mailto:` link. The user still sends the email from their own email app.

**Q: What happens if there is no profile picture?**  
A: The page shows my `DK` initials placeholder. When `profile.jpg` is added to `images/profile/`, the photo will appear.

**Q: Why is there a 404 page?**  
A: It gives users a friendly message and buttons to go back home or to the blog if they open a wrong link.

---

## 9. Short Closing

> "CS Journey shows my growth as a Computer Science student. It combines my academic reflections, OJT experience, and career goals in one simple website that I can explain, improve, and deploy."
