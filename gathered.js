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
   6. Welcome door (Home)
   7. Countdown (Home)
   8. Conversation card shuffler (Home)
   9. Start everything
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
   6. WELCOME DOOR  (Home only, once per visit)
   The little script in index.html's <head> adds "door-open"
   to <html> if the visitor hasn't come in yet this visit.
   - "Come in" opens the doors.
   - "Maybe later" shows a playful line (from data.js), then
     opens the doors anyway after a short pause.
   - Escape also lets the visitor in.
   While the door is shown, the page behind it is "inert":
   it can't be tapped or reached with the keyboard.
--------------------------------------------------------- */
const DOOR_OPEN_TIME = 900; // ms: must match the 0.9s in gathered.css (12a)
const DOOR_LATER_PAUSE = 2200; // ms the playful line shows before the door opens

function setUpWelcomeDoor() {
  const door = document.querySelector("#welcome-door");
  if (!door) return; // not on this page

  const root = document.documentElement;

  // Already came in this visit? Then the door isn't needed at all.
  if (!root.classList.contains("door-open")) {
    door.remove();
    return;
  }

  const comeInButton = door.querySelector("#door-come-in");
  const laterButton = door.querySelector("#door-later");
  const laterLine = door.querySelector("#door-later-line");
  const pageBehind = document.querySelectorAll(
    ".skip-link, .site-header, main, .site-footer",
  );
  let isOpening = false;

  pageBehind.forEach((element) => (element.inert = true));
  comeInButton.focus();

  function letVisitorIn() {
    if (isOpening) return; // already on its way
    isOpening = true;

    // Remember for this visit, so the door doesn't show again
    try {
      sessionStorage.setItem("gathered-door-seen", "yes");
    } catch (error) {}

    pageBehind.forEach((element) => (element.inert = false));

    if (prefersReducedMotion) {
      finish();
    } else {
      door.classList.add("is-opening"); // CSS slides the panels apart
      setTimeout(finish, DOOR_OPEN_TIME);
    }
  }

  function finish() {
    root.classList.remove("door-open");
    door.remove();
  }

  comeInButton.addEventListener("click", letVisitorIn);

  laterButton.addEventListener("click", () => {
    // Show the playful line (marked DRAFT while review marks are on)
    const line = document.createElement("span");
    line.className = "draft";
    line.textContent = SITE.doorLaterLine;
    laterLine.replaceChildren(line);

    laterButton.hidden = true;
    comeInButton.focus();
    setTimeout(letVisitorIn, DOOR_LATER_PAUSE);
  });

  // Keyboard: Escape lets them in; Tab stays inside the door
  door.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      letVisitorIn();
      return;
    }

    if (event.key === "Tab") {
      const buttons = [comeInButton, laterButton].filter((b) => !b.hidden);
      const first = buttons[0];
      const last = buttons[buttons.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
}

/* ---------------------------------------------------------
   7. COUNTDOWN TO THE NEXT MONTHLY GATHERING  (Home)
   The Monthly Gathering is on the first Saturday of every
   month, so the next date is worked out automatically.
   If today IS the first Saturday, it shows "Today".
   The number of days counts up once when the card comes
   into view (unless "reduce motion" is on).
--------------------------------------------------------- */

// Returns the date of the next first Saturday, from today on.
function getNextFirstSaturday(today) {
  // Start of today (midnight), so the time of day doesn't matter
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());

  // Look at this month first, then next month
  for (let monthsAhead = 0; monthsAhead <= 1; monthsAhead++) {
    const firstOfMonth = new Date(start.getFullYear(), start.getMonth() + monthsAhead, 1);
    // getDay(): Sunday = 0 ... Saturday = 6
    const daysToSaturday = (6 - firstOfMonth.getDay() + 7) % 7;
    const firstSaturday = new Date(
      firstOfMonth.getFullYear(),
      firstOfMonth.getMonth(),
      1 + daysToSaturday,
    );

    if (firstSaturday >= start) {
      // Whole days between the two dates (Math.round copes with
      // clocks changing for summer time in some countries)
      const days = Math.round((firstSaturday - start) / (1000 * 60 * 60 * 24));
      return { date: firstSaturday, days: days };
    }
  }
}

function setUpCountdown() {
  const numberElement = document.querySelector("#countdown-number");
  if (!numberElement) return; // not on this page

  const next = getNextFirstSaturday(new Date());
  const monthName = next.date.toLocaleDateString("en-GB", { month: "long" });
  const longDate = next.date.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  document.querySelector("#countdown-day").textContent = next.date.getDate();
  document.querySelector("#countdown-month").textContent = monthName;

  const unitElement = document.querySelector("#countdown-unit");
  const sentenceElement = document.querySelector("#countdown-sentence");

  // Today: no number to count, just "Today"
  if (next.days === 0) {
    numberElement.textContent = "Today";
    unitElement.textContent = "";
    sentenceElement.textContent = `The next Monthly Gathering is today, ${longDate}.`;
    return;
  }

  unitElement.textContent = next.days === 1 ? "day to go" : "days to go";
  sentenceElement.textContent = `The next Monthly Gathering is on ${longDate}, in ${next.days} ${
    next.days === 1 ? "day" : "days"
  }.`;

  // No counting: just show the number
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    numberElement.textContent = next.days;
    return;
  }

  // Count up from 0, once, when the card scrolls into view
  numberElement.textContent = "0";
  const card = numberElement.closest(".countdown__card");

  const observer = new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting) return;
    observer.disconnect(); // only once

    const duration = 800; // ms
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // starts quick, ends gently
      numberElement.textContent = Math.round(eased * next.days);
      if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  });

  observer.observe(card);
}

/* ---------------------------------------------------------
   8. CONVERSATION CARD SHUFFLER  (Home)
   Tap the deck to draw a question from data.js. The questions
   are shuffled, and every one is drawn once before any repeat.
   Each new card settles at a slightly different tilt.
--------------------------------------------------------- */

// Returns a shuffled copy of a list (the "Fisher-Yates" shuffle)
function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function setUpConversationCards() {
  const deckButton = document.querySelector("#deck-button");
  if (!deckButton) return; // not on this page

  const questions = SITE.conversationQuestions || [];
  if (questions.length === 0) return;

  const questionElement = document.querySelector("#deck-question");
  const labelElement = document.querySelector("#deck-label");
  const countElement = document.querySelector("#deck-count");
  const announceElement = document.querySelector("#deck-announce");

  let pile = []; // the questions not drawn yet this round
  let lastQuestion = null;
  let cardsDrawn = 0;

  function drawQuestion() {
    if (pile.length === 0) {
      pile = shuffle(questions);
      // Don't start a new round with the question just shown
      if (pile.length > 1 && pile[0] === lastQuestion) {
        pile.push(pile.shift());
      }
    }
    lastQuestion = pile.shift();
    return lastQuestion;
  }

  function showCard() {
    const question = drawQuestion();
    cardsDrawn++;

    // Show "Placeholder question" until the real questions are in
    const showPlaceholderLabel = SITE.questionsArePlaceholders && SITE.showReviewMarks;
    labelElement.textContent = showPlaceholderLabel
      ? "Placeholder question"
      : "Gathered · Conversation card";

    questionElement.textContent = question;
    countElement.textContent = `Card ${cardsDrawn} · tap for another`;
    announceElement.textContent = question;
    deckButton.classList.add("has-question");

    // A new slight tilt, between -3 and 3 degrees
    const tilt = (Math.random() * 6 - 3).toFixed(1);
    deckButton.style.setProperty("--tilt", `${tilt}deg`);
  }

  deckButton.addEventListener("click", () => {
    if (prefersReducedMotion) {
      showCard();
      return;
    }

    // Restart the lift animation (removing the class and reading
    // offsetWidth makes the browser forget it ran before)
    deckButton.classList.remove("is-drawing");
    void deckButton.offsetWidth;
    deckButton.classList.add("is-drawing");

    // Swap the question at the top of the lift (0.5s animation)
    setTimeout(showCard, 200);
  });
}

/* ---------------------------------------------------------
   9. START EVERYTHING
   Both script tags use "defer", so this runs once the HTML
   has loaded. Features not on the current page simply
   skip themselves.
--------------------------------------------------------- */
setUpReviewMarks();
fillInLinks();
setUpMobileMenu();
setUpHeaderShadow();
updateFooterYear();
setUpWelcomeDoor();
setUpCountdown();
setUpConversationCards();
