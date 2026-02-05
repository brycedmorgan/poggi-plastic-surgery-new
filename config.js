// ============================================
// POGGI PLASTIC SURGERY - WEBSITE CONFIGURATION
// ============================================

const SITE_CONFIG = {
  // ==========================================
  // PRACTICE INFORMATION
  // ==========================================
  practiceName: "Poggi Plastic Surgery",
  doctorName: "Dr. Joseph T. Poggi",
  doctorCredentials: "MD",
  doctorTitle: "Board-Certified Plastic Surgeon",
  tagline: "Excellence In Plastic Surgery, Ethical In Care",

  // ==========================================
  // CONTACT INFORMATION
  // ==========================================
  phone: "(316) 269-3223",
  phoneClean: "3162693223",
  email: "info@poggiplasticsurgery.com",

  // ==========================================
  // LOCATION
  // ==========================================
  address: {
    street: "3510 N Ridge Rd, Suite 100",
    city: "Wichita",
    state: "KS",
    zip: "67205",
    full: "3510 N Ridge Rd, Suite 100, Wichita, KS 67205"
  },

  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.0!2d-97.42!3d37.72!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzfCsDQzJzEyLjAiTiA5N8KwMjUnMTIuMCJX!5e0!3m2!1sen!2sus!4v1234567890",

  // ==========================================
  // OFFICE HOURS
  // ==========================================
  hours: {
    weekdays: "Monday - Friday: 8:30 AM - 4:30 PM",
    saturday: "Saturday: Closed",
    sunday: "Sunday: Closed"
  },

  // ==========================================
  // SOCIAL MEDIA
  // ==========================================
  social: {
    facebook: "https://www.facebook.com/pages/Poggi-Plastic-Surgery/184528331618629",
    instagram: "",
    youtube: "",
    tiktok: "",
    realself: ""
  },

  // ==========================================
  // SEO SETTINGS
  // ==========================================
  seo: {
    primaryCity: "Wichita",
    primaryState: "KS",
    serviceArea: "Wichita, Kansas, Derby, Andover, Newton, El Dorado, Hutchinson",
    homeMetaDescription: "Board-certified plastic surgeon Dr. Joseph T. Poggi serving Wichita, KS. Specializing in breast augmentation, facelifts, tummy tucks & reconstructive surgery. Schedule your consultation today.",
    businessType: "PlasticSurgery"
  },

  // ==========================================
  // ABOUT SECTION
  // ==========================================
  about: {
    shortBio: "Dr. Joseph T. Poggi is a board-certified plastic surgeon dedicated to providing patients with the highest quality plastic surgical care. With his team of highly trained professionals, Dr. Poggi seeks to provide exceptional care in a state-of-the-art environment where patient safety is always the top priority.",
    credentials: [
      "Board Certified by the American Board of Plastic Surgery",
      "Fellow of the American College of Surgeons (FACS)",
      "Member of the American Society of Plastic Surgeons"
    ],
    education: []
  },

  // ==========================================
  // SERVICES OFFERED
  // ==========================================
  services: {
    breast: {
      enabled: true,
      procedures: {
        augmentation: true,
        lift: true,
        reduction: true,
        revision: true,
        implantRemoval: true,
        reconstruction: true
      }
    },
    body: {
      enabled: true,
      procedures: {
        tummyTuck: true,
        liposuction: true,
        mommyMakeover: true,
        bodyLift: true,
        armLift: true,
        thighLift: true
      }
    },
    face: {
      enabled: true,
      procedures: {
        facelift: true,
        neckLift: true,
        eyelidSurgery: true,
        browLift: true,
        rhinoplasty: true
      }
    },
    nonSurgical: {
      enabled: true,
      procedures: {
        botox: true,
        fillers: true
      }
    }
  },

  // ==========================================
  // TESTIMONIALS
  // ==========================================
  testimonials: [
    {
      name: "E.J.",
      procedure: "Breast Augmentation",
      rating: 5,
      text: "I could not have picked a better place. Your staff is so friendly. Your phone call after my procedure was greatly appreciated.",
      location: "Wichita, KS"
    },
    {
      name: "Sarah M.",
      procedure: "Tummy Tuck",
      rating: 5,
      text: "Dr. Poggi and his team made me feel completely comfortable from consultation to recovery. The results exceeded my expectations.",
      location: "Wichita, KS"
    },
    {
      name: "Jennifer L.",
      procedure: "Facelift",
      rating: 5,
      text: "Dr. Poggi's attention to detail is remarkable. I finally feel like myself again. Highly recommend!",
      location: "Derby, KS"
    }
  ],

  // ==========================================
  // GALLERY
  // ==========================================
  showGallery: false,
  galleryDisclaimer: "Individual results may vary.",

  // ==========================================
  // FINANCING
  // ==========================================
  financing: {
    enabled: true,
    providers: ["CareCredit", "Prosper Healthcare Lending"],
    text: "We believe everyone deserves to feel confident. Flexible financing options available."
  },

  // ==========================================
  // COLORS
  // ==========================================
  colors: {
    primary: "#1a365d",
    secondary: "#c9a959",
    accent: "#2d5a7b",
    text: "#333333",
    lightBg: "#f8f9fa",
    white: "#ffffff"
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = SITE_CONFIG;
}
