/**
 * BUSINESS DATA — single source of truth for the page.
 * Each block notes its verification status:
 *   [VERIFIED: url]  – pulled from a live public source
 *   [INFERRED]       – reasonable assumption, flagged
 *   [UNKNOWN]        – placeholder the owner must replace
 */

export const BUSINESS = {
  // [VERIFIED: https://peachtreemobiledetailing.com/ <title> + logo file]
  name: "Peachtree Mobile Detail",
  altName: "Peachtree Mobile Detailing",
  // [VERIFIED: site footer, van wrap photo, user input]
  phoneDisplay: "(678) 933-8069",
  phoneTel: "+16789338069",
  phoneSms: "6789338069",
  // [VERIFIED: https://peachtreemobiledetailing.com/ contact section]
  // NOTE: the email supplied in the brief (info@ragingdetail.com) belongs to a DIFFERENT
  // Atlanta detailer (Raging Detail, Andres Cortes). Using the verified Peachtree address.
  email: "kionbragg@peachtreemobiledetailing.com",
  website: "https://peachtreemobiledetailing.com/",
  // [VERIFIED: site hero badges]
  hours: "Mon–Sat, 9 AM – 7 PM",
  // [VERIFIED: site "Where we work"]
  serviceArea:
    "Atlanta and the north metro — Woodstock, Roswell, Alpharetta, Johns Creek, Milton, Canton, Acworth, Marietta, Sandy Springs and Duluth (Cobb, Cherokee, Fulton, Gwinnett).",
  cities: [
    "Atlanta",
    "Woodstock",
    "Roswell",
    "Alpharetta",
    "Johns Creek",
    "Milton",
    "Canton",
    "Acworth",
    "Marietta",
    "Sandy Springs",
    "Duluth",
  ],
  // [VERIFIED: site + Yelp "About the Business"]
  ownerFirstName: "Kion",
  // [VERIFIED: Yelp "Established in 2023"]
  established: "2023",
  // [VERIFIED as self-published on site: "5.0 on Google · 50+ reviews"] — confirm on live GBP
  rating: "5.0",
  reviewCount: "50+",
  // [UNKNOWN] — replace with the real "Write a review"/profile URL from the Google Business Profile
  googleReviewsUrl: "https://maps.app.goo.gl/rK6Fe2Zvw7Y37f5Q9",
  // [UNKNOWN] — set to your form endpoint (Formspree, Make, Zapier, GHL webhook…). Empty = SMS fallback.
  formEndpoint: "",
};

// [VERIFIED: https://peachtreemobiledetailing.com/ "Pick your package" — "real starting price from our own booking sheet"]
export const PACKAGES = [
  {
    id: "express",
    name: "Express Detail",
    price: "$125",
    time: "About 2 hours",
    tagline: "The smart maintenance clean.",
    popular: false,
    includes: [
      "Foam cannon pre-soak & hand wash",
      "Wheels, rims & tires cleaned",
      "Full interior vacuum — seats, carpets, mats",
      "Dash, console, door panels & cup holders",
      "Interior trim UV protection",
    ],
  },
  {
    id: "signature",
    name: "Signature Detail",
    price: "$249",
    time: "The one most Atlanta drivers book",
    tagline: "Deep clean, polish and protection for cars that get real use.",
    popular: true,
    includes: [
      "Everything in Express",
      "Clay bar & paint decontamination",
      "Bug, tar & road grime removal",
      "Deep interior clean & steam",
      "Cloth seat shampoo & hot water extraction",
    ],
  },
  {
    id: "executive",
    name: "Full Executive Detail",
    price: "$399.99",
    time: "About 5.5 hours",
    tagline: "Top-tier package for a true showroom finish.",
    popular: false,
    includes: [
      "Everything in Signature",
      "One-step machine paint correction",
      "Light swirl & fine scratch reduction",
      "Light oxidation removal",
      "Full decontamination & surface prep",
      "Premium paint protection finish",
    ],
  },
];

// [VERIFIED: quoted verbatim from https://peachtreemobiledetailing.com/ reviews section,
//  attributed there as "Google review · July 2026"]. Confirm each still appears on the live GBP.
export const REVIEWS = [
  {
    name: "TaRon Myers",
    text: "Fantastic work! Hands down the most thorough job I have ever seen. They are very friendly especially kion. They are very careful and prideful of their work and it shows great job!",
    source: "Google review · July 2026",
  },
  {
    name: "Nick Moore",
    text: "Kion with is knowledgable when it comes to the various products for cleaning a car’s surface and protecting the finish. He takes care in methodically washing and polishing so that the car gets clean and stays that way. After you book Peachtree Mobile Detailing, you can relax knowing that your car will soon receive the professional treatment it needs.",
    source: "Google review · July 2026",
  },
  {
    name: "Josephine Jones",
    text: "Peachtree mobile detail has my car looking like it’s fresh off a new car lot. Premium service and worth every cent.",
    source: "Google review · July 2026",
  },
  {
    name: "Jackii Morales",
    text: "My 2012 Ford Escape was serviced by Kion, who took the necessary time to meticulously wash the exterior and vacuum the interior, restoring the vehicle to like-new condition. I greatly appreciate his efforts and will gladly recommend his services to my family and friends.",
    source: "Google review · July 2026",
  },
  {
    name: "Kayla White",
    text: "Service was impeccable! He pays attention to detail and knew exactly what my car needed. My car has never looked so brand new before…..",
    source: "Google review · July 2026",
  },
  {
    name: "Kenneth Russell",
    text: "Did an awesome job car looked brand new inside and outside. Wheels and tires also looked great.",
    source: "Google review · July 2026",
  },
];

// FAQ answers are built from VERIFIED site statements. Items marked [OWNER] need confirmation.
export const FAQS = [
  {
    q: "How much will it actually cost?",
    a: "Packages start at $125 (Express), $249 (Signature) and $399.99 (Executive). Final price depends on vehicle size, condition and add-ons. We tell you the number before we start — never after. Text us a photo and your vehicle and we’ll send a straight price.",
  },
  {
    q: "Do you really come to me? What do I need to provide?",
    a: "Yes. We come to your home, office or job site anywhere in Atlanta and the north metro with a fully equipped van. All we need is the vehicle parked with room to work around it.",
  },
  {
    q: "Will you show up on time?",
    a: "You’re booking with Kion directly — not a call center that assigns a random subcontractor. He texts to confirm your window, and you get an update when he’s on the way. [OWNER: confirm exact on-the-way text policy]",
  },
  {
    q: "What if I'm not happy with a spot?",
    a: "You do a walk-around with us before you pay. If something was missed, we fix it on the spot. Payment is by card, cash or digital payment once you’re completely happy.",
  },
  {
    q: "How soon can you come out?",
    a: "Same-week appointments are usually available. We work Monday to Saturday, 9 AM to 7 PM. Text (678) 933-8069 for the next open slot.",
  },
  {
    q: "Pet hair, kid messes, spills, odors?",
    a: "That’s the Signature Detail’s job: steam, shampoo and hot water extraction on cloth seats and carpets. Heavy pet hair or set-in stains may take extra time — we’ll tell you up front, not at the end.",
  },
  {
    q: "What if it rains?",
    a: "Atlanta weather happens. If a storm would affect your detail, we reach out and move you to the next open window. [OWNER: confirm rain policy wording]",
  },
];
