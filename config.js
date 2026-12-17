/* =====================================================================
   WEDDING CONFIGURATION — the ONLY file you need to edit for a new couple.
   Every piece of text, date, image and link on the site comes from here.
   Replace each [PLACEHOLDER] with your own details.
   ===================================================================== */
window.WEDDING_CONFIG = {
  /* ---------- Couple ---------- */
  couple: {
    groomName: "[GROOM_NAME]",          // e.g. "Arjun Menon"
    brideName: "[BRIDE_NAME]",          // e.g. "Meera Nair"
    coupleNames: "[COUPLE_NAMES]",      // used in the signature: "Arjun & Meera"
    groomPhoto: "assets/images/photos/groom.svg",   // [COUPLE_PHOTO] – swap for .jpg/.png
    bridePhoto: "assets/images/photos/bride.svg",   // [COUPLE_PHOTO]
  },

  /* ---------- Opening (door) screen ---------- */
  intro: {
    invitedLine: "You are cordially invited to the",
    heading: "Wedding Celebration",                   // [INVITATION_HEADING]
    connector: "of",
    tapLabel: "Tap to Open",
    scrollHint: "Scroll",
    skipLabel: "Skip",
    // Doors stay closed until the guest taps "Tap to Open".
    // After they open, the invitation text plays; if the guest does not scroll, the page glides
    // smoothly through the doorway into the invitation after this delay:
    autoEnterAfterMs: 6000,
  },

  /* ---------- Hero (first screen of the invitation) ---------- */
  hero: {
    invitedLine: "You are cordially invited to the",
    script: "Wedding",
    subLine: "Celebration of",
  },

  /* ---------- Blessing / welcome block ---------- */
  blessing: {
    invocation: "॥ श्री गणेशाय नमः ॥",
    verse: ["इहैव स्तं मा वि यौष्टं विश्वमायुर्व्यश्नुतम् ।", "क्रीळन्तौ पुत्रैर्नप्तृभिर्मोदमानौ स्वे गृहे ॥"],
    transliteration: ["ihaiva stam mā vi yauṣṭam viśvam āyur vy aśnutam |", "krīḷantau putrair naptṛbhir modamānau sve gṛhe ||"],
    translation: "“Stay here together and never be parted; may you enjoy a full life, rejoicing with your children and grandchildren in your own home.”", // [WELCOME_MESSAGE]
    source: "Rigveda 10.85.42",
  },

  /* ---------- Our Story ---------- */
  story: {
    title: "Our Story",
    tagline: "[INVITATION_MESSAGE]",    // e.g. "A story written by destiny, sealed with love."
  },

  /* ---------- Families ---------- */
  families: {
    title: "Our Families",
    groom: {
      label: "Groom's Family",
      relation: "S/o",
      parents: ["[GROOM_FAMILY]", "& [GROOM_MOTHER]"],   // two short lines
      home: "[GROOM_HOME]",
      city: "[GROOM_CITY]",
    },
    bride: {
      label: "Bride's Family",
      relation: "D/o",
      parents: ["[BRIDE_FAMILY]", "& [BRIDE_MOTHER]"],
      home: "[BRIDE_HOME]",
      city: "[BRIDE_CITY]",
    },
    sharingTitle: "Sharing Our Happiness",
    siblingsLabel: "Groom's Siblings",
    siblings: "[SIBLING_NAMES]",
    blessingsTitle: "With the Blessings of",
    blessingsText: "[FAMILY_MESSAGE]",   // e.g. "Our Beloved Family & Well-wishers"
  },

  /* ---------- The Wedding (event) ---------- */
  wedding: {
    // ISO date-time used for the live countdown and calendar buttons  ← [WEDDING_DATE] + [WEDDING_TIME]
    startISO: "2027-02-14T11:00:00+05:30",
    endISO:   "2027-02-14T14:00:00+05:30",
    dayLabel: "[WEDDING_DAY],",          // e.g. "Sunday,"
    dateLabel: "[WEDDING_DATE]",         // e.g. "20 December 2026"
    eventName: "[EVENT_DETAILS]",        // e.g. "Thalikettu"
    timeLabel: "[WEDDING_TIME]",         // e.g. "11:00 AM – 2:00 PM"
    countdownTitle: "Countdown to the Wedding",
    calendarTitle: "Wedding of {coupleNames}",   // {coupleNames} is filled from couple.coupleNames
  },

  /* ---------- Venue ---------- */
  venue: {
    title: "Venue",
    name: "[WEDDING_VENUE]",
    address: "[VENUE_ADDRESS]",
    mapsLink: "[MAPS_LINK]",             // full Google Maps URL; if left as placeholder, a search link is built
    buttonLabel: "Get Directions",
    image: "assets/images/decor/venue-temple.webp",   // [BACKGROUND_IMAGE] of the venue
  },

  /* ---------- Wishes / RSVP ---------- */
  wishes: {
    title: "Send Your Wishes",
    intro: "[RSVP_DETAILS]",            // e.g. "Shower your blessings and warm wishes as we begin this new chapter together."
    namePlaceholder: "Your Name *",
    messagePlaceholder: "Write your wishes here... *",
    buttonLabel: "Send Wishes",
    listTitle: "Blessings & Wishes",
    // Optional: POST each wish as JSON to your own endpoint (Formspree, Google Apps Script, etc.)
    // Leave empty to keep wishes in the guest's browser only.
    endpoint: "",
    // Wishes shown by default (seed list)
    seed: [
      { name: "[GUEST_NAME]", message: "Happy married life", hoursAgo: 22 },
      { name: "[GUEST_NAME]", message: "Happy married life 💕", hoursAgo: 22 },
    ],
  },

  /* ---------- Thank you ---------- */
  thankYou: {
    title: "Thank You",
    message: "Your presence and blessings will make our day complete. Thank you for being part of our story.",
    signOff: "With Love,",
    replayLabel: "Replay invitation",
  },

  /* ---------- Footer ---------- */
  footer: {
    text: "[CONTACT_DETAILS]",           // e.g. "Made with ♥ by the family"
    year: "2026",
  },

  /* ---------- Media ---------- */
  media: {
    music: "assets/audio/background.mp3",   // background music (plays after "Tap to Open")
    musicVolume: 0.6,
  },

  /* ---------- Section menu (hamburger) ---------- */
  menu: [
    { label: "Invitation", target: "hero" },
    { label: "Blessings", target: "blessing" },
    { label: "Our Story", target: "story" },
    { label: "Our Families", target: "families" },
    { label: "The Wedding", target: "wedding" },
    { label: "Venue", target: "venue" },
    { label: "Wishes", target: "wishes" },
    { label: "Thank You", target: "thanks" },
  ],
};
