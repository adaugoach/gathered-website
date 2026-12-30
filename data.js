/* =========================================================
   GATHERED · data.js
   ---------------------------------------------------------
   This is the file to edit when details change.
   You shouldn't need to touch gathered.js for everyday updates.

   What is where:
   - links             every link on the site
   - monthlyGatherings the dates (Home countdown and Events calendar)
   - experiences       the Experiences (Events)
   - doorLaterLine     the Welcome door (Home)
   - conversationQuestions  the conversation cards (Home)
========================================================= */

const SITE = {
  /*
    REVIEW MARKS
    true  = draft wording is underlined in blue, placeholder links
            get a dashed outline, and the "step" notes are visible.
    false = the clean, finished look. Set this to false before the
            site goes live.
  */
  showReviewMarks: true,

  /*
    LINKS
    Any link in index.html with data-link="name" gets its address from
    here. Change a link once and it updates everywhere on the page.

    null = PLACEHOLDER (link to come). The button is shown but does
    nothing, and a "Link coming soon" note appears when hovered.
  */
  links: {
    instagram: "https://instagram.com/ga.club_",
    x: "https://x.com/GatheredAbuja",
    whatsappChannel: "https://whatsapp.com/channel/0029VbDl2kO1yT2ISlxTfa1n",
    volunteerForm: "https://tally.so/r/jeLGXR",
    partnerEmail: "mailto:gatheredabuja@gmail.com",

    // PLACEHOLDERS: still to come
    membershipForm: null,
    suggestionForm: null, // a Tally form
    paystackMonthly: null,
    paystackTwoMonths: null,
    paystackAnnual: null,
  },

  /*
    MONTHLY GATHERINGS (the countdown on Home)
    They're on the first Saturday of every month, worked out
    automatically. Dates are written year-month-day: "2027-02-06".

    startDate  the first Monthly Gathering. Nothing before it.

    skip       months with no Monthly Gathering, written
               year-month. Example: skip: ["2027-04"]
               For more than one: skip: ["2027-04", "2027-08"]

    changes    a different date for one month. On the left, the
               month; on the right, the new date. Example:
                 changes: {
                   "2027-05": "2027-05-08",
                 },
  */
  monthlyGatherings: {
    startDate: "2027-02-06",
    skip: [],
    changes: {},
  },

  /*
    EXPERIENCES (Events: the calendar and the event cards)
    One Experience per { ... }, each followed by a comma.
    Dates are written year-month-day: "2027-03-20".
    Leave out anything you don't know yet, or write null.

      name      what it is, e.g. "Tennis social"
      date      the day: it's marked on the calendar
      time      e.g. "4pm" (optional)
      venue     where (optional; the copy says venues are shared
                with members and ticket holders before each event)
      price     the ticket price, e.g. "₦..." (optional)
      details   a sentence or two about it (optional)
      ticketLink  a link to buy tickets, or null (optional)

    Example, ready to copy:
      {
        name: "Tennis social",
        date: "2027-03-20",
        time: "4pm",
        venue: null,
        price: null,
        details: "An afternoon of doubles, then drinks.",
        ticketLink: null,
      },

    PLACEHOLDER: while this list is empty, the Events page shows one
    "The next Experience: name, date and venue to come" card.
    Past Experiences drop off by themselves after their date.
  */
  experiences: [],

  /*
    WELCOME DOOR (Home)
    The playful line shown when someone taps "Maybe later".
    After it appears, the door opens by itself a moment later.
  */
  doorLaterLine: "No pressure. We saved you a seat anyway.",

  /*
    CONVERSATION CARDS (Home)
    One question per line, in quotes, each followed by a comma.
    Every question is drawn once before any repeats.

    PLACEHOLDERS: these are stand-ins until Adaugo sends the real
    questions. While questionsArePlaceholders is true (and review
    marks are on), each card says "Placeholder question".
    Set it to false once the real questions are in.
  */
  questionsArePlaceholders: true,
  conversationQuestions: [
    "What's something you've always wanted to try but never had the people to do it with?",
    "What's your favourite spot in Abuja that most people don't know about?",
    "What did you love doing as a child that you'd still enjoy now?",
    "What's the best meal you've had this year?",
    "If you could learn one new skill this month, what would it be?",
    "What's a small thing that always makes your week better?",
    "Where would you go on a road trip from Abuja?",
    "What's something you changed your mind about recently?",
  ],
};
