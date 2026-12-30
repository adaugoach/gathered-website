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
   9. "Your first Gathering" scroll story (About)
  10. Start everything
========================================================= */

/* Is the visitor's phone set to "reduce motion"? The signature
   interactive moments check this. */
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
const DOOR_OPEN_TIME = 1500; // ms: must match the 1.5s opening in gathered.css (12a)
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
    // Show the playful line from data.js
    laterLine.textContent = SITE.doorLaterLine;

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
   month, so the next date is worked out automatically, using
   the settings in data.js (SITE.monthlyGatherings):
   - nothing before the start date
   - months listed in "skip" are left out
   - months listed in "changes" use that date instead
   If today IS the day, it shows "Today".
   (The Events calendar in a later step will use the same
   getNextMonthlyGathering function, so both always agree.)
--------------------------------------------------------- */

// Turns "2027-02-06" into a date (at midnight, local time).
// Returns null if the text isn't a real date, so a typo in
// data.js can't break the page.
function parseDate(text) {
  const parts = String(text).split("-").map(Number);
  const [year, month, day] = parts;
  const date = new Date(year, month - 1, day);
  const isRealDate =
    parts.length === 3 && date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
  return isRealDate ? date : null;
}

// The first Saturday of a month (month: 0 = January ... 11 = December)
function getFirstSaturday(year, month) {
  const firstOfMonth = new Date(year, month, 1);
  // getDay(): Sunday = 0 ... Saturday = 6
  const daysToSaturday = (6 - firstOfMonth.getDay() + 7) % 7;
  return new Date(year, month, 1 + daysToSaturday);
}

// "2027-02" style label for a month, to match data.js
function getMonthKey(year, month) {
  return `${year}-${String(month + 1).padStart(2, "0")}`;
}

// Returns { date, days } for the next Monthly Gathering from today
// on, or null if there isn't one in the next two years (for
// example, if every month is skipped).
function getNextMonthlyGathering(today) {
  const settings = SITE.monthlyGatherings || {};
  const skip = settings.skip || [];
  const changes = settings.changes || {};
  const startDate = parseDate(settings.startDate) || new Date(0);

  // Start of today (midnight), so the time of day doesn't matter
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());

  // Check month by month, beginning with whichever is later:
  // this month, or the month of the start date
  const from = start > startDate ? start : startDate;

  for (let monthsAhead = 0; monthsAhead < 24; monthsAhead++) {
    // The month we're checking. (Date() turns "month 13" into
    // February of the next year, so this works across new year.)
    const monthStart = new Date(from.getFullYear(), from.getMonth() + monthsAhead, 1);
    const year = monthStart.getFullYear();
    const month = monthStart.getMonth();
    const key = getMonthKey(year, month);

    if (skip.includes(key)) continue;

    let date = getFirstSaturday(year, month);
    if (changes[key]) {
      const changed = parseDate(changes[key]);
      if (changed) {
        date = changed;
      } else {
        console.warn(`data.js: "${changes[key]}" for ${key} isn't a date like "2027-05-08", so the first Saturday is used.`);
      }
    }

    if (date >= startDate && date >= start) {
      // Whole days between the two dates (Math.round copes with
      // clocks changing for summer time in some countries)
      const days = Math.round((date - start) / (1000 * 60 * 60 * 24));
      return { date: date, days: days };
    }
  }

  return null;
}

function setUpCountdown() {
  const numberElement = document.querySelector("#countdown-number");
  if (!numberElement) return; // not on this page

  const dayElement = document.querySelector("#countdown-day");
  const monthElement = document.querySelector("#countdown-month");
  const weekdayElement = document.querySelector("#countdown-weekday");
  const unitElement = document.querySelector("#countdown-unit");
  const sentenceElement = document.querySelector("#countdown-sentence");

  const next = getNextMonthlyGathering(new Date());

  // No date found: say so, instead of showing a wrong one
  if (!next) {
    weekdayElement.textContent = "Next date";
    dayElement.textContent = "–";
    monthElement.textContent = "coming soon";
    numberElement.textContent = "";
    unitElement.textContent = "";
    sentenceElement.textContent = "The date of the next Monthly Gathering is coming soon.";
    return;
  }

  const weekday = next.date.toLocaleDateString("en-GB", { weekday: "long" });
  const monthAndYear = next.date.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
  const longDate = next.date.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  // A changed date might not be a Saturday, so the weekday is filled in too
  weekdayElement.textContent = weekday;
  dayElement.textContent = next.date.getDate();
  monthElement.textContent = monthAndYear;

  if (next.days === 0) {
    numberElement.textContent = "Today";
    unitElement.textContent = "";
    sentenceElement.textContent = `The next Monthly Gathering is today, ${longDate}.`;
    return;
  }

  numberElement.textContent = next.days;
  unitElement.textContent = next.days === 1 ? "day to go" : "days to go";
  sentenceElement.textContent = `The next Monthly Gathering is on ${longDate}, in ${next.days} ${
    next.days === 1 ? "day" : "days"
  }.`;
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
   9. "YOUR FIRST GATHERING" SCROLL STORY  (About)
   As the visitor scrolls, each step (<li data-step="1">...)
   that has passed a line 65% of the way down the screen
   counts as "reached". The drawing then shows every layer
   up to that number (<g data-layer="1">...), so the table
   fills up going down and empties again going back up.
   The step being read gets "is-current".
   The movement itself is in gathered.css (13c), and "reduce
   motion" turns it off there: layers simply appear.
--------------------------------------------------------- */
const STORY_LINE = 0.65; // where the line sits: 0 = top of the screen, 1 = bottom

function setUpScrollStory() {
  const scene = document.querySelector("#table-scene");
  if (!scene) return; // not on this page

  const steps = document.querySelectorAll(".story-step");
  const layers = scene.querySelectorAll(".scene__layer");
  let isWaiting = false;

  function update() {
    isWaiting = false;
    const line = window.innerHeight * STORY_LINE;

    // The highest step number whose top has passed the line
    let reached = 0;
    steps.forEach((step) => {
      if (step.getBoundingClientRect().top < line) {
        reached = Number(step.dataset.step);
      }
    });

    layers.forEach((layer) => {
      layer.classList.toggle("is-shown", Number(layer.dataset.layer) <= reached);
    });

    steps.forEach((step) => {
      step.classList.toggle("is-current", Number(step.dataset.step) === reached);
    });
  }

  // Scrolling fires many times a second, so the work waits for
  // the browser's next frame (requestAnimationFrame) and runs
  // at most once per frame. This keeps it smooth on phones.
  function requestUpdate() {
    if (isWaiting) return;
    isWaiting = true;
    window.requestAnimationFrame(update);
  }

  update();
  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate);
}

/* ---------------------------------------------------------
   10. START EVERYTHING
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
setUpScrollStory();
