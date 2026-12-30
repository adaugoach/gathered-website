/* =========================================================
   GATHERED · data.js
   ---------------------------------------------------------
   This is the file to edit when details change.
   You shouldn't need to touch gathered.js for everyday updates.

   What is where:
   - links             every link on the site
   - monthlyGatherings the dates (Home countdown and Events calendar)
   - experiences       the Experiences (Events)
   - plans             the membership prices (Membership)
   - faq               the questions and answers (Membership)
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
    suggestionForm: null, // a Tally form

    // Paystack payment links: the "Pay" buttons (Membership)
    paystackMonthly: null,
    paystackTwoMonths: null,
    paystackAnnual: null,
    paystackFounding: null, // the founding member offer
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
    MEMBERSHIP PLANS (Membership)
    Prices from the website copy. One plan per { ... }.
      name      the plan's name
      price     the price, as shown
      per       what the price is for, e.g. "a month" (or "")
      worksOut  what it works out at per month
      payLink   which Paystack link (in links, above) its "Pay"
                button opens
    Write prices with commas: "₦10,000".
  */
  plans: [
    { name: "Monthly", price: "₦10,000", per: "a month", worksOut: "₦10,000 / month", payLink: "paystackMonthly" },
    { name: "Two months", price: "₦18,000", per: "for two months", worksOut: "₦9,000 / month", payLink: "paystackTwoMonths" },
    { name: "Annual", price: "₦100,000", per: "a year", worksOut: "about ₦8,330 / month", payLink: "paystackAnnual" },
  ],

  /*
    FAQ (Membership)
    From the copy. One question per { ... }.
    To add one, copy a line and change the words.
    draft: true marks an answer for review (underlined in blue
    while review marks are on). Delete it once you're happy.
  */
  faq: [
    {
      question: "Who is Gathered for?",
      answer: "Adults aged 18 and over in Abuja who want to meet new people and try new things. Gathered is for everyone, men and women alike.",
    },
    {
      question: "How do I join?",
      answer: "Choose your plan, tap Pay and pay securely on Paystack. Then check your email for your welcome message with the WhatsApp channel and members' group links.",
      draft: true, // rewritten for the new way of joining
    },
    {
      question: "Do I need to come with a friend?",
      answer: "No. Gathered is built for people who want to make new ones.",
    },
    {
      question: "Can I bring a friend?",
      answer: "Yes. Members can buy plus-one tickets, and friends who aren't members can come as guests.",
    },
    {
      question: "What happens at a Monthly Gathering?",
      answer: "Small chops, drinks, good conversation and a few light activities to help people connect. There's no pressure to perform. Just come and meet people.",
    },
    {
      question: "Where do gatherings happen?",
      answer: "We share the venue with members and ticket holders before each event.",
    },
    {
      question: "Can I get a refund?",
      answer: "Memberships and Experience tickets aren't refundable. If you can't make an Experience, you can transfer your ticket to someone else. Just tell us their name at least 48 hours before the event.",
    },
  ],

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
