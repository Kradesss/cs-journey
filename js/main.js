/* =========================================
   CS JOURNEY - MAIN JAVASCRIPT
   Author: Dan Kerubin A. Diarota
   This file handles:
   1. Mobile navigation menu
   2. Dark/Light mode toggle (saved in localStorage)
   3. Profile image fallback (show initials if image is missing)
   4. Blog search + category filter (working together)
   5. Contact form mailto helper
   6. Copy Email button
   7. Reading progress bar (article pages)
   8. Back-to-top button
   ========================================= */

document.addEventListener("DOMContentLoaded", function () {
  setupMobileMenu();
  setupThemeToggle();
  setupProfileImageFallback();
  setupBlogFilter();
  setupContactForm();
  setupCopyEmail();
  setupReadingProgress();
  setupBackToTop();
});

/* ---------- 1. MOBILE MENU ---------- */
/* Shows/hides the navigation links on small screens. */
function setupMobileMenu() {
  var menuButton = document.querySelector(".menu-toggle");
  var navLinks = document.querySelector(".nav-links");

  if (!menuButton || !navLinks) {
    return;
  }

  menuButton.addEventListener("click", function () {
    navLinks.classList.toggle("open");

    // The hamburger icon turns into an X through CSS.
    // Only the accessible state and label need to change here.
    if (navLinks.classList.contains("open")) {
      menuButton.setAttribute("aria-expanded", "true");
      menuButton.setAttribute("aria-label", "Close menu");
    } else {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open menu");
    }
  });

  // Close the menu when a link is clicked (useful on mobile)
  var links = navLinks.querySelectorAll("a");
  links.forEach(function (link) {
    link.addEventListener("click", function () {
      navLinks.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open menu");
    });
  });

  // Escape closes the menu and returns focus to the toggle button.
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && navLinks.classList.contains("open")) {
      navLinks.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open menu");
      menuButton.focus();
    }
  });
}

/* ---------- 2. DARK / LIGHT MODE TOGGLE ---------- */
/* Default is dark mode. The user's choice is saved in localStorage. */
function setupThemeToggle() {
  var toggleButton = document.querySelector(".theme-toggle");

  if (!toggleButton) {
    return;
  }

  // Load saved theme when the page opens
  var savedTheme = localStorage.getItem("csjourney-theme");
  if (savedTheme === "light") {
    document.body.classList.add("light-mode");
  }

  updateThemeButtonText(toggleButton);

  // Switch theme when button is clicked
  toggleButton.addEventListener("click", function () {
    document.body.classList.toggle("light-mode");

    // Save the choice so it stays the same on other pages
    if (document.body.classList.contains("light-mode")) {
      localStorage.setItem("csjourney-theme", "light");
    } else {
      localStorage.setItem("csjourney-theme", "dark");
    }

    updateThemeButtonText(toggleButton);
  });
}

/* Updates the button label based on the current theme. */
function updateThemeButtonText(button) {
  var textLabel = button.querySelector(".theme-toggle-text");

  if (document.body.classList.contains("light-mode")) {
    if (textLabel) {
      textLabel.textContent = "Dark Mode";
    } else {
      button.textContent = "Dark Mode";
    }
    button.setAttribute("aria-label", "Switch to dark mode");
  } else {
    if (textLabel) {
      textLabel.textContent = "Light Mode";
    } else {
      button.textContent = "Light Mode";
    }
    button.setAttribute("aria-label", "Switch to light mode");
  }
}

/* ---------- 3. PROFILE IMAGE FALLBACK ---------- */
/* The portrait loads normally when available. If it is missing, the DK initials
   placeholder stays visible. Small author avatars also fall back to "DK". */
function setupProfileImageFallback() {
  var profileImages = document.querySelectorAll(".profile-photo");

  profileImages.forEach(function (img) {
    var placeholder = img.parentElement.querySelector(".profile-placeholder");
    var imagePath = img.getAttribute("data-src") || img.getAttribute("src");

    function showImage() {
      img.style.display = "block";
      if (placeholder) {
        placeholder.style.display = "none";
      }
    }

    function showPlaceholder() {
      img.style.display = "none";
      img.removeAttribute("src");
      if (placeholder) {
        placeholder.style.display = "flex";
      }
    }

    // If there is no path, keep the placeholder visible
    if (!imagePath) {
      showPlaceholder();
      return;
    }

    // When the image loads successfully, show it and hide the placeholder
    img.addEventListener("load", showImage);

    // When the image is missing, keep the initials placeholder visible
    img.addEventListener("error", showPlaceholder);

    // Start loading the image (unless a cached image has already finished)
    if (img.getAttribute("src") === imagePath && img.complete) {
      if (img.naturalWidth > 0) {
        showImage();
      } else {
        showPlaceholder();
      }
    } else {
      img.src = imagePath;
    }
  });

  // Small author avatars: on failure, remove the image so the DK initials
  // underneath remain visible.
  document.querySelectorAll(".mini-avatar-img").forEach(function (img) {
    function removeBrokenImage() {
      if (img.parentElement) {
        img.parentElement.removeChild(img);
      }
    }

    img.addEventListener("error", removeBrokenImage);

    if (img.complete && img.naturalWidth === 0) {
      removeBrokenImage();
    }
  });
}

/* ---------- 4. BLOG SEARCH + CATEGORY FILTER ---------- */
/* Filters blog cards by category AND search text (title/description).
   Both work together: a card must match the category and the search. */
function setupBlogFilter() {
  var filterButtons = document.querySelectorAll(".filter-btn");
  var blogCards = document.querySelectorAll(".blog-card");
  var blogGroups = document.querySelectorAll(".blog-group");
  var searchInput = document.getElementById("blogSearch");
  var emptyState = document.getElementById("emptyState");
  var resultsCount = document.getElementById("resultsCount");

  // Only run on pages that have blog cards
  if (blogCards.length === 0) {
    return;
  }

  var selectedCategory = "all";

  // Apply both filters whenever category or search changes
  function applyBlogFilters() {
    var searchText = "";
    if (searchInput) {
      searchText = searchInput.value.toLowerCase().trim();
    }

    var visibleCount = 0;

    blogCards.forEach(function (card) {
      var cardCategory = card.getAttribute("data-category");
      var titleElement = card.querySelector(".card-title");
      var textElement = card.querySelector(".card-text");
      var titleText = titleElement ? titleElement.textContent.toLowerCase() : "";
      var descriptionText = textElement ? textElement.textContent.toLowerCase() : "";

      var matchesCategory = (selectedCategory === "all" || cardCategory === selectedCategory);
      var matchesSearch = (searchText === "" || titleText.indexOf(searchText) !== -1 || descriptionText.indexOf(searchText) !== -1);

      if (matchesCategory && matchesSearch) {
        card.style.display = "";
        visibleCount++;
      } else {
        card.style.display = "none";
      }
    });

    // Hide a group heading if all its cards are hidden
    blogGroups.forEach(function (group) {
      var visibleCards = group.querySelectorAll(".blog-card");
      var hasVisible = false;

      visibleCards.forEach(function (card) {
        if (card.style.display !== "none") {
          hasVisible = true;
        }
      });

      group.style.display = hasVisible ? "" : "none";
    });

    // Show a friendly empty-state message when nothing matches
    if (emptyState) {
      if (visibleCount === 0) {
        emptyState.classList.add("show");
      } else {
        emptyState.classList.remove("show");
      }
    }

    // Show a simple results count
    if (resultsCount) {
      if (searchText === "" && selectedCategory === "all") {
        resultsCount.textContent = "Showing all " + blogCards.length + " posts.";
      } else {
        resultsCount.textContent = "Showing " + visibleCount + " of " + blogCards.length + " posts.";
      }
    }
  }

  // Category button clicks
  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      selectedCategory = button.getAttribute("data-filter");

      // Update active button style
      filterButtons.forEach(function (btn) {
        btn.classList.remove("active");
      });
      button.classList.add("active");

      applyBlogFilters();
    });
  });

  // Search input typing
  if (searchInput) {
    searchInput.addEventListener("input", function () {
      applyBlogFilters();
    });
  }

  // Run once on page load so the count is correct
  applyBlogFilters();
}
/* ---------- 5. CONTACT FORM (MAILTO) ---------- */
/* This creates an email draft using the user's default email app.
   It does not send data to a server and does not claim the message was sent. */
function setupContactForm() {
  var form = document.getElementById("contactForm");
  var formMessage = document.getElementById("formMessage");

  if (!form) {
    return;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    // Get values from the form
    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var subject = document.getElementById("subject").value.trim();
    var message = document.getElementById("message").value.trim();

    // Simple validation (including basic email format check)
    if (name === "" || email === "" || subject === "" || message === "") {
      showFormMessage("Please fill in all fields before opening your email draft.", "error");
      return;
    }

    // Basic email format check (simple and easy to explain)
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      showFormMessage("Please enter a valid email address (example: name@example.com).", "error");
      return;
    }

    // Build the mailto link
    var mailtoLink = "mailto:kevindiarota@gmail.com"
      + "?subject=" + encodeURIComponent(subject + " - from " + name)
      + "&body=" + encodeURIComponent(
          "Name: " + name + "\n"
          + "Email: " + email + "\n\n"
          + "Message:\n" + message
        );

    // Open the user's email app with a prepared draft
    window.location.href = mailtoLink;

    showFormMessage("Your email app should open with a draft message. Please review and send it from your email app.", "success");
  });

  function showFormMessage(text, type) {
    formMessage.textContent = text;
    formMessage.className = "form-message " + type;
  }
}

/* ---------- 6. COPY EMAIL BUTTON ---------- */
/* Copies the email address to the clipboard and shows a confirmation message. */
function setupCopyEmail() {
  var copyButton = document.getElementById("copyEmailBtn");
  var copyMessage = document.getElementById("copyMessage");

  if (!copyButton || !copyMessage) {
    return;
  }

  copyButton.addEventListener("click", function () {
    var emailToCopy = copyButton.getAttribute("data-email") || "kevindiarota@gmail.com";

    // Use the modern clipboard API when available
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(emailToCopy).then(function () {
        showCopyMessage("Email copied: " + emailToCopy, "success");
      }).catch(function () {
        copyUsingFallback(emailToCopy);
      });
    } else {
      // Fallback for older browsers
      copyUsingFallback(emailToCopy);
    }
  });

  /* Fallback copy method using a temporary textarea */
  function copyUsingFallback(text) {
    var tempInput = document.createElement("textarea");
    tempInput.value = text;
    tempInput.setAttribute("readonly", "");
    tempInput.style.position = "absolute";
    tempInput.style.left = "-9999px";
    document.body.appendChild(tempInput);
    tempInput.select();

    try {
      var copied = document.execCommand("copy");
      if (copied) {
        showCopyMessage("Email copied: " + text, "success");
      } else {
        showCopyMessage("Could not copy automatically. Please copy the email manually: " + text, "error");
      }
    } catch (error) {
      showCopyMessage("Could not copy automatically. Please copy the email manually: " + text, "error");
    }

    document.body.removeChild(tempInput);
  }

  function showCopyMessage(text, type) {
    copyMessage.textContent = text;
    copyMessage.className = "copy-message " + type;
  }
}

/* ---------- 7. READING PROGRESS BAR (ARTICLE PAGES) ---------- */
/* Updates the top progress bar based on how far the page has been scrolled. */
function setupReadingProgress() {
  var progressBar = document.getElementById("readingProgressBar");

  if (!progressBar) {
    return;
  }

  function updateProgress() {
    var scrollTop = window.scrollY || document.documentElement.scrollTop;
    var pageHeight = document.documentElement.scrollHeight - window.innerHeight;

    if (pageHeight <= 0) {
      progressBar.style.width = "0%";
      return;
    }

    var progress = (scrollTop / pageHeight) * 100;
    if (progress < 0) { progress = 0; }
    if (progress > 100) { progress = 100; }

    progressBar.style.width = progress + "%";
  }

  window.addEventListener("scroll", updateProgress);
  window.addEventListener("resize", updateProgress);
  updateProgress();
}

/* ---------- 8. BACK TO TOP BUTTON ---------- */
/* Shows a button after scrolling down and scrolls smoothly to the top. */
function setupBackToTop() {
  var backToTopButton = document.getElementById("backToTop");

  if (!backToTopButton) {
    return;
  }

  function toggleBackToTop() {
    if (window.scrollY > 350) {
      backToTopButton.classList.add("show");
    } else {
      backToTopButton.classList.remove("show");
    }
  }

  backToTopButton.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });

  window.addEventListener("scroll", toggleBackToTop);
  toggleBackToTop();
}
