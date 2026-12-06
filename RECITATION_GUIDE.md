# CS Journey - Recitation Guide

This guide helps you explain the project clearly during recitation.
The website is built with **HTML, CSS, and Vanilla JavaScript only**.

## 1. Short Project Introduction (30 seconds)

"Good day. My project is called **CS Journey**. It is a personal portfolio and blog website that presents who I am as a BS Computer Science student, my academic journey, my OJT experience, and my career goals. I built it using plain HTML for structure, CSS for design, and Vanilla JavaScript for interactivity. The design uses a Royal Purple theme, and I kept the layout simple, responsive, and easy to maintain."

## 2. Actual File Structure

```text
cs-journey/
|-- index.html
|-- about.html
|-- blog.html
|-- contact.html
|-- 404.html
|-- css/
|   `-- style.css
|-- js/
|   `-- main.js
|-- images/
|   `-- profile/
|       `-- profile.jpg   (add this later)
`-- blog/
    |-- first-year-foundations.html
    |-- second-year-growth.html
    |-- third-year-challenges.html
    |-- fourth-year-future-goals.html
    |-- ojt-experience.html
    |-- ojt-learning.html
    |-- ojt-reflection.html
    `-- college-ending.html
```

How to explain it:
- The main HTML files are the pages of the website.
- `css/style.css` controls the whole visual design.
- `js/main.js` controls all interactive features.
- The `blog/` folder contains separate HTML files for each article.
- The profile image has a prepared folder: `images/profile/profile.jpg`.

## 3. How the Website Works

### HTML (structure)
- Each page uses the same main parts: header/navigation, `<main>` content, and footer.
- I used semantic tags like `<header>`, `<main>`, `<section>`, `<article>`, `<nav>`, and `<footer>`.
- The blog has one listing page (`blog.html`) and 8 separate article pages.

### CSS (design)
- The site uses a Royal Purple theme.
- Dark mode is the default.
- Light mode works by adding the `light-mode` class to `<body>`.
- CSS variables in `:root` store colors and common values, so theme changes are easy.
- Layout uses Flexbox and CSS Grid.
- Media queries make the site responsive for mobile, tablet, and desktop.

### JavaScript (interactivity)
All JavaScript is in `js/main.js` and runs after `DOMContentLoaded`.
The main functions are:
1. `setupMobileMenu()` - opens/closes the mobile menu and updates `aria-label`/`aria-expanded`.
2. `setupThemeToggle()` - switches dark/light mode and saves the choice in `localStorage`.
3. `setupProfileImageFallback()` - shows `profile.jpg` when available, otherwise keeps the DK initials placeholder.
4. `setupBlogFilter()` - makes blog search and category filter work together.
5. `setupContactForm()` - validates the form and opens a mailto draft.
6. `setupCopyEmail()` - copies the email address and shows a success/error message.
7. `setupReadingProgress()` - updates the article progress bar while scrolling.
8. `setupBackToTop()` - shows a back-to-top button after scrolling and scrolls smoothly to the top.

## 4. Page-by-Page Explanation

### Home (`index.html`)
- Hero section introduces me and the purpose of CS Journey.
- Shows featured academic posts, OJT highlights, skills preview, and reflection preview.
- Uses the DK placeholder until a real profile photo is added.

### About (`about.html`)
- Contains my personal information, skills, career goals, and academic timeline.
- Includes featured projects/experiences (thesis and OJT-related work).
- Uses the same profile placeholder logic.

### Blog (`blog.html`)
- Shows all 8 blog posts.
- Has a search input and category filter buttons.
- Search checks the post title and description using simple JavaScript string matching.
- Shows a friendly "No posts found" message when nothing matches.

### Contact (`contact.html`)
- Shows my email, GitHub, and school.
- Has a `Send Email` mailto button and a `Copy Email` button.
- The form validates input and opens the user's email app with a prepared draft.
- It does not send data to a server and does not show a fake "message sent" confirmation.

### Article pages (`blog/*.html`)
- Each article is a separate HTML file.
- Each article has a reading progress bar at the top.
- The layout includes article content, a takeaway box, sidebar links, and previous/next navigation.

### 404 (`404.html`)
- A simple custom not-found page with buttons to go Home or browse the Blog.
- Useful for static hosting.

## 5. Key Features to Demonstrate

1. Dark/light mode toggle (refresh to show it is saved).
2. Mobile menu open/close.
3. Blog search + category filter working together.
4. "No posts found" empty state.
5. Open an article and show the reading progress bar.
6. Back-to-top button after scrolling.
7. Contact page: Copy Email and mailto form draft.
8. Profile placeholder (DK) and explain where to put `profile.jpg`.
9. Responsive layout (mobile and desktop).

## 6. 5-8 Minute Presentation Script (with timestamps)

### 0:00 - 0:30 | Introduction
"Good day everyone. My name is Dan Kerubin A. Diarota, and this is my project called CS Journey. CS Journey is a personal portfolio and blog website where I share my background as a BS Computer Science student, my academic journey, my OJT experience, and my career goals. I built this project using only HTML, CSS, and Vanilla JavaScript."

### 0:30 - 1:15 | Project Purpose and Pages
"The goal of this website is to present my growth in a clear and professional way. It has five main pages: Home, About, Blog, Contact, and a custom 404 page. The blog also has eight separate article pages. I used separate HTML files because it is simple, easy to understand, and easy to deploy as a static website."

### 1:15 - 2:15 | HTML Structure (`index.html`)
"In `index.html`, I used semantic HTML. At the top, there is a header with the logo and navigation. The main content is inside a `main` tag, which helps accessibility. The hero section introduces my name, course, and the purpose of the website. I also used sections for featured academic posts, OJT highlights, an about preview, and a final reflection preview. The footer contains navigation links and contact links. I used the same header and footer pattern across pages so the website feels consistent."

### 2:15 - 3:15 | CSS Design (`style.css`)
"In `style.css`, I organized the code into sections like variables, base styles, buttons, navigation, hero, cards, article page, contact page, and responsive rules. I used CSS variables in `:root` for the Royal Purple theme colors. Dark mode is the default. When light mode is active, the `body` gets a `light-mode` class and the variable values change. For layout, I used Flexbox and Grid. For responsiveness, I used media queries so the site works on mobile, tablet, and desktop. I also added visible `:focus-visible` styles for keyboard accessibility."

### 3:15 - 4:30 | JavaScript Interactivity (`main.js`)
"In `main.js`, I used simple functions so the code is easy to explain. The `setupMobileMenu()` function opens and closes the mobile navigation and updates ARIA labels. The `setupThemeToggle()` function switches dark and light mode and saves the selected theme in `localStorage`. The `setupProfileImageFallback()` function handles my profile photo. If `images/profile/profile.jpg` exists, it shows the image; if not, it keeps the DK initials placeholder.

For the blog, `setupBlogFilter()` combines search and category filtering. It reads the selected category and the search text, then checks each card title and description. If a card matches both, it stays visible. If no cards match, it shows a friendly empty-state message.

For the contact page, `setupCopyEmail()` copies my email address using the clipboard API, with a fallback method. `setupContactForm()` validates the name, email, subject, and message, then opens a mailto draft in the user's email app. It does not fake a sent message because there is no backend.

For article pages, `setupReadingProgress()` calculates scroll progress and updates the width of the progress bar. `setupBackToTop()` shows a button after scrolling down and uses smooth scrolling to go back to the top."

### 4:30 - 5:15 | Accessibility and Responsive Design
"I also improved accessibility. The menu button changes its label from 'Open menu' to 'Close menu', and it keeps `aria-expanded` updated. The pages use semantic landmarks like `main`. I kept keyboard focus visible so users can see where they are when tabbing. For responsiveness, I tested the layout on small and large screen sizes, including mobile widths like 360px and 390px."

### 5:15 - 6:00 | Content and OJT/CS Connection
"The content is based on my real information. My name is Dan Kerubin A. Diarota, I study BS Computer Science at AISAT Dasmariñas, and my career goals are to become a web developer or game developer. The blog includes academic reflections and OJT reflections from my 500-hour required training at Fragranza Olio in the IT Department. I also kept unverified details in a checklist so I do not claim something as final if it still needs confirmation."

### 6:00 - 6:45 | Testing and Deployment Readiness
"I tested the website using a local HTTP server and browser checks. I checked navigation, blog search and filtering, dark mode persistence, mobile layout, article progress bar, back-to-top button, copy email, contact form behavior, and the 404 page. The project is ready for static deployment on Vercel, but I have not deployed it yet because I need final approval first."

### 6:45 - 7:15 | Closing
"To close, CS Journey represents my growth as a Computer Science student. It shows my skills in HTML, CSS, and JavaScript, and it also shows my learning experiences from school and OJT. Thank you, and I am ready for your questions."

## 7. Caption-Ready Transcript (Short Version)

[0:00] Hello, I am Dan Kerubin A. Diarota, and this is CS Journey, my personal portfolio and blog website.
[0:15] I built it using plain HTML, CSS, and Vanilla JavaScript.
[0:30] The website has Home, About, Blog, Contact, and a custom 404 page.
[0:45] The blog contains eight separate article pages about my academic journey and OJT experience.
[1:00] In HTML, I used semantic tags like header, main, section, article, and footer.
[1:20] In CSS, I used a Royal Purple theme, CSS variables, Flexbox, Grid, and media queries for responsive design.
[1:45] In JavaScript, I created simple functions for the mobile menu, dark mode, blog search and filter, copy email, contact form, reading progress, and back-to-top button.
[2:15] The blog search and category filter work together, and the site shows a message when no posts are found.
[2:35] The contact page can copy my email and open a mailto draft, but it does not fake message sending.
[2:55] The article pages have a reading progress bar, and the site has a back-to-top button.
[3:10] I also added accessibility improvements like ARIA labels and visible keyboard focus.
[3:30] This project reflects my CS journey, my OJT learning, and my goal to become a web or game developer.
[3:45] Thank you for watching.

## 8. Possible Instructor Questions and Simple Answers

**Q: Why did you use separate HTML files for blog posts?**  
A: Because it is simple, beginner-friendly, and works well for static hosting. Each article is easy to edit.

**Q: How does dark mode work?**  
A: JavaScript toggles the `light-mode` class on the body. CSS variables change the colors. The choice is saved in `localStorage`.

**Q: How does blog search work?**  
A: JavaScript reads the search text, converts it to lowercase, and checks if it appears in the title or description of each post.

**Q: How do search and filter work together?**  
A: A post is shown only if it matches the selected category and also matches the search text.

**Q: How does the copy email button work?**  
A: It uses `navigator.clipboard.writeText()` to copy the email. If that fails, it uses a fallback copy method.

**Q: Does the contact form send data to a database?**  
A: No. It uses `mailto:` to open the user's email app with a prepared draft.

**Q: How does the reading progress bar work?**  
A: JavaScript checks how far the page was scrolled and sets the width of the bar as a percentage.

**Q: What happens if there is no profile picture?**  
A: The page shows the DK initials placeholder. When `images/profile/profile.jpg` is added, the image will be used.

**Q: How is the site responsive?**  
A: I used flexible layouts with Grid/Flexbox and media queries that adjust the layout on smaller screens.

**Q: What did you improve in accessibility?**  
A: I added a proper main landmark, improved menu ARIA labels, kept visible focus styles, and removed duplicate article H1 headings.

## 9. How to Replace the Profile Picture

1. Prepare a square photo (recommended 500x500).
2. Name it `profile.jpg`.
3. Place it in `images/profile/profile.jpg`.
4. Refresh the website.
