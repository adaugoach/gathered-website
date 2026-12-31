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
  10. Coming up: calendar and event cards (Events)
  11. Moments journal (Events)
  12. Enlarged photo (Events)
  13. Plans and FAQ (Membership)
  14. Make your Gathered card (Membership)
  15. Tally form (Get involved)
  16. Arched photo row (Home)
  17. Start everything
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
   (The Events calendar uses the same getMonthlyGatheringInMonth
   function, so both pages always agree.)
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

// The Monthly Gathering in one month (month: 0 = January), using
// the rules in data.js, or null if that month has none.
// The countdown (Home) and the calendar (Events) both use this,
// so they always agree.
function getMonthlyGatheringInMonth(year, month) {
  const settings = SITE.monthlyGatherings || {};
  const skip = settings.skip || [];
  const changes = settings.changes || {};
  const startDate = parseDate(settings.startDate) || new Date(0);
  const key = getMonthKey(year, month);

  if (skip.includes(key)) return null;

  let date = getFirstSaturday(year, month);
  if (changes[key]) {
    const changed = parseDate(changes[key]);
    if (changed) {
      date = changed;
    } else {
      console.warn(`data.js: "${changes[key]}" for ${key} isn't a date like "2027-05-08", so the first Saturday is used.`);
    }
  }

  // Nothing before the start date
  return date >= startDate ? date : null;
}

// Start of a day (midnight), so the time of day doesn't matter
function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

// The next few Monthly Gatherings from today on (today included),
// as a list of dates. Looks up to two years ahead.
function getUpcomingMonthlyGatherings(today, howMany) {
  const start = startOfDay(today);
  const found = [];

  for (let monthsAhead = 0; monthsAhead < 24 && found.length < howMany; monthsAhead++) {
    // The month we're checking. (Date() turns "month 13" into
    // February of the next year, so this works across new year.)
    const monthStart = new Date(start.getFullYear(), start.getMonth() + monthsAhead, 1);
    const date = getMonthlyGatheringInMonth(monthStart.getFullYear(), monthStart.getMonth());
    if (date && date >= start) found.push(date);
  }

  return found;
}

// Whole days from one date to another (Math.round copes with
// clocks changing for summer time in some countries)
function daysBetween(from, to) {
  return Math.round((startOfDay(to) - startOfDay(from)) / (1000 * 60 * 60 * 24));
}

// Returns { date, days } for the next Monthly Gathering, or null
// if there isn't one in the next two years (for example, if
// every month is skipped).
function getNextMonthlyGathering(today) {
  const [date] = getUpcomingMonthlyGatherings(today, 1);
  return date ? { date: date, days: daysBetween(today, date) } : null;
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
   Tap the deck to draw a card from data.js. The questions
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

    // While questionsArePlaceholders is true (and review marks are
    // on), the card says "Placeholder question" as a reminder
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
   10. COMING UP: CALENDAR AND EVENT CARDS  (Events)
   - The calendar shows one month at a time, starting with
     the month of the next Monthly Gathering. The arrows go
     back to this month and up to a year ahead.
   - Monthly Gatherings come from getMonthlyGatheringInMonth
     (section 7), the same rules as the Home countdown.
   - Experiences come from SITE.experiences in data.js. While
     that list is empty, one placeholder card is shown.
   - The cards go in two parts: Monthly Gathering and
     Experiences. They are <details> elements: the browser
     opens and closes them. Tapping a marked date opens its card.
--------------------------------------------------------- */
const UPCOMING_GATHERING_CARDS = 3; // how many Monthly Gathering cards to show
const CALENDAR_MONTHS_AHEAD = 12; // how far ahead the arrows go

// Makes text from data.js safe to put inside HTML
function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

// "2027-02-06": used for card ids, so a date can link to its card
function getDateKey(date) {
  return `${getMonthKey(date.getFullYear(), date.getMonth())}-${String(date.getDate()).padStart(2, "0")}`;
}

function formatLongDate(date) {
  return date.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}

// Builds the list of upcoming events, in date order:
// { type, date, key, ...details }. Undated (placeholder)
// Experiences go at the end.
function getUpcomingEvents(today) {
  const events = [];

  getUpcomingMonthlyGatherings(today, UPCOMING_GATHERING_CARDS).forEach((date) => {
    events.push({ type: "monthly", date: date, key: getDateKey(date) });
  });

  const experiences = SITE.experiences || [];
  experiences.forEach((experience, index) => {
    const date = experience.date ? parseDate(experience.date) : null;
    if (experience.date && !date) {
      console.warn(`data.js: the Experience date "${experience.date}" isn't a date like "2027-03-20".`);
    }
    if (date && date < startOfDay(today)) return; // already happened
    events.push({ type: "experience", date: date, key: date ? getDateKey(date) : `experience-${index}`, ...experience });
  });

  // No Experiences in data.js yet: one placeholder card
  if (experiences.length === 0) {
    events.push({ type: "experience", date: null, key: "experience-next", isPlaceholder: true });
  }

  // Dated events first, earliest first; undated at the end
  events.sort((a, b) => {
    if (!a.date) return 1;
    if (!b.date) return -1;
    return a.date - b.date;
  });

  return events;
}

// The HTML for one event card
function makeEventCard(event) {
  const isMonthly = event.type === "monthly";
  const day = event.date ? event.date.getDate() : "–";
  const month = event.date ? event.date.toLocaleDateString("en-GB", { month: "short" }) : "Soon";

  let title;
  let when;
  let body;

  if (isMonthly) {
    // All wording from the copy
    title = "The Monthly Gathering";
    when = formatLongDate(event.date);
    body = `
      <p>A relaxed meetup with finger foods, drinks and a few light activities to get people talking. No pressure, no agenda.</p>
      <dl class="event-card__facts">
        <div><dt>Where</dt><dd>We share the venue with members and ticket holders before each event.</dd></div>
        <div><dt>Members</dt><dd>Included</dd></div>
        <div><dt>Guests</dt><dd>₦15,000</dd></div>
      </dl>
      <a class="button button--solid" href="membership.html#plans">Become a member</a>`;
  } else if (event.isPlaceholder) {
    // PLACEHOLDER until the first Experience is in data.js
    title = "The next Experience";
    when = `<span class="draft">Name, date and venue to come</span>`;
    body = `
      <p>Something bigger to look forward to. Spots are limited, and we announce each one about two months ahead so you can plan for it.</p>
      <dl class="event-card__facts">
        <div><dt>Members</dt><dd>10% off Experience tickets, and first access before they open to everyone</dd></div>
        <div><dt>Guests</dt><dd>Experiences are ticketed separately for everyone.</dd></div>
      </dl>`;
  } else {
    // An Experience from data.js
    title = escapeHtml(event.name || "Experience");
    when = event.date ? formatLongDate(event.date) : "Date to come";
    if (event.time) when += ` · ${escapeHtml(event.time)}`;

    const facts = [];
    facts.push(`<div><dt>Where</dt><dd>${event.venue ? escapeHtml(event.venue) : "We share the venue with members and ticket holders before each event."}</dd></div>`);
    if (event.price) facts.push(`<div><dt>Tickets</dt><dd>${escapeHtml(event.price)}</dd></div>`);
    facts.push(`<div><dt>Members</dt><dd>10% off, and first access before tickets open to everyone</dd></div>`);

    body = `
      ${event.details ? `<p>${escapeHtml(event.details)}</p>` : ""}
      <dl class="event-card__facts">${facts.join("")}</dl>
      ${event.ticketLink ? `<a class="button button--solid" href="${escapeHtml(event.ticketLink)}" target="_blank" rel="noopener">Get tickets</a>` : ""}`;
  }

  return `
    <details class="event-card event-card--${event.type}" id="event-${event.key}">
      <summary class="event-card__summary">
        <span class="event-card__date" aria-hidden="true">
          <span class="event-card__day">${day}</span>
          <span class="event-card__month">${month}</span>
        </span>
        <span class="event-card__heading">
          <span class="event-card__type">${isMonthly ? "Monthly Gathering" : "Experience"}</span>
          <span class="event-card__title">${title}</span>
          <span class="event-card__when">${when}</span>
        </span>
        <span class="event-card__toggle" aria-hidden="true"></span>
      </summary>
      <div class="event-card__body">${body}</div>
    </details>`;
}

// Opens a card and brings it into view (used by the calendar dates)
function openEventCard(id) {
  const card = document.getElementById(id);
  if (!card) return false;
  card.open = true;
  card.scrollIntoView({ block: "nearest" });
  card.querySelector("summary").focus();
  return true;
}

function setUpComingUp() {
  const monthlyCards = document.querySelector("#monthly-cards");
  const experienceCards = document.querySelector("#experience-cards");
  if (!monthlyCards || !experienceCards) return; // not on this page

  const today = new Date();
  const events = getUpcomingEvents(today);

  // 1. The cards: Monthly Gatherings in one part, Experiences in the other
  monthlyCards.innerHTML = events.filter((event) => event.type === "monthly").map(makeEventCard).join("");
  experienceCards.innerHTML = events.filter((event) => event.type === "experience").map(makeEventCard).join("");

  // 2. The calendar
  const daysElement = document.querySelector("#calendar-days");
  const monthElement = document.querySelector("#calendar-month");
  const prevButton = document.querySelector("#calendar-prev");
  const nextButton = document.querySelector("#calendar-next");

  // The months the arrows can reach: from this month to a year ahead
  const firstMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  const lastMonth = new Date(today.getFullYear(), today.getMonth() + CALENDAR_MONTHS_AHEAD, 1);

  // Start on the month of the next event, if there is one
  const firstDated = events.find((event) => event.date);
  let shown = firstDated ? new Date(firstDated.date.getFullYear(), firstDated.date.getMonth(), 1) : firstMonth;
  if (shown > lastMonth) shown = firstMonth;

  function showMonth() {
    const year = shown.getFullYear();
    const month = shown.getMonth();
    monthElement.textContent = shown.toLocaleDateString("en-GB", { month: "long", year: "numeric" });

    // What's on, day by day, this month
    const onThisMonth = {};
    const gathering = getMonthlyGatheringInMonth(year, month);
    if (gathering) onThisMonth[gathering.getDate()] = { type: "monthly", label: "Monthly Gathering", key: getDateKey(gathering) };

    (SITE.experiences || []).forEach((experience) => {
      const date = experience.date ? parseDate(experience.date) : null;
      if (date && date.getFullYear() === year && date.getMonth() === month) {
        onThisMonth[date.getDate()] = { type: "experience", label: experience.name || "Experience", key: getDateKey(date) };
      }
    });

    // Monday is the first column. getDay(): Sunday = 0 ... Saturday = 6
    const blanksBefore = (new Date(year, month, 1).getDay() + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const todayKey = getDateKey(today);

    let html = "<tr>";
    for (let i = 0; i < blanksBefore; i++) html += "<td></td>";

    for (let day = 1; day <= daysInMonth; day++) {
      const column = (blanksBefore + day - 1) % 7;
      if (column === 0 && day !== 1) html += "</tr><tr>";

      const date = new Date(year, month, day);
      const isToday = getDateKey(date) === todayKey;
      const event = onThisMonth[day];
      const todayClass = isToday ? " is-today" : "";

      if (event) {
        // Only past events have no card; those aren't links
        const hasCard = Boolean(document.getElementById(`event-${event.key}`));
        const label = `<span class="visually-hidden">, ${escapeHtml(event.label)}</span>`;
        const mark = `<span class="calendar__label" aria-hidden="true">${event.type === "monthly" ? "Gathering" : "Experience"}</span>`;
        html += hasCard
          ? `<td class="calendar__day calendar__day--${event.type}${todayClass}"><a href="#event-${event.key}" data-card="event-${event.key}"><span class="calendar__number">${day}</span>${label}${mark}</a></td>`
          : `<td class="calendar__day calendar__day--${event.type} is-past${todayClass}"><span class="calendar__number">${day}</span>${label}${mark}</td>`;
      } else {
        html += `<td class="calendar__day${todayClass}"><span class="calendar__number">${day}</span>${isToday ? '<span class="visually-hidden">, today</span>' : ""}</td>`;
      }
    }

    const blanksAfter = (7 - ((blanksBefore + daysInMonth) % 7)) % 7;
    for (let i = 0; i < blanksAfter; i++) html += "<td></td>";
    html += "</tr>";
    daysElement.innerHTML = html;

    prevButton.disabled = shown <= firstMonth;
    nextButton.disabled = shown >= lastMonth;
  }

  prevButton.addEventListener("click", () => {
    shown = new Date(shown.getFullYear(), shown.getMonth() - 1, 1);
    showMonth();
  });

  nextButton.addEventListener("click", () => {
    shown = new Date(shown.getFullYear(), shown.getMonth() + 1, 1);
    showMonth();
  });

  // Tapping a marked date opens its card
  daysElement.addEventListener("click", (event) => {
    const link = event.target.closest("a[data-card]");
    if (!link) return;
    event.preventDefault();
    openEventCard(link.dataset.card);
  });

  showMonth();

  // A link from another page straight to a card (events.html#event-...)
  if (location.hash.startsWith("#event-")) openEventCard(location.hash.slice(1));
}

/* ---------------------------------------------------------
   11. MOMENTS JOURNAL  (Events)
   A SIGNATURE MOMENT. The pages sit in a row that scrolls
   sideways: a swipe on phones, or the arrows. CSS "scroll
   snap" makes each page settle in the middle, and the page
   in view straightens up (the others keep a slight tilt).
--------------------------------------------------------- */
function setUpJournal() {
  const pagesElement = document.querySelector("#journal-pages");
  if (!pagesElement) return; // not on this page

  const pages = [...pagesElement.querySelectorAll(".journal-page")];
  const prevButton = document.querySelector("#journal-prev");
  const nextButton = document.querySelector("#journal-next");
  const countElement = document.querySelector("#journal-count");
  let current = 0;

  function goToPage(index) {
    const page = pages[index];
    if (!page) return;
    // Scroll the row so the page sits in the middle
    const left = page.offsetLeft - (pagesElement.clientWidth - page.offsetWidth) / 2;
    pagesElement.scrollTo({ left: left, behavior: prefersReducedMotion ? "auto" : "smooth" });
  }

  function markCurrent(index) {
    current = index;
    pages.forEach((page, i) => page.classList.toggle("is-current", i === index));
    countElement.textContent = `Page ${index + 1} of ${pages.length}`;
    prevButton.disabled = index === 0;
    nextButton.disabled = index === pages.length - 1;
  }

  // Watch which page is mostly in view
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) markCurrent(pages.indexOf(entry.target));
      });
    },
    { root: pagesElement, threshold: 0.6 },
  );
  pages.forEach((page) => observer.observe(page));

  prevButton.addEventListener("click", () => goToPage(current - 1));
  nextButton.addEventListener("click", () => goToPage(current + 1));

  // Arrow keys work when the journal has keyboard focus
  pagesElement.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goToPage(current + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goToPage(current - 1);
    }
  });

  markCurrent(0);
}

/* ---------------------------------------------------------
   12. ENLARGED PHOTO  (Home and Events)
   Tapping a photo button with data-full (the Home polaroids,
   the journal photos) opens it bigger, in a <dialog>.
   Close it with the Close button, Escape, or by tapping
   the dark area around the photo.
--------------------------------------------------------- */
function setUpLightbox() {
  const lightbox = document.querySelector("#lightbox");
  if (!lightbox) return; // not on this page

  const image = document.querySelector("#lightbox-image");
  const closeButton = document.querySelector("#lightbox-close");

  document.querySelectorAll("button[data-full]").forEach((button) => {
    button.addEventListener("click", () => {
      const smallImage = button.querySelector("img");
      image.src = button.dataset.full || smallImage.src;
      image.alt = smallImage.alt;
      lightbox.showModal();
    });
  });

  closeButton.addEventListener("click", () => lightbox.close());

  // A tap on the dark area (the dialog itself, not the photo) closes it
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close();
  });
}

/* ---------------------------------------------------------
   13. PLANS AND FAQ  (Membership)
   Builds the plan cards and the FAQ from data.js (SITE.plans
   and SITE.faq). Each plan's "Pay" button gets its Paystack
   link from SITE.links (see fillInLinks, section 2), so this
   runs before fillInLinks. Each FAQ question is a <details>: the
   browser opens and closes it, with no extra code.
--------------------------------------------------------- */
function setUpPlansAndFaq() {
  const plansList = document.querySelector("#plans-list");
  if (plansList) {
    plansList.innerHTML = (SITE.plans || [])
      .map(
        (plan) => `
        <li class="plan">
          <h3 class="plan__name">${escapeHtml(plan.name)}</h3>
          <p class="plan__amount">${escapeHtml(plan.perMonth)}</p>
          <p class="plan__total">${escapeHtml(plan.total)}</p>
          <a class="button button--solid plan__pay" data-link="${escapeHtml(plan.payLink)}" target="_blank" rel="noopener">Pay</a>
        </li>`,
      )
      .join("");
  }

  const faqList = document.querySelector("#faq-list");
  if (faqList) {
    faqList.innerHTML = (SITE.faq || [])
      .map(
        (item) => `
        <details class="faq__item">
          <summary class="faq__question">
            <span>${escapeHtml(item.question)}</span>
            <span class="faq__toggle" aria-hidden="true"></span>
          </summary>
          <p class="faq__answer">${item.draft ? `<span class="draft">${escapeHtml(item.answer)}</span>` : escapeHtml(item.answer)}</p>
        </details>`,
      )
      .join("");
  }
}

/* ---------------------------------------------------------
   14. MAKE YOUR GATHERED CARD  (Membership)
   A SIGNATURE MOMENT: a key card to Gathered, like a classic
   club card (inspiration 10, 11 and 12). The site opens with
   a door, and this is the key.
   - Front: "GATHERED · ABUJA", a brass key with a "G" tag,
     and "Your key" in Pinyon Script.
   - Back: the visitor's name, large, with a soft embossed
     look; a line picked at random from cardLines in data.js
     ("Try another line" picks a new one); a decorative
     barcode; "Est. 2026 · @ga.club_".
   On the page, the card shows its front and turns over to
   the back once a name is typed (the turn is in gathered.css,
   15e). "Download card" saves an Instagram story picture
   (1080 x 1920) with the front and back one above the other
   on warm wood. Nothing leaves the browser.
   The barcode is only decoration: it has no number in it.
--------------------------------------------------------- */
const CARD = {
  width: 1080, // the story picture
  height: 1920,
  faceWidth: 600, // one side of the card, drawn at this size
  faceHeight: 950,
  cream: "#F5EFDF",
  oxblood: "#4D0E12",
  brass: "#B8925A",
  serif: '"Bodoni Moda", Georgia, serif',
  sans: '"DM Sans", system-ui, sans-serif',
  script: '"Pinyon Script", "Segoe Script", cursive', // only used on this card
};

// "Random" numbers that come out the same every time, so the
// wood grain doesn't change as the name is typed
function makeRandom(seed) {
  return function () {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// The warm wood background of the story picture
function drawWood(context) {
  const { width, height } = CARD;
  const random = makeRandom(7);

  const base = context.createLinearGradient(0, 0, width, height);
  base.addColorStop(0, "#5C3B2E");
  base.addColorStop(0.5, "#4A2E24");
  base.addColorStop(1, "#38221A");
  context.fillStyle = base;
  context.fillRect(0, 0, width, height);

  // The grain: thin, slightly wavy lines down the planks
  for (let i = 0; i < 110; i++) {
    const x = random() * width;
    const sway = 6 + random() * 14;
    context.strokeStyle = random() > 0.5 ? `rgba(20, 8, 4, ${0.05 + random() * 0.08})` : `rgba(255, 210, 160, ${0.02 + random() * 0.04})`;
    context.lineWidth = 1 + random() * 2.5;
    context.beginPath();
    context.moveTo(x, 0);
    for (let y = 0; y <= height; y += 240) {
      context.quadraticCurveTo(x + (random() - 0.5) * sway * 2, y + 120, x + (random() - 0.5) * sway, y + 240);
    }
    context.stroke();
  }

  // The gaps between the planks
  context.fillStyle = "rgba(20, 8, 4, 0.35)";
  for (let x = 270; x < width; x += 270) context.fillRect(x, 0, 3, height);

  // Warm light in the middle, darker at the edges
  const light = context.createRadialGradient(width / 2, height * 0.45, 100, width / 2, height / 2, height * 0.75);
  light.addColorStop(0, "rgba(255, 200, 130, 0.14)");
  light.addColorStop(1, "rgba(15, 5, 2, 0.45)");
  context.fillStyle = light;
  context.fillRect(0, 0, width, height);
}

// Letter-spaced text (browsers without letterSpacing just
// draw it without the spacing)
function drawSpacedText(context, text, x, y, spacing) {
  if ("letterSpacing" in context) {
    context.letterSpacing = `${spacing}px`;
    // the spacing is also added after the last letter: move half
    // of it back so centred text stays centred
    const shift = context.textAlign === "center" ? spacing / 2 : 0;
    context.fillText(text, x + shift, y);
    context.letterSpacing = "0px";
  } else {
    context.fillText(text, x, y);
  }
}

// One side of the card: oxblood, with rounded corners and a
// soft sheen. (0, 0) is the card's top left corner.
function drawCardFace(context) {
  const w = CARD.faceWidth;
  const h = CARD.faceHeight;
  context.beginPath();
  context.roundRect(0, 0, w, h, 46);
  const sheen = context.createLinearGradient(0, 0, w, h);
  sheen.addColorStop(0, "#5E161B");
  sheen.addColorStop(0.55, CARD.oxblood);
  sheen.addColorStop(1, "#3E0A0E");
  context.fillStyle = sheen;
  context.fill();
}

// The brass key with its "G" tag, as a simple line drawing,
// centred on (x, y)
function drawKey(context, x, y) {
  context.save();
  context.translate(x, y);
  context.strokeStyle = CARD.brass;
  context.fillStyle = CARD.brass;
  context.lineWidth = 5;
  context.lineCap = "round";
  context.lineJoin = "round";

  // The bow (the ring you hold), top right: a ring with a
  // smaller ring inside and four little petals round it
  const bowX = 70;
  const bowY = -120;
  context.beginPath();
  context.arc(bowX, bowY, 46, 0, Math.PI * 2);
  context.stroke();
  context.beginPath();
  context.arc(bowX, bowY, 20, 0, Math.PI * 2);
  context.stroke();
  for (let i = 0; i < 4; i++) {
    const angle = Math.PI / 4 + (i * Math.PI) / 2;
    context.beginPath();
    context.arc(bowX + Math.cos(angle) * 58, bowY + Math.sin(angle) * 58, 9, 0, Math.PI * 2);
    context.stroke();
  }

  // The shaft, down to the left, with two collars near the bow
  const angle = (3 * Math.PI) / 4; // pointing down and to the left
  const dx = Math.cos(angle);
  const dy = Math.sin(angle);
  const startX = bowX + dx * 46;
  const startY = bowY + dy * 46;
  const length = 250;
  const endX = startX + dx * length;
  const endY = startY + dy * length;
  context.beginPath();
  context.moveTo(startX, startY);
  context.lineTo(endX, endY);
  context.stroke();

  // (px, py) points across the shaft
  const px = -dy;
  const py = dx;
  [18, 34].forEach((along) => {
    const cx = startX + dx * along;
    const cy = startY + dy * along;
    context.beginPath();
    context.moveTo(cx - px * 13, cy - py * 13);
    context.lineTo(cx + px * 13, cy + py * 13);
    context.stroke();
  });

  // The bit (the teeth), at the end, to one side of the shaft
  const point = (along, across) => [startX + dx * along + px * across, startY + dy * along + py * across];
  context.beginPath();
  context.moveTo(...point(length - 70, 0));
  context.lineTo(...point(length - 70, 46));
  context.lineTo(...point(length - 48, 46));
  context.lineTo(...point(length - 48, 30));
  context.lineTo(...point(length - 30, 30));
  context.lineTo(...point(length - 30, 46));
  context.lineTo(...point(length, 46));
  context.lineTo(...point(length, 0));
  context.stroke();

  // The tag, hanging from the bow on a short cord
  const tagX = 112;
  const tagY = 60;
  context.lineWidth = 3;
  context.beginPath();
  context.moveTo(bowX + 18, bowY + 42);
  context.quadraticCurveTo(tagX + 18, tagY - 120, tagX, tagY - 80);
  context.stroke();

  context.lineWidth = 5;
  context.beginPath();
  context.ellipse(tagX, tagY, 54, 76, 0, 0, Math.PI * 2);
  context.stroke();
  context.lineWidth = 2;
  context.beginPath();
  context.ellipse(tagX, tagY, 44, 66, 0, 0, Math.PI * 2);
  context.stroke();
  // the hole the cord goes through
  context.lineWidth = 3;
  context.beginPath();
  context.arc(tagX, tagY - 58, 6, 0, Math.PI * 2);
  context.stroke();

  // The "G" on the tag
  context.font = `400 108px ${CARD.script}`;
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText("G", tagX + 4, tagY + 16);

  context.restore();
}

// FRONT: "GATHERED · ABUJA", the key, "Your key"
function drawCardFront(context) {
  const w = CARD.faceWidth;
  const h = CARD.faceHeight;
  drawCardFace(context);

  context.fillStyle = CARD.cream;
  context.textAlign = "center";
  context.textBaseline = "alphabetic";
  context.font = `600 22px ${CARD.sans}`;
  drawSpacedText(context, "GATHERED · ABUJA", w / 2, 92, 7);

  drawKey(context, w / 2 - 10, h / 2 - 10);

  context.fillStyle = CARD.cream;
  context.textAlign = "center";
  context.textBaseline = "alphabetic";
  context.font = `400 112px ${CARD.script}`;
  context.fillText("Your key", w / 2, h - 96);
}

// Splits a line into rows that fit the width (letter-spaced
// capitals take more room, so the spacing is counted in)
function wrapWords(context, text, maxWidth, spacing) {
  const rows = [];
  let row = "";
  text.split(" ").forEach((word) => {
    const test = row ? `${row} ${word}` : word;
    const width = context.measureText(test).width + test.length * spacing;
    if (width > maxWidth && row) {
      rows.push(row);
      row = word;
    } else {
      row = test;
    }
  });
  if (row) rows.push(row);
  return rows;
}

// A number made from text, so each name gets its own barcode
function hashText(text) {
  let hash = 2166136261;
  for (const letter of text) {
    hash ^= letter.codePointAt(0);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

// A decorative barcode: bars of different widths, centred on x.
// It's only decoration: there's no number in it.
function drawBarcode(context, x, y, width, height, seedText) {
  const random = makeRandom(hashText(seedText || "Gathered"));
  context.fillStyle = "rgba(245, 239, 223, 0.85)";
  let left = x - width / 2;
  const right = x + width / 2;
  while (left < right) {
    const bar = 2 + Math.floor(random() * 3) * 2; // 2, 4 or 6 wide
    if (left + bar > right) break;
    context.fillRect(left, y, bar, height);
    left += bar + 3 + Math.floor(random() * 3) * 2; // the gap
  }
}

// BACK: the name (embossed), the line, the barcode,
// "Est. 2026 · @ga.club_"
function drawCardBack(context, name, line) {
  const w = CARD.faceWidth;
  const h = CARD.faceHeight;
  drawCardFace(context);

  context.textAlign = "center";
  context.textBaseline = "alphabetic";
  context.fillStyle = CARD.cream;
  context.font = `600 22px ${CARD.sans}`;
  drawSpacedText(context, "GATHERED", w / 2, 92, 7);

  // The name: as big as fits
  const shownName = name || "Your name";
  let size = 104;
  context.font = `500 ${size}px ${CARD.serif}`;
  while (context.measureText(shownName).width > w - 110 && size > 40) {
    size -= 4;
    context.font = `500 ${size}px ${CARD.serif}`;
  }
  const nameY = 330;

  // The embossed look (like inspiration 11): a dark edge below
  // and to the right, a light edge above and to the left, then
  // the letters in a soft cream gradient
  context.fillStyle = "rgba(20, 3, 5, 0.6)";
  context.fillText(shownName, w / 2 + 2.5, nameY + 3);
  context.fillStyle = "rgba(255, 245, 225, 0.35)";
  context.fillText(shownName, w / 2 - 1.5, nameY - 1.5);
  const letters = context.createLinearGradient(0, nameY - size, 0, nameY);
  letters.addColorStop(0, "#FFF8EA");
  letters.addColorStop(1, "#D9CBB0");
  context.fillStyle = name ? letters : "rgba(245, 239, 223, 0.35)";
  context.fillText(shownName, w / 2, nameY);

  // A small brass chevron, then the line from data.js, in
  // letter-spaced capitals, on up to three rows
  context.strokeStyle = CARD.brass;
  context.lineWidth = 3;
  context.lineCap = "round";
  context.beginPath();
  context.moveTo(w / 2 - 16, 508);
  context.lineTo(w / 2, 492);
  context.lineTo(w / 2 + 16, 508);
  context.stroke();

  context.fillStyle = CARD.cream;
  context.font = `500 24px ${CARD.sans}`;
  // The rows are kept even: the width is narrowed for as long
  // as the line still fits on the same number of rows
  const text = (line || "").toUpperCase();
  let maxWidth = w - 130;
  let rows = wrapWords(context, text, maxWidth, 4);
  while (maxWidth > 200 && wrapWords(context, text, maxWidth - 10, 4).length === rows.length) {
    maxWidth -= 10;
  }
  rows = wrapWords(context, text, maxWidth, 4).slice(0, 3);
  rows.forEach((row, i) => {
    drawSpacedText(context, row, w / 2, 560 + i * 42, 4);
  });

  // The decorative barcode
  drawBarcode(context, w / 2, 700, 300, 64, name);

  // The bottom line
  context.fillStyle = "rgba(245, 239, 223, 0.75)";
  context.font = `500 21px ${CARD.sans}`;
  drawSpacedText(context, "Est. 2026 · @ga.club_", w / 2, h - 80, 3);
}

// Draws one side at (x, y), at the given width, with a soft
// shadow under it (for the story picture)
function drawFaceAt(context, x, y, width, drawSide) {
  const scale = width / CARD.faceWidth;
  context.save();
  context.translate(x, y);
  context.scale(scale, scale);
  context.save();
  context.shadowColor = "rgba(15, 5, 2, 0.55)";
  context.shadowBlur = 50;
  context.shadowOffsetY = 24;
  context.beginPath();
  context.roundRect(0, 0, CARD.faceWidth, CARD.faceHeight, 46);
  context.fillStyle = CARD.oxblood;
  context.fill();
  context.restore();
  drawSide(context);
  context.restore();
}

// The story picture: front above back, on wood
function drawStory(context, name, line) {
  drawWood(context);
  const faceWidth = 520;
  const faceHeight = (faceWidth / CARD.faceWidth) * CARD.faceHeight; // about 823
  const gap = 64;
  const top = (CARD.height - (faceHeight * 2 + gap)) / 2;
  const left = (CARD.width - faceWidth) / 2;
  drawFaceAt(context, left, top, faceWidth, drawCardFront);
  drawFaceAt(context, left, top + faceHeight + gap, faceWidth, (c) => drawCardBack(c, name, line));
}

function setUpCardMaker() {
  const frontCanvas = document.querySelector("#card-front");
  const backCanvas = document.querySelector("#card-back");
  if (!frontCanvas || !backCanvas || !frontCanvas.getContext) return; // not on this page

  const front = frontCanvas.getContext("2d");
  const back = backCanvas.getContext("2d");
  const card = document.querySelector("#key-card");
  const form = document.querySelector("#card-form");
  const input = document.querySelector("#card-name");
  const downloadButton = document.querySelector("#card-download");
  const shareButton = document.querySelector("#card-share");
  const lineButton = document.querySelector("#card-line");
  let hadName = false;

  // THE LINE ON THE BACK: one picked at random from data.js,
  // and a different one each time "Try another line" is tapped
  const lines = (SITE.cardLines || []).filter(Boolean);
  let line = "";

  function pickLine() {
    if (lines.length === 0) return "";
    if (lines.length === 1) return lines[0];
    let next = line;
    while (next === line) next = lines[Math.floor(Math.random() * lines.length)];
    return next;
  }

  line = pickLine();

  // The name as typed, without spaces at either end
  function getName() {
    return input.value.trim();
  }

  function redraw() {
    const name = getName();
    front.clearRect(0, 0, CARD.faceWidth, CARD.faceHeight);
    back.clearRect(0, 0, CARD.faceWidth, CARD.faceHeight);
    drawCardFront(front);
    drawCardBack(back, name, line);
    backCanvas.setAttribute(
      "aria-label",
      name
        ? `The back of your Gathered card: ${name}, then "${line}", a decorative barcode, and Est. 2026, @ga.club_`
        : "The back of your Gathered card, waiting for a name",
    );
    downloadButton.disabled = !name;
    shareButton.disabled = !name;

    // Turn to the back when a name is first typed, and back to
    // the front if it's cleared
    if (name && !hadName) card.classList.add("is-flipped");
    if (!name && hadName) card.classList.remove("is-flipped");
    hadName = Boolean(name);
  }

  // Tapping the card turns it over by hand
  card.addEventListener("click", () => card.classList.toggle("is-flipped"));

  // "Try another line": a new line, and the card shows its back
  if (lines.length < 2) lineButton.hidden = true;
  lineButton.addEventListener("click", () => {
    line = pickLine();
    redraw();
    card.classList.add("is-flipped");
  });

  // A file name like "gathered-card-ada.png"
  function getFileName() {
    const safe = getName().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    return `gathered-card-${safe || "you"}.png`;
  }

  // The story picture as a file (a "blob"), drawn on a canvas
  // that isn't on the page
  function getPicture() {
    const story = document.createElement("canvas");
    story.width = CARD.width;
    story.height = CARD.height;
    drawStory(story.getContext("2d"), getName(), line);
    return new Promise((resolve) => story.toBlob(resolve, "image/png"));
  }

  downloadButton.addEventListener("click", async () => {
    const picture = await getPicture();
    const address = URL.createObjectURL(picture);
    const link = document.createElement("a");
    link.href = address;
    link.download = getFileName();
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(address), 1000);
  });

  // "Share" only appears if this phone can share a picture file
  const testFile = new File([""], "test.png", { type: "image/png" });
  if (navigator.canShare && navigator.canShare({ files: [testFile] })) {
    shareButton.hidden = false;
    shareButton.addEventListener("click", async () => {
      const picture = await getPicture();
      const file = new File([picture], getFileName(), { type: "image/png" });
      try {
        await navigator.share({ files: [file], text: "Tag @ga.club_" });
      } catch (error) {
        // The visitor closed the share menu: nothing to do
      }
    });
  }

  input.addEventListener("input", redraw);
  // Pressing Enter in the box doesn't reload the page
  form.addEventListener("submit", (event) => event.preventDefault());

  // Draw now, then again once the fonts have loaded (a canvas
  // can only use a font the page has already downloaded)
  redraw();
  if (document.fonts) {
    Promise.all([
      document.fonts.load(`500 104px ${CARD.serif}`),
      document.fonts.load(`400 112px ${CARD.script}`),
      document.fonts.load(`600 22px ${CARD.sans}`),
      document.fonts.load(`500 24px ${CARD.sans}`),
    ]).then(redraw, redraw);
  }
}

/* ---------------------------------------------------------
   15. TALLY FORM  (Get involved)
   The suggestion form is a Tally form in an <iframe>. This
   loads Tally's own small script, which shows the form and
   keeps its height fitted to the questions. If the script
   can't load, the form is shown anyway at a fixed height.
--------------------------------------------------------- */
function setUpTallyForm() {
  const frames = document.querySelectorAll("iframe[data-tally-src]");
  if (frames.length === 0) return; // not on this page

  function showForms() {
    if (typeof Tally !== "undefined") {
      Tally.loadEmbeds();
    } else {
      frames.forEach((frame) => {
        if (!frame.src) frame.src = frame.dataset.tallySrc;
      });
    }
  }

  const script = document.createElement("script");
  script.src = "https://tally.so/widgets/embed.js";
  script.onload = showForms;
  script.onerror = showForms;
  document.body.append(script);
}

/* ---------------------------------------------------------
   16. ARCHED PHOTO ROW  (Home)
   On phones and tablets the row scrolls sideways. It starts
   with the oxblood card in the middle of the screen. (On
   laptops it doesn't scroll, so there's nothing to do.)
--------------------------------------------------------- */
function setUpArchRow() {
  const row = document.querySelector("#arch-row");
  if (!row) return; // not on this page

  const card = row.querySelector(".arch--card");

  function centreTheCard() {
    row.scrollLeft = card.offsetLeft - (row.clientWidth - card.offsetWidth) / 2;
  }

  centreTheCard();
  // Once the photos have loaded, in case anything moved
  window.addEventListener("load", centreTheCard);
}

/* ---------------------------------------------------------
   17. START EVERYTHING
   Both script tags use "defer", so this runs once the HTML
   has loaded. Features not on the current page simply
   skip themselves.
--------------------------------------------------------- */
setUpReviewMarks();
setUpPlansAndFaq(); // first: it makes "Pay" buttons that fillInLinks fills in
fillInLinks();
setUpMobileMenu();
setUpHeaderShadow();
updateFooterYear();
setUpWelcomeDoor();
setUpCountdown();
setUpConversationCards();
setUpScrollStory();
setUpComingUp();
setUpJournal();
setUpLightbox();
setUpArchRow();
setUpCardMaker();
setUpTallyForm();
