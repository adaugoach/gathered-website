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
   - cardLines         the lines on the Gathered card (Membership)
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
  showReviewMarks: false,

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

    suggestionForm: "https://tally.so/r/4aL9Mk", // also embedded on Get involved

    // The application form: every "Apply to join" button (Membership)
    applyForm: "https://tally.so/r/NqLMYW",

    // Paystack payment links: the "Pay" buttons (Membership)
    paystackMonthly: "https://paystack.shop/pay/gathered-monthly",
    paystackQuarterly: "https://paystack.shop/pay/gathered-quarterly",
    paystackAnnual: "https://paystack.shop/pay/gathered-annual",
    paystackFounding: "https://paystack.shop/pay/gathered-founding", // the founding member offer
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
      perMonth  the price per month, shown large
      total     the total price, shown underneath
      payLink   which Paystack link (in links, above) its "Pay"
                button opens
    Write prices with commas: "₦10,000".
  */
  plans: [
    { name: "Monthly", perMonth: "₦10,000 / month", total: "₦10,000 a month", payLink: "paystackMonthly" },
    { name: "Quarterly", perMonth: "₦8,667 / month", total: "₦26,000 every 3 months", payLink: "paystackQuarterly" },
    { name: "Annual", perMonth: "₦8,333 / month", total: "₦100,000 a year", payLink: "paystackAnnual" },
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
      // the same three steps as How to join (membership.html)
      answer: "Fill in a short form telling us a little about you. Choose your plan above and tap Pay. Payments go through Paystack, so your money is handled securely. Straight after paying, you'll see your welcome message with the links to our WhatsApp channel and members' group.",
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
      answer: "Finger foods, drinks, good conversation and a few light activities to help people connect. There's no pressure to perform. Just come and meet people.",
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
    GATHERED CARD LINES (Membership)
    The back of the Gathered card shows one of these, picked at
    random each time a card is made. "Try another line" picks
    another. One line per row, in quotes, each followed by a
    comma. Keep them short: up to about 50 letters fits on three rows.

    Adaugo's 15 lines.
  */
  cardLines: [
    "Came for the finger foods. Stayed for the people.",
    "Showed up alone. Left with a table.",
    "Strangers at 7. Group chat by 10.",
    "Talks to strangers. On purpose.",
    "First Saturday? Already booked.",
    "Fluent in small talk and deep talk.",
    "Certified good company.",
    "Collector of good conversations.",
    "I came, I sat, I Gathered.",
    "Social battery: fully charged.",
    "Proof that making friends as an adult is possible.",
    "Seat saved. Always.",
    "Here for the people, not the phone.",
    "Good people. Better stories.",
    "My kind of people found me.",
  ],

  /*
    CONVERSATION CARDS (Home)
    20 questions, one per line, in quotes, each followed by a
    comma. Every question is drawn once before any repeats.
    questionsArePlaceholders: set it back to true only if these
    are ever swapped for stand-ins (cards then say "Placeholder
    question" while review marks are on).
  */
  questionsArePlaceholders: false,
  conversationQuestions: [
    "If you had a free Saturday in Abuja, how would you spend it?",
    "What's a small thing that instantly makes your day better?",
    "What's a song that takes you straight back to a moment in your life?",
    "What's the most interesting conversation you've had with a stranger?",
    "What's a hill you're willing to die on?",
    "What did you want to be as a child, and how close did you get?",
    "What's something you're quietly proud of?",
    "What's something people often get wrong about you?",
    "If your friends described you in three words, what would they say? Would you agree?",
    "What's harder for you: making new friends or keeping old ones?",
    "What does a good friendship look like to you?",
    "What's the best advice you've ever ignored?",
    "What's something you changed your mind about this past year?",
    "What's a risk you took that changed your life?",
    "What's a place that feels like home to you, and why?",
    "Who shaped who you are today, and do they know it?",
    "When did you last feel completely like yourself?",
    "What's the kindest thing a stranger has done for you?",
    "What's one thing you'd tell yourself a year ago?",
    "What are you most looking forward to this year?",
  ],
};
