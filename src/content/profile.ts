/**
 * Every word and image on the site comes from this file.
 * Edit here — you never need to touch the components.
 */

export const profile = {
  name: "Kisha Mae B. Aluran",
  shortName: "Kisha Mae Aluran",
  role: "Front Desk Officer",
  field: "Tourism Management",
  location: "Cebu City, Philippines",

  // Shown under the name in the hero.
  tagline:
    "Trained at the ID and Pass Control counter of Mactan-Cebu International Airport, where every credential is checked and every visitor is welcomed.",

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

  about: [
    "I'm a Tourism Management graduate from Cebu Technological University. For nine months I worked in the ID and Pass Control Division at the Mactan-Cebu International Airport Authority — the counter where every employee, contractor, and visitor is verified before they're cleared to go airside.",
    "That role taught me what a front desk really is. It's a checkpoint and a welcome at the same time. The documents have to be right, the records have to be accurate, and the information has to stay confidential — all while the person in front of you feels looked after rather than processed.",
    "More recently I assisted delegates, ministers, and guests at ASEAN Philippines 2026. I'm now looking for a front desk role where both halves of that job matter.",
  ],

  experience: [
    {
      // TODO: confirm your official title, the organisation that hired you, and the dates.
      period: "2026",
      title: "Front Desk / Guest Services",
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
      title: "Guest and client handling",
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
