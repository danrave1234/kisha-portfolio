/**
 * Every word and image on the site comes from this file.
 * Edit here — you never need to touch the components.
 */

export const profile = {
  name: "Kisha Mae B. Aluran",
  shortName: "Kisha Mae Aluran",
  role: "Tourism Management Graduate",

  // Used for canonical URLs, the sitemap, and link previews. No trailing slash.
  siteUrl: "https://kisha-portfolio.vercel.app",

  field: "Tourism Management",
  location: "Cebu City, Philippines",

  // Shown under the name in the hero.
  tagline:
    "Tourism Management graduate with hands-on experience in airport credentialing and guest services at an international summit.",

  contact: {
    email: "kishamaealuran@gmail.com",
    // Remove this line if you'd rather not publish your number — see README.
    phone: "+63 927 736 4278",
    address: "Tisa, Cebu City, Philippines 6000",
    linkedin: "", // e.g. "https://linkedin.com/in/kishamaealuran"
  },

  // Put your CV at public/cv/Kisha-Mae-Aluran-CV.pdf, or set to "" to hide the button.
  cvPath: "/cv/Kisha-Mae-Aluran-CV.pdf",

  // Three short credentials under the hero. Keep them factual.
  marks: [
    { value: "9 months", label: "Airport authority counter" },
    { value: "ASEAN 2026", label: "Delegate and guest support" },
    { value: "BS Tourism", label: "Cebu Technological University" },
  ],

  /**
   * The kinds of work you're open to. This is what keeps the site a general
   * portfolio rather than an application for one job title — add, remove, or
   * reorder freely, and put the role you most want first.
   */
  openTo: [
    {
      title: "Front desk and guest relations",
      note: "Hotels, resorts, and reception",
    },
    {
      title: "Tourism and travel operations",
      note: "Coordination, bookings, and itineraries",
    },
    {
      title: "Events and delegate services",
      note: "Conferences, summits, and accreditation",
    },
    {
      title: "Administrative and records support",
      note: "Data entry, documentation, and compliance",
    },
  ],

  // Search keywords. Keep these to things the page genuinely evidences.
  keywords: [
    "Kisha Mae Aluran",
    "Tourism Management graduate",
    "front desk officer Cebu",
    "guest relations Cebu",
    "hospitality Philippines",
    "tourism jobs Cebu",
    "events and delegate services",
    "administrative support Cebu",
    "Mactan-Cebu International Airport Authority",
    "ASEAN Philippines 2026",
    "Cebu Technological University",
  ],

  // Section headings and intros, kept here so the copy stays editable.
  headings: {
    about: "The same standard, in two very different rooms.",
    experienceLead:
      "An airport credentialing counter and the floor of a regional summit — different rooms, the same requirement to get it right while someone is waiting.",
    galleryLead: "Photographs from the counter and the event floor.",
    contactLead:
      "If you’re hiring in tourism, hospitality, events, or administration, I’d be glad to hear about the role.",
  },

  about: [
    "I’m a Tourism Management graduate from Cebu Technological University. My training so far has happened in two very different rooms: the credentialing counter of an international airport, and the floor of a regional summit.",
    "At the Mactan-Cebu International Airport Authority I spent nine months in the ID and Pass Control Division, verifying documents and keeping records for the employees, contractors, and visitors cleared to go airside. A small error there has real consequences, so accuracy and confidentiality were never optional.",
    "At ASEAN Philippines 2026 I assisted delegates, ministers, and guests — the same care, but with people who need an answer immediately and cannot be kept waiting.",
    "Both taught me the same thing: good service is a standard you keep, not a manner you put on. I’m open to work across tourism, hospitality, events, and administration.",
  ],

  experience: [
    {
      // TODO: confirm your official title, the organisation that hired you, and the dates.
      period: "2026",
      title: "Guest and Delegate Services",
      org: "ASEAN Philippines 2026",
      place: "Philippines",
      summary:
        "Front-of-house support during an international summit hosting government and tourism delegations.",
      points: [
        "Assisted delegates, ministers, and guests at the reception desk.",
        // TODO: add 2–4 more specifics — how many delegates a day, which
        // countries or ministries, what you handled when something went wrong.
      ],
    },
    {
      period: "August 2025 — April 2026",
      title: "ID and Pass Control Division",
      org: "Mactan-Cebu International Airport Authority (MCIAA)",
      place: "Lapu-Lapu City, Cebu",
      summary:
        "Counter-based credentialing for airport staff, contractors, and visitors requiring airside access.",
      points: [
        "Collected and verified customer information for ID and pass applications.",
        "Entered data accurately into records while maintaining confidentiality and data privacy.",
        "Assisted in preparing and processing employee and visitor IDs and passes.",
        "Managed records with close attention to detail to ensure accurate ID and pass issuance.",
        "Maintained organised documentation and reliable record-keeping.",
      ],
    },
  ],

  education: [
    {
      period: "2022 — 2026",
      title: "B.S. in Tourism Management",
      org: "Cebu Technological University — Main Campus",
      note: "", // honours, awards, or thesis title if you have one
    },
  ],

  // TODO: add any seminars, trainings, or certificates. Delete the section if none.
  certifications: [] as { title: string; issuer: string; year: string }[],

  skillGroups: [
    {
      title: "Guest and client service",
      items: [
        "Customer service",
        "Front desk reception",
        "Delegate and VIP assistance",
        "Verification and intake",
      ],
    },
    {
      title: "Records and administration",
      items: [
        "Data entry",
        "Record keeping",
        "File organisation",
        "Administrative support",
      ],
    },
    {
      title: "Standards",
      items: [
        "Attention to detail",
        "Confidentiality and data privacy",
        "Time management",
      ],
    },
    {
      title: "Tools",
      items: ["Microsoft Office", "Google Workspace"],
    },
  ],

  // TODO: set your honest proficiency for each.
  languages: [
    { name: "Cebuano", level: "Native" },
    { name: "Filipino", level: "Fluent" },
    { name: "English", level: "Professional working proficiency" },
  ],

  /**
   * Save your photos into public/images/ using exactly these filenames.
   * `portrait: true` means the image is taller than it is wide.
   */
  gallery: [
    {
      src: "/images/asean-reception-desk.jpg",
      alt: "Standing at the reception desk of the ASEAN Philippines 2026 pavilion",
      caption: "Reception desk, ASEAN Philippines 2026",
      portrait: true,
    },
    {
      src: "/images/mciaa-id-production.jpg",
      alt: "Producing airport ID cards and passes with the division team in uniform",
      caption: "ID and pass production, MCIAA",
      portrait: true,
    },
    {
      src: "/images/asean-accreditation.jpg",
      alt: "In business attire with event accreditation at ASEAN Philippines 2026",
      caption: "Accredited staff, ASEAN Philippines 2026",
      portrait: true,
    },
    {
      src: "/images/asean-pavilion.jpg",
      alt: "The ASEAN Philippines 2026 pavilion with its reception desk and lounge",
      caption: "Pavilion and reception, ASEAN Philippines 2026",
      portrait: true,
    },

    // Four more photos are in public/images but left out on purpose. In each
    // one the subject is turned away from the camera in casual clothes, and
    // the monitor is showing what looks like live record data:
    //   mciaa-counter-consultation.jpg
    //   mciaa-counter-processing.jpg
    //   mciaa-workstation.jpg
    //   mciaa-records-desk.jpg
    // Crop the screens and any bystanders out first, then add them here.
  ],

  /**
   * The large photo in the hero. The accreditation shot is used here because
   * the subject is centred and reads clearly at a tall crop; in the reception
   * desk photo she sits small and low-right and gets cut off.
   * Adjust objectPosition ("across down") if the crop needs nudging.
   */
  heroImage: {
    src: "/images/asean-accreditation.jpg",
    alt: "Kisha Mae Aluran in business attire with event accreditation at ASEAN Philippines 2026",
    objectPosition: "50% 80%",
  },
};

export type Profile = typeof profile;
