/* ==========================================
   GATHERED
   Main JavaScript Application
========================================== */

/* 1. CONFIGURATION */

const gatheredConfig = {
  name: "Gathered",
  tagline: "Intentional Gatherings. Meaningful Connections.",
  currency: "NGN",
  whatsappLink: "https://whatsapp.com/channel/0029VbDl2kO1yT2ISlxTfa1n",
  storageKey: "gatheredSuggestions",
};

/* 2. EVENTS DATA */

const events = [
  {
    id: 1,
    name: "Gathered Tennis Social",
    category: "SPORTS & SOCIAL",

    description:
      "A relaxed tennis experience for beginners and enthusiasts. Meet new people, enjoy friendly games, switch partners and unwind over drinks. Racket use and a complimentary drink included",

    date: "2027-01-16",
    venue: "Venue to be announced",
    price: 15000,

    image: "images/tennis-event-reference.jpeg",
    imageAlt: "Tennis court for the Gathered Tennis Social",

    registrationOpen: true,
    priceToBeAnnounced: false,
  },

  {
    id: 2,
    name: "The Art Affair",
    category: "ART & CULTURE",

    description:
      "An intimate art-viewing experience bringing together art lovers, curious minds and creative people. Explore artworks, discover emerging talent and enjoy good conversation",

    date: "2027-01-30",
    venue: "Venue to be announced",
    price: null,

    image: "images/art-gallery-reference.jpeg",
    imageAlt: "Art gallery space for The Art Affair",

    registrationOpen: true,
    priceToBeAnnounced: true,
  },
];

/* 3. MEMBERSHIP DATA */

const memberships = [
  {
    id: 1,
    name: "Monthly Membership",
    price: 7000,
    billingPeriod: "Monthly",
    description: "Your monthly pass to the Gathered community.",
    benefits: [
      "Access to community activities",
      "Priority event announcements",
      "Opportunities to connect with members",
      "Access to member-only conversations",
    ],
    available: true,
  },
  {
    id: 2,
    name: "Two-Month Membership",
    price: 12000,
    billingPeriod: "2 Months",
    description: "Two months of intentional gatherings and connections.",
    benefits: [
      "Access to community activities",
      "Priority event announcements",
      "Opportunities to connect with members",
      "Access to member-only conversations",
    ],
    available: true,
  },
  {
    id: 3,
    name: "Annual Membership",
    price: 80000,
    billingPeriod: "Yearly",
    description: "A full year of meaningful connections and experiences.",
    benefits: [
      "Access to community activities",
      "Priority event announcements",
      "Opportunities to connect with members",
      "Access to member-only conversations",
      "Additional annual member perks",
    ],
    available: true,
  },
];

/* 4. DOM ELEMENTS */

const eventContainer = document.querySelector("#event-container");

const membershipContainer = document.querySelector("#membership-container");

const suggestionForm = document.querySelector("#suggestion-form");

const suggestionFeedback = document.querySelector("#suggestion-feedback");

const nameInput = document.querySelector("#name");

const emailInput = document.querySelector("#email");

const categoryInput = document.querySelector("#category");

const messageInput = document.querySelector("#message");

const navigation = document.querySelector("nav");

const navigationList = document.querySelector("nav ul");

let isSubmittingSuggestion = false;

/* 5. UTILITY FUNCTIONS */

function formatPrice(price) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: gatheredConfig.currency,
    maximumFractionDigits: 0,
  }).format(price);
}

function formatDate(date) {
  if (!date) {
    return "Date to be announced";
  }

  const parsedDate = new Date(date + "T00:00:00");

  if (Number.isNaN(parsedDate.getTime())) {
    return "Date to be announced";
  }

  return new Intl.DateTimeFormat("en-NG", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(parsedDate);
}

function getToday() {
  const today = new Date();

  today.setHours(0, 0, 0, 0);

  return today;
}

function isValidEventDate(date) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return false;
  }

  const parsedDate = new Date(date + "T00:00:00");

  return (
    !Number.isNaN(parsedDate.getTime()) &&
    parsedDate.toISOString().slice(0, 10) === date
  );
}

function createElement(tag, className, text) {
  const element = document.createElement(tag);

  if (className) {
    element.className = className;
  }

  if (text !== undefined && text !== null) {
    element.textContent = text;
  }

  return element;
}

function createExternalLink(text, url, className) {
  const link = createElement("a", className, text);

  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";

  return link;
}

/* 6. EVENT FUNCTIONS */

function getUpcomingEvents() {
  return events
    .filter((event) => {
      if (!isValidEventDate(event.date)) {
        return false;
      }

      const eventDate = new Date(event.date + "T00:00:00");

      return eventDate >= getToday();
    })
    .sort((a, b) => a.date.localeCompare(b.date));
}

function createEventCard(event) {
  const card = createElement("article", "event-card");

  // Event image

  const image = createElement("img", "event-image");

  image.src = event.image;
  image.alt = event.imageAlt;
  image.loading = "lazy";

  image.onerror = () => {
    image.style.display = "none";
  };

  // Event category

  const category = createElement("span", "event-category", event.category);

  // Event name

  const title = createElement("h3", "", event.name);

  // Event description

  const description = createElement("p", "", event.description);

  // Event date

  const date = createElement("p", "event-date", formatDate(event.date));

  // Event venue

  const venue = createElement("p", "event-venue", event.venue);

  // Event ticket price

  const price = createElement(
    "p",
    "event-price",
    event.priceToBeAnnounced || event.price === null
      ? "Ticket Price: To be announced"
      : `Ticket Price: ${formatPrice(event.price)}`,
  );

  // Registration button

  const enquiryButton = createExternalLink(
    "Enquire About Event",
    gatheredConfig.whatsappLink,
    "event-button",
  );

  // Assemble event card

  card.append(
    image,
    category,
    title,
    description,
    date,
    venue,
    price,
    enquiryButton,
  );

  return card;
}

/* THIRD EVENT CARD */

function createComingSoonCard() {
  const card = createElement("article", "event-card coming-soon-card");

  const category = createElement("span", "event-category", "MORE EXPERIENCES");

  const title = createElement("h3", "", "More Gatherings Coming Soon");

  const description = createElement(
    "p",
    "",
    "We're always thinking about new experiences, interesting places and people to bring together. Stay tuned for what's next",
  );

  const button = createElement("a", "event-button", "Join the Community");

  button.href = gatheredConfig.whatsappLink;
  button.target = "_blank";
  button.rel = "noopener noreferrer";

  card.append(category, title, description, button);

  return card;
}

/* DISPLAY EVENTS */

function displayEvents() {
  if (!eventContainer) return;

  eventContainer.replaceChildren();

  const upcomingEvents = getUpcomingEvents();

  if (upcomingEvents.length === 0) {
    eventContainer.append(
      createElement(
        "p",
        "empty-message",
        "No upcoming events at the moment. Check back soon",
      ),
    );

    return;
  }

  upcomingEvents.forEach((event) => {
    eventContainer.append(createEventCard(event));
  });

  // Third card: future experiences to be announced

  eventContainer.append(createComingSoonCard());
}

/* 7. MEMBERSHIP FUNCTIONS */

function createMembershipCard(membership) {
  const card = createElement("article", "membership-card");

  const title = createElement("h3", "", membership.name);

  const description = createElement("p", "", membership.description);

  const price = createElement(
    "h4",
    "",
    `${formatPrice(membership.price)} / ${membership.billingPeriod}`,
  );

  const benefitsHeading = createElement("h4", "", "Membership Benefits");

  const benefitsList = createElement("ul");

  membership.benefits.forEach((benefit) => {
    benefitsList.append(createElement("li", "", benefit));
  });

  card.append(title, description, price, benefitsHeading, benefitsList);

  if (membership.available) {
    const enquiryButton = createElement(
      "a",
      "membership-button",
      "Enquire About Membership",
    );

    enquiryButton.href = "#contact";

    card.append(enquiryButton);
  }

  return card;
}

function displayMemberships() {
  if (!membershipContainer) return;

  membershipContainer.replaceChildren();

  memberships.forEach((membership) => {
    if (membership.available) {
      membershipContainer.append(createMembershipCard(membership));
    }
  });
}

/* 8. SUGGESTION FORM */

function showSuggestionFeedback(message, type) {
  if (!suggestionFeedback) return;

  suggestionFeedback.textContent = message;

  suggestionFeedback.className = `suggestion-feedback ${type}`;

  suggestionFeedback.setAttribute(
    "role",
    type === "error" ? "alert" : "status",
  );

  suggestionFeedback.setAttribute("aria-live", "polite");
}

function getSavedSuggestions() {
  try {
    const savedData = localStorage.getItem(gatheredConfig.storageKey);

    if (!savedData) return [];

    const parsedData = JSON.parse(savedData);

    return Array.isArray(parsedData) ? parsedData : [];
  } catch (error) {
    console.error("Could not retrieve saved suggestions:", error);

    return null;
  }
}

function saveSuggestion(suggestion) {
  try {
    const existingSuggestions = getSavedSuggestions();

    if (existingSuggestions === null) {
      return false;
    }

    existingSuggestions.push(suggestion);

    localStorage.setItem(
      gatheredConfig.storageKey,
      JSON.stringify(existingSuggestions),
    );

    return true;
  } catch (error) {
    console.error("Could not save suggestion:", error);

    return false;
  }
}

function handleSuggestionSubmission(event) {
  event.preventDefault();

  if (isSubmittingSuggestion) return;

  if (!suggestionForm.reportValidity()) return;

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const category = categoryInput.value;
  const message = messageInput.value.trim();

  if (!name || !email || !category || !message) {
    showSuggestionFeedback("Please complete all fields", "error");

    return;
  }

  if (message.length < 5) {
    showSuggestionFeedback("Please provide a little more detail", "error");

    return;
  }

  isSubmittingSuggestion = true;

  const submitButton = suggestionForm.querySelector('button[type="submit"]');

  if (submitButton) {
    submitButton.disabled = true;
    submitButton.textContent = "Submitting...";
  }

  const suggestion = {
    id:
      window.crypto && window.crypto.randomUUID
        ? window.crypto.randomUUID()
        : String(Date.now()),

    name,
    email,
    category,
    message,

    submittedAt: new Date().toISOString(),
  };

  const saved = saveSuggestion(suggestion);

  if (saved) {
    showSuggestionFeedback(
      "Thank you! Your suggestion has been saved on this device",
      "success",
    );

    suggestionForm.reset();
  } else {
    showSuggestionFeedback(
      "We could not save your suggestion. Please try again",
      "error",
    );
  }

  isSubmittingSuggestion = false;

  if (submitButton) {
    submitButton.disabled = false;
    submitButton.textContent = "Submit Suggestion";
  }
}

/* 9. MOBILE NAVIGATION */

function createMobileMenuButton() {
  if (!navigation || !navigationList) return;

  // Prevent duplicate buttons

  if (navigation.querySelector(".mobile-menu-button")) {
    return;
  }

  const menuButton = createElement("button", "mobile-menu-button", "☰");

  menuButton.type = "button";

  menuButton.setAttribute("aria-label", "Open navigation menu");

  menuButton.setAttribute("aria-expanded", "false");

  menuButton.setAttribute("aria-controls", "main-navigation");

  navigationList.id = "main-navigation";

  navigation.insertBefore(menuButton, navigationList);

  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";

    menuButton.setAttribute("aria-expanded", String(!isOpen));

    menuButton.textContent = isOpen ? "☰" : "✕";

    menuButton.setAttribute(
      "aria-label",
      isOpen ? "Open navigation menu" : "Close navigation menu",
    );

    navigation.classList.toggle("navigation-open", !isOpen);
  });
}

function closeMobileMenu() {
  if (!navigation) return;

  navigation.classList.remove("navigation-open");

  const menuButton = navigation.querySelector(".mobile-menu-button");

  if (menuButton) {
    menuButton.setAttribute("aria-expanded", "false");

    menuButton.setAttribute("aria-label", "Open navigation menu");

    menuButton.textContent = "☰";
  }
}

/* 10. SMOOTH SCROLLING */

function enableSmoothScrolling() {
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const targetElement = document.querySelector(targetId);

      if (!targetElement) return;

      event.preventDefault();

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      targetElement.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "start",
      });

      closeMobileMenu();
    });
  });
}

function enableKeyboardNavigation() {
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMobileMenu();
    }
  });
}

/* 11. SCROLL REVEAL ANIMATIONS */

function enableScrollAnimations() {
  const sections = document.querySelectorAll("main > section");

  if (!("IntersectionObserver" in window)) {
    sections.forEach((section) => {
      section.classList.add("is-visible");
    });

    return;
  }

  const observer = new IntersectionObserver(
    (entries, observerInstance) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");

          observerInstance.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
    },
  );

  sections.forEach((section) => {
    if (section.id !== "home") {
      section.classList.add("reveal");

      observer.observe(section);
    }
  });
}

/* 12. FOOTER */

function updateFooterYear() {
  const yearElement = document.querySelector("#copyright-year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
}

/* 13. ACCESSIBILITY */

function improveSectionAccessibility() {
  const sections = document.querySelectorAll("main section");

  sections.forEach((section) => {
    if (!section.hasAttribute("tabindex")) {
      section.setAttribute("tabindex", "-1");
    }
  });
}

/* 14. EVENT LISTENERS */

if (suggestionForm) {
  suggestionForm.addEventListener("submit", handleSuggestionSubmission);
}

/* 15. INITIALIZE WEBSITE */

function initializeGathered() {
  try {

    displayMemberships();

    createMobileMenuButton();

    enableSmoothScrolling();

    enableKeyboardNavigation();

    enableScrollAnimations();

    updateFooterYear();

    improveSectionAccessibility();

    console.log("Gathered website initialized successfully.");
  } catch (error) {
    console.error("An error occurred while initializing Gathered:", error);
  }
}

initializeGathered();
