/* =====================================================================
   WEDDING CONFIGURATION — the ONLY file you need to edit for a new couple.
   Every piece of text, date, image and link on the site comes from here.
   EVERY NAME, DATE AND PLACE BELOW IS A MADE-UP SAMPLE. Replace them for a real couple.
   ===================================================================== */
window.WEDDING_CONFIG = {
  /* ---------- Couple ---------- */
  couple: {
    groomName: "Arjun Menon",
    brideName: "Gayathri Nair",
    coupleNames: "Arjun & Gayathri",    // used in the signature
    groomPhoto: "assets/images/photos/groom.webp",  // painted sample – swap for a photo (4:5)
    bridePhoto: "assets/images/photos/bride.webp",
  },

  /* ---------- Opening (door) screen ---------- */
  intro: {
    invitedLine: "You are cordially invited to the",
    heading: "Wedding Celebration",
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
    translation: "“Stay here together and never be parted; may you enjoy a full life, rejoicing with your children and grandchildren in your own home.”",
    source: "Rigveda 10.85.42",
  },

  /* ---------- Our Story ---------- */
  story: {
    title: "Our Story",
    tagline: "A story written by destiny, sealed with love.",
    // three short moments, joined by a thread that draws as the guest scrolls ([] hides them)
    moments: [
      { year: "2021", text: "Met over chai, one rainy evening in Fort Kochi" },
      { year: "2025", text: "A yes, on the ferry home to Vaikom" },
      { year: "2027", text: "Two homes become one" },
    ],
  },

  /* ---------- Families ---------- */
  families: {
    title: "Our Families",
    groom: {
      label: "Groom's Family",
      relation: "S/o",
      parents: ["Mr. Raghavan Menon", "& Mrs. Sudha Menon"],   // two short lines
      home: "Pournami, Poonkunnam",
      city: "Thrissur, Kerala",
    },
    bride: {
      label: "Bride's Family",
      relation: "D/o",
      parents: ["Mr. Unnikrishnan Nair", "& Mrs. Latha Nair"],
      home: "Sreevalsam, Thirunakkara",
      city: "Kottayam, Kerala",
    },
    sharingTitle: "Sharing Our Happiness",
    siblingsLabel: "Groom's Siblings",
    siblings: "Aparna Menon & Rohith Menon",
    blessingsTitle: "With the Blessings of",
    blessingsText: "Our grandparents, beloved family & well-wishers",
  },

  /* ---------- The Wedding (event) ---------- */
  wedding: {
    // ISO date-time used for the live countdown and calendar buttons
    startISO: "2027-02-14T11:00:00+05:30",
    endISO:   "2027-02-14T14:00:00+05:30",
    dayLabel: "Sunday,",
    dateLabel: "14 February 2027",
    eventName: "Thalikettu",
    timeLabel: "11:00 AM – 2:00 PM",
    countdownTitle: "Countdown to the Wedding",
    calendarTitle: "Wedding of {coupleNames}",   // {coupleNames} is filled from couple.coupleNames
  },

  /* ---------- The lamps (night scene that opens as the guest scrolls) ---------- */
  lamps: {
    line: ["As the lamps are lit,", "two families become one"],
    day: "Sunday",
    date: "14",
    month: "February 2027",
    place: "Kumarakom, Kerala",
  },

  /* ---------- Celebrations (list of functions) ---------- */
  events: {
    title: "The Celebrations",
    list: [
      { name: "Mehendi Evening", when: "Friday, 12 February · 5:00 PM", where: "Sreevalsam, Kottayam", note: "Music, chai and henna for everyone" },
      { name: "Haldi", when: "Saturday, 13 February · 9:30 AM", where: "At both family homes", note: "Come in something yellow" },
      { name: "Thalikettu", when: "Sunday, 14 February · 11:00 AM", where: "Kayal Mandapam, Kumarakom", note: "Please be seated by 10:45 AM" },
      { name: "Sadya", when: "Sunday, 14 February · 12:30 PM", where: "Dining hall, by the water", note: "A full feast on the banana leaf" },
      { name: "Reception", when: "Sunday, 14 February · 6:30 PM", where: "The lakeside lawn", note: "Dinner under the lamps" },
    ],
  },

  /* ---------- Venue ---------- */
  venue: {
    title: "Venue",
    name: "Kayal Mandapam",
    address: "Lake Road, Kumarakom, Kottayam, Kerala",
    mapsLink: "",                         // full Google Maps URL; if empty, a search link is built
    buttonLabel: "Get Directions",
    // small practical notes under the map button ([] hides them)
    travel: [
      { label: "By air", text: "Cochin International, about 2 hours by road" },
      { label: "By train", text: "Kottayam station, about 30 minutes away" },
      { label: "Parking", text: "Free for guests, beside the main gate" },
    ],
    image: "assets/images/decor/venue-temple.webp",   // picture of the venue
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
    text: "Made with ♥ by",
    brand: "Swara",
    link: "https://www.instagram.com/swara_designss_/",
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
    { label: "Celebrations", target: "events" },
    { label: "Venue", target: "venue" },
    { label: "Thank You", target: "thanks" },
  ],
};
