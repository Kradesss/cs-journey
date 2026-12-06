# CS Journey

A personal portfolio and blog website by **Dan Kerubin A. Diarota**, a fourth-year BS Computer Science student at **AISAT Dasmariñas**.

This project documents my academic journey, On-the-Job Training (OJT) experience, and growth as an aspiring web or game developer.

## Project Purpose

**CS Journey** was built as a personal portfolio blog to:

- Introduce who I am as a Computer Science student
- Share reflections from my college journey
- Document my OJT experience at Fragranza Olio / P.C.M. Cosmetic Products Trading
- Present my skills, interests, and career goals
- Provide a simple, professional online presence

## Features

- Royal purple theme with **dark mode as default**
- Light mode toggle (saved using `localStorage`)
- Responsive design for desktop, tablet, and mobile
- Sticky navigation with mobile menu (accessible open/close labels)
- Semantic `main` landmarks and visible keyboard focus indicators
- Home page with hero, featured posts, skills preview, and reflection section
- About page with profile card, skills, goals, timeline, and featured projects
- Blog listing page with category filter + search (working together)
- Friendly "no posts found" empty state for blog search/filter
- 8 individual blog post pages (separate HTML files)
- Article reading progress bar (on blog article pages)
- Back-to-top button (shows after scrolling)
- Contact page with email/GitHub links, **Send Email** mailto button, and **Copy Email** button
- Contact form mailto helper with basic validation (opens the user's email app; does not send directly)
- Profile image support with automatic initials fallback (`DK`) if no photo is found
- Original CSS-based decorative cover art (no broken image placeholders)
- Custom `404.html` page for static hosting

## Pages

- `index.html` - Home
- `about.html` - About Me
- `blog.html` - Blog listing (search + filter)
- `contact.html` - Contact
- `404.html` - Custom not-found page
- `blog/first-year-foundations.html` - First Year reflection
- `blog/second-year-growth.html` - Second Year reflection
- `blog/third-year-challenges.html` - Third Year reflection
- `blog/fourth-year-future-goals.html` - Fourth Year reflection
- `blog/ojt-experience.html` - OJT: IT Department
- `blog/ojt-learning.html` - OJT: System development
- `blog/ojt-reflection.html` - OJT: Website and growth
- `blog/college-ending.html` - Final reflection

## Tech Stack

- **HTML5** - page structure and content
- **CSS3** - styling, layout, responsive design, and theme colors
- **Vanilla JavaScript** - menu, theme toggle, blog search/filter, form helper, copy email, progress bar, back-to-top

No frameworks, no build tools, and no backend are required.

## Folder Structure

```text
cs-journey/
|-- index.html
|-- about.html
|-- blog.html
|-- contact.html
|-- 404.html
|-- README.md
|-- CONTENT_CHECKLIST.md
|-- TESTING_CHECKLIST.md
|-- RECITATION_GUIDE.md
|-- css/
|   `-- style.css
|-- js/
|   `-- main.js
|-- images/
|   `-- profile/
|       `-- profile.jpg        (add this file yourself)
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

## How to Run Locally

Because this is a static website, you can run it in simple ways:

### Option 1: Open directly
1. Open the project folder.
2. Double-click `index.html`.
3. The website will open in your browser.

### Option 2: Use VS Code Live Server (recommended)
1. Open the folder in VS Code.
2. Install the **Live Server** extension (if not installed).
3. Right-click `index.html` and choose **Open with Live Server**.

### Option 3: Local HTTP server (recommended for testing)
From the project folder:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## How to Add or Replace the Profile Picture

The website is already prepared for a profile photo and currently uses a **DK initials placeholder** (no broken image request).

1. Prepare a square image (recommended: at least **500 x 500 px**).
2. Name the file exactly: `profile.jpg`.
3. Place it in this folder:
   ```text
   images/profile/profile.jpg
   ```
4. In `index.html` and `about.html`, find the profile image tag and change:
   ```html
   data-src=""
   ```
   to:
   ```html
   data-src="images/profile/profile.jpg"
   ```
5. Refresh the website.

If the image loads, it will replace the DK placeholder automatically. If the file is missing, the DK placeholder stays visible.

## How to Edit Content

- **Personal info / text:** edit the HTML files (`index.html`, `about.html`, `contact.html`, `404.html`, and files in `blog/`).
- **Colors / layout / styles:** edit `css/style.css`.
- **Menu, dark mode, search/filter, copy email, progress bar, back-to-top:** edit `js/main.js`.

The code includes comments to make it easier to understand during recitation.

## Deployment (Free)

### Deploy to Vercel (recommended)
1. Create a GitHub repository named `cs-journey` (or your preferred name).
2. Push this project to GitHub.
3. Go to [Vercel](https://vercel.com) and sign in with GitHub.
4. Click **Add New Project** and import the repository.
5. Framework preset: **Other** (no build command needed).
6. Click **Deploy**.

Vercel can serve `404.html` as the custom not-found page for static sites.

### Deploy to GitHub Pages (alternative)
1. Push the project to a GitHub repository.
2. In GitHub, go to **Settings > Pages**.
3. Under "Source", select **Deploy from a branch**.
4. Choose the `main` branch and `/ (root)` folder.
5. Save and wait for the site to publish.

## Live Deployment (Verified)

- **GitHub Repository:** https://github.com/Kradesss/cs-journey
- **Live Website (Vercel):** https://cs-journey-omega.vercel.app

These links were verified after deployment (all main pages and blog article pages returned HTTP 200).

## Git / Deployment Notes

- The project was pushed to the public GitHub repository above without force-pushing.
- The live site was deployed to Vercel as a static website.
- For future updates:

```bash
git add .
git commit -m "Describe your change"
git push
```

> Vercel can redeploy automatically if Git integration is connected; otherwise run a Vercel deploy command from the project folder.

## Content Notes

- The OJT posts and final reflection are based on the information provided for this project.
- The first-year to third-year academic posts are written as editable drafts and should be reviewed for personal accuracy before final submission.
- OJT dates, reported training hours, and some project details should be verified before final submission (see `CONTENT_CHECKLIST.md`).
- No fake screenshots, fake metrics, or unverified claims were added.

## Author

**Dan Kerubin A. Diarota**  
BS Computer Science, Fourth Year  
AISAT Dasmariñas  
GitHub: [Kradesss](https://github.com/Kradesss)  
Email: [kevindiarota@gmail.com](mailto:kevindiarota@gmail.com)
