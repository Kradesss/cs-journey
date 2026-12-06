/* =========================================
   CS JOURNEY - MAIN JAVASCRIPT
   Author: Dan Kerubin A. Diarota
   This file handles:
   1. Mobile navigation menu
   2. Dark/Light mode toggle (saved in localStorage)
   3. Profile image fallback (show initials if image is missing)
   4. Blog category filter
   5. Contact form mailto helper
   ========================================= */

document.addEventListener("DOMContentLoaded", function () {
  setupMobileMenu();
  setupThemeToggle();
  setupProfileImageFallback();
  setupBlogFilter();
  setupContactForm();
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

    // Update button text for clarity
    if (navLinks.classList.contains("open")) {
      menuButton.textContent = "Close";
      menuButton.setAttribute("aria-expanded", "true");
    } else {
      menuButton.textContent = "Menu";
      menuButton.setAttribute("aria-expanded", "false");
    }
  });

  // Close the menu when a link is clicked (useful on mobile)
  var links = navLinks.querySelectorAll("a");
  links.forEach(function (link) {
    link.addEventListener("click", function () {
      navLinks.classList.remove("open");
      menuButton.textContent = "Menu";
      menuButton.setAttribute("aria-expanded", "false");
    });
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
  if (document.body.classList.contains("light-mode")) {
    button.textContent = "Dark Mode";
    button.setAttribute("aria-label", "Switch to dark mode");
  } else {
    button.textContent = "Light Mode";
    button.setAttribute("aria-label", "Switch to light mode");
  }
}

/* ---------- 3. PROFILE IMAGE FALLBACK ---------- */
/* If profile.jpg exists, show it. If not, keep the DK initials placeholder. */
function setupProfileImageFallback() {
  var profileImages = document.querySelectorAll(".profile-photo");

  profileImages.forEach(function (img) {
    // When the image loads successfully, show it and hide the placeholder
    img.addEventListener("load", function () {
      img.style.display = "block";
      var placeholder = img.parentElement.querySelector(".profile-placeholder");
      if (placeholder) {
        placeholder.style.display = "none";
      }
    });

    // When the image is missing, keep the initials placeholder visible
    img.addEventListener("error", function () {
      img.style.display = "none";
      var placeholder = img.parentElement.querySelector(".profile-placeholder");
      if (placeholder) {
        placeholder.style.display = "flex";
      }
    });

    // If the browser already cached the image, trigger the load handler
    if (img.complete && img.naturalWidth > 0) {
      img.dispatchEvent(new Event("load"));
    }
  });
}

/* ---------- 4. BLOG FILTER ---------- */
/* Filters blog cards by category on the blog page. */
function setupBlogFilter() {
  var filterButtons = document.querySelectorAll(".filter-btn");
  var blogCards = document.querySelectorAll(".blog-card");
  var blogGroups = document.querySelectorAll(".blog-group");

  // Only run on pages that have filter buttons
  if (filterButtons.length === 0) {
    return;
  }

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var selectedCategory = button.getAttribute("data-filter");

      // Update active button style
      filterButtons.forEach(function (btn) {
        btn.classList.remove("active");
      });
      button.classList.add("active");

      // Show/hide cards based on category
      blogCards.forEach(function (card) {
        var cardCategory = card.getAttribute("data-category");

        if (selectedCategory === "all" || cardCategory === selectedCategory) {
          card.style.display = "";
        } else {
          card.style.display = "none";
        }
      });

      // Hide a group heading if all its cards are hidden
      blogGroups.forEach(function (group) {
        var groupCategory = group.getAttribute("data-group");
        var visibleCards = group.querySelectorAll(".blog-card:not([style*='display: none'])");

        if (selectedCategory === "all" || groupCategory === selectedCategory) {
          // Show group if it has any visible cards
          group.style.display = visibleCards.length === 0 ? "none" : "";
        } else {
          group.style.display = "none";
        }
      });
    });
  });
}

/* ---------- 5. CONTACT FORM (MAILTO) ---------- */
/* This creates an email draft using the user's default email app.
   It does not send data to a server. */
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

    // Simple validation
    if (name === "" || email === "" || subject === "" || message === "") {
      showFormMessage("Please fill in all fields before sending.", "error");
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

    // Open the user's email app
    window.location.href = mailtoLink;

    showFormMessage("Your email app should open with your message ready to send.", "success");
    form.reset();
  });

  function showFormMessage(text, type) {
    formMessage.textContent = text;
    formMessage.className = "form-message " + type;
  }
}
