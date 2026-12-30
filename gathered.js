/* =========================================================
   GATHERED · gathered.js
   ---------------------------------------------------------
   How the page behaves. Each numbered section is one feature.
   The content you edit lives in data.js.

   1. Review marks
   2. Links from data.js
   3. Mobile menu
   4. Navigation shadow on scroll
   5. Footer year
   6. Start everything
========================================================= */

/* Is the visitor's phone set to "reduce motion"? The signature
   interactive moments (added in later steps) check this. */
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

/* ---------------------------------------------------------
   1. REVIEW MARKS
   Adds the class "review-marks" to <body> when
   SITE.showReviewMarks is true. The CSS then highlights
   draft wording, placeholder links and step notes.
--------------------------------------------------------- */
function setUpReviewMarks() {
  if (SITE.showReviewMarks) {
    document.body.classList.add("review-marks");
  }
}

/* ---------------------------------------------------------
   2. LINKS FROM data.js
   Finds every element with data-link="name" and gives it the
   matching address from SITE.links.
   If the address is null, it's a placeholder: the link is
   switched off and marked so it's easy to spot.
--------------------------------------------------------- */
function fillInLinks() {
  const linkElements = document.querySelectorAll("[data-link]");

  linkElements.forEach((element) => {
    const name = element.dataset.link;
    const address = SITE.links[name];

    if (address) {
      element.href = address;
    } else {
      // Placeholder: no address yet
      element.removeAttribute("href");
      element.classList.add("is-placeholder");
      element.setAttribute("aria-disabled", "true");
      element.title = "Link coming soon";
    }
  });
}

/* ---------------------------------------------------------
   3. MOBILE MENU
   The "Menu" button opens and closes the list of links on
   phones. It also closes when you tap a link, press Escape,
   or widen the window to desktop size.
--------------------------------------------------------- */
const menuButton = document.querySelector("#menu-button");
const navMenu = document.querySelector("#nav-menu");

function openMenu() {
  menuButton.setAttribute("aria-expanded", "true");
  menuButton.querySelector(".menu-button__label").textContent = "Close";
  document.body.classList.add("menu-open"); // CSS shows the menu + stops page scrolling

  // Move keyboard focus to the first link so keyboard users land inside
  const firstLink = navMenu.querySelector("a");
  if (firstLink) firstLink.focus();
}

function closeMenu() {
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.querySelector(".menu-button__label").textContent = "Menu";
  document.body.classList.remove("menu-open");
}

function setUpMobileMenu() {
  if (!menuButton || !navMenu) return;

  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  // Tapping any link inside the menu closes it
  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // Escape closes it and puts focus back on the button
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && document.body.classList.contains("menu-open")) {
      closeMenu();
      menuButton.focus();
    }
  });

  // If the window is widened to desktop size, make sure the menu resets.
  // 960px must match the breakpoint in gathered.css (section 5).
  const desktop = window.matchMedia("(min-width: 960px)");
  desktop.addEventListener("change", (event) => {
    if (event.matches) closeMenu();
  });
}

/* ---------------------------------------------------------
   4. NAVIGATION SHADOW ON SCROLL
   Adds a soft shadow under the sticky bar once you scroll a
   little, so it reads as floating above the page.
--------------------------------------------------------- */
function setUpHeaderShadow() {
  const header = document.querySelector("#site-header");
  if (!header) return;

  function update() {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }

  update();
  // { passive: true } tells the browser this won't block scrolling,
  // which keeps scrolling smooth on phones.
  window.addEventListener("scroll", update, { passive: true });
}

/* ---------------------------------------------------------
   5. FOOTER YEAR
   Keeps the copyright year current automatically.
--------------------------------------------------------- */
function updateFooterYear() {
  const year = document.querySelector("#copyright-year");
  if (year) year.textContent = new Date().getFullYear();
}

/* ---------------------------------------------------------
   6. START EVERYTHING
   Both script tags use "defer", so this runs once the HTML
   has loaded.
--------------------------------------------------------- */
setUpReviewMarks();
fillInLinks();
setUpMobileMenu();
setUpHeaderShadow();
updateFooterYear();
