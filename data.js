/* =========================================================
   GATHERED · data.js
   ---------------------------------------------------------
   This is the file to edit when details change.
   You shouldn't need to touch gathered.js for everyday updates.

   Later steps will add events, plans, FAQ and conversation
   questions here too.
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
};
