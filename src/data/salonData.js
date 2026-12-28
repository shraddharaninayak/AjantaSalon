/**
 * =============================================================================
 * AJANTA'S SALON FOR HE & SHE — CENTRAL BUSINESS & CONTENT CONFIGURATION
 * =============================================================================
 * 
 * NOTE FOR SALON OWNER & DEVELOPERS:
 * This file contains all primary business details, contact numbers, addresses,
 * service lists, images, and gallery data.
 * You can easily update phone numbers, links, announcements, or replace temporary
 * photography with your original salon pictures right here without editing HTML/CSS.
 * =============================================================================
 */

export const salonData = {
  // Brand Identity
  brand: {
    name: "Ajanta's Salon for He & She",
    shortName: "Ajanta's",
    tagline: "Salon for He & She",
    establishmentYear: 2007,
    experienceYears: new Date().getFullYear() - 2007,
    salonType: "Unisex Hair, Beauty, Nail Studio & Academy",
    badgeText: "ESTD. 2007 • SHARANPUR ROAD, NASHIK",
    announcement: "Professional Unisex Hair, Beauty & Academy in Nashik • Appointments & Inquiries: +91 98603 47226",
    heroEyebrow: "AJANTA'S SALON FOR HE & SHE",
    heroHeadline: "A little time for yourself.",
    heroSubheadline: "Thoughtful hair and beauty care to help you look and feel your best. Serving men and women in Nashik with genuine care since 2007.",
    productsClaim: "We prioritise authentic, quality salon products for every hair and skin service.",
    logo: "/images/ajantas-salon-logo-transparent.png",
    navbarLogo: "/images/ajantas-salon-logo-transparent.png",
    footerLogo: "/images/ajantas-salon-footer-logo.png",
    logoAlt: "Official Logo of Ajanta's Salon for He & She",
  },

  // Primary Contact & Location Info
  contact: {
    primaryPhoneDisplay: "+91 98603 47226",
    primaryPhoneTel: "+919860347226",
    whatsappNumber: "919860347226", // International format without '+' for wa.me links
    secondaryPhoneDisplay: "+91 70281 52763",
    secondaryPhoneTel: "+917028152763",
    instagramUrl: "https://www.instagram.com/ajantassalon?mdxt=MWhhZHozZGVlMHI4dA==",
    instagramHandle: "@ajantassalon",
    businessProfileUrl: "https://fabvisitingcard.in/ajantas-salon-for-he-she-1",
  },

  location: {
    city: "Nashik",
    state: "Maharashtra",
    pinCode: "422005",
    primaryAddress: "Near SBI ATM, Near Shraddha Hospital, Behind Kulkarni Garden, Sharanpur Road / Rajiv Gandhi Bhavan Area, Nashik, Maharashtra 422005",
    shortAddress: "Sharanpur Road / Rajiv Gandhi Bhavan area, Nashik 422005",
    landmarks: [
      "Near SBI ATM",
      "Near Shraddha Hospital",
      "Behind Kulkarni Garden",
      "Sharanpur Road / Rajiv Gandhi Bhavan Area"
    ],
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Ajantas+Salon+Near+SBI+ATM+Shraddha+Hospital+Behind+Kulkarni+Garden+Sharanpur+Road+Nashik+422005",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14997.518883584742!2d73.7661555!3d20.0028292!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bddebb6e42be81b%3A0xc3c5452f1e67049e!2sSharanpur%20Rd%2C%20Nashik%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
    scheduleNote: "Salon visits are accommodated throughout the week. Please call or WhatsApp ahead to check immediate slot availability.",
  },

  // Trust / Credibility Highlights
  trustHighlights: [
    {
      title: "Established 2007",
      description: "Serving Nashik residents with consistent, trusted personal grooming for over 17 years."
    },
    {
      title: "Complete Unisex Care",
      description: "Dedicated hair, skin, and grooming services customized for both men and women."
    },
    {
      title: "Quality Product Focus",
      description: "Carefully chosen professional formulations tailored for Indian hair and skin textures."
    },
    {
      title: "Bridal & Academy",
      description: "Specialized bridal & occasion styling plus practical beauty, makeup, and hair courses."
    }
  ],

  // About Section Content (Original photography preserved)
  about: {
    tag: "ABOUT THE SALON",
    heading: "A warm, personal approach to hair and beauty in Nashik.",
    paragraphs: [
      "Founded in 2007 in the heart of Sharanpur Road, Ajanta's Salon for He & She was created to give individuals a calm, respectful space to unwind and take care of their hair, skin, and personal well-being.",
      "Whether you are dropping in for a clean classic haircut, a restorative hair spa after a demanding week, vibrant hair colour, or preparing for an auspicious wedding celebration, our team focuses on what suits your individuality best.",
      "Alongside our salon services, we also run beauty, makeup, and hair academy courses, sharing practical salon techniques with aspiring artists right here in Nashik."
    ],
    images: {
      primary: "/images/salon/about-main.jpg",
      primaryAlt: "Stylist attending to a client inside Ajanta's Salon for He & She",
      secondary: "/images/salon/about-secondary.jpg",
      secondaryAlt: "Hairstylist performing a precision haircut at Ajanta's Salon"
    }
  },

  // Founder Section (About Page — edit name, designation, image, story, and vision here)
  founder: {
    eyebrow: "MEET THE FOUNDER",
    heading: "A vision rooted in care, craft, and confidence.",
    name: "Founder Name",
    designation: "Founder & Director, Ajanta's Salon",
    image: "/images/salon/founder.jpg",
    imageAlt: "Founder of Ajanta's Salon for He & She",
    objectPosition: "center 18%",
    story: [
      "When Ajanta's Salon for He & She opened its doors in 2007 on Sharanpur Road, Nashik, the vision was simple: to create a welcoming unisex space where thoughtful hair and beauty care feel personal, unhurried, and trustworthy.",
      "With a lasting commitment to quality salon products, attentive consultations, and continuous skill-building through our beauty academy, every visit is designed to help clients look polished and feel genuinely confident."
    ],
    visionLabel: "FOUNDER'S VISION",
    vision: "To deliver consistent, high-quality salon care where every guest leaves feeling comfortable, respected, and confident in their own style."
  },

  // Services Categories (Only the 3 core approved categories, with full menu items organised beneath each)
  services: [
    {
      id: "haircuts-styling",
      number: "01",
      title: "Haircuts & Styling",
      tag: "Hair Studio",
      summary: "Precision haircuts, effortless styling, blow-dry finishes, and restorative hair spa care tailored to you.",
      items: [
        "Men's classic & modern haircuts",
        "Women's customized haircuts & styling",
        "Beard shaping & grooming",
        "Blow-dry styling & thermal setting",
        "Hair wash & professional conditioning",
        "Hair spa & related styling services"
      ],
      image: "/images/salon/haircut-styling.jpg",
      imageAlt: "Stylist performing precision haircut and blow-dry styling at Ajanta's Salon",
      objectPosition: "center 62%",
      enquiryMessage: "Hello Ajanta's Salon, I would like to enquire about Haircuts & Styling services."
    },
    {
      id: "hair-treatments-colour",
      number: "02",
      title: "Hair Treatments & Colour",
      tag: "Hair Care & Colour",
      summary: "Silky smoothening, keratin care, rich global hair colouring, and luminous highlights crafted with quality products.",
      items: [
        "Hair smoothening",
        "Hair straightening & rebonding",
        "Keratin smoothing treatments",
        "Global hair colour & root touch-up",
        "Highlights, balayage & fashion streaks",
        "Deep conditioning hair spa & related treatments"
      ],
      image: "/images/hair-colour/IMG_6795.jpg",
      imageAlt: "Client's rich dimensional hair colour transformation at Ajanta's Salon",
      objectPosition: "center 20%",
      enquiryMessage: "Hello Ajanta's Salon, I would like to enquire about Hair Treatments & Colour services."
    },
    {
      id: "makeup-bridal-artistry",
      number: "03",
      title: "Makeup & Bridal Artistry",
      tag: "Celebrations",
      summary: "Timeless bridal, engagement, party, and occasion makeup designed to enhance your natural radiance.",
      items: [
        "Traditional & modern bridal makeup",
        "Engagement & sangeet looks",
        "Party & guest makeup",
        "Occasion & photoshoot makeup",
        "Saree draping & dupatta setting"
      ],
      image: "/images/salon/IMG_5025.jpg",
      imageAlt: "Traditional bridal artistry and graceful makeup by Ajanta's Salon",
      objectPosition: "top center",
      enquiryMessage: "Hello Ajanta's Salon, I would like to enquire about Makeup & Bridal Artistry services."
    }
  ],

  // Packages & Pricing (Configurable in backend/data; displayed as a subsection within Services)
  packages: {
    eyebrow: "PACKAGES & PRICING",
    title: "Curated Packages & Combinations",
    subtitle: "Thoughtfully paired hair care, treatment, bridal, and special combination packages. Final pricing is shared during consultation based on your hair length and styling preferences.",
    items: [
      {
        id: "hair-care-packages",
        serviceId: "haircuts-styling",
        title: "Hair Care Packages",
        description: "Balanced everyday grooming, haircut, blow-dry, and hair spa combinations for regular maintenance.",
        price: null,
        offer: null
      },
      {
        id: "hair-treatment-packages",
        serviceId: "hair-treatments-colour",
        title: "Hair Treatment Packages",
        description: "Paired smoothening, straightening, keratin, and colour care combinations.",
        price: null,
        offer: null
      },
      {
        id: "bridal-packages",
        serviceId: "makeup-bridal-artistry",
        title: "Bridal Packages",
        description: "Dedicated bridal, engagement, and occasion makeup and hair styling combinations.",
        price: null,
        offer: null
      },
      {
        id: "special-combination-packages",
        serviceId: "makeup-bridal-artistry",
        title: "Special Combination Packages",
        description: "Customised multi-service combinations curated for family celebrations and events.",
        price: null,
        offer: null
      }
    ],
    pricingNote: "Pricing and seasonal offers are provided upon consultation at our Sharanpur Road salon or via WhatsApp."
  },

  // Our Team Section (Editorial team introduction; add real team member portraits, names, and bios here)
  team: {
    tag: "MEET THE PEOPLE BEHIND THE CARE",
    title: "Meet the Team Behind Your Style",
    subtitle: "Passion, creativity and care in everything we do.",
    description: "Behind every beautiful transformation is a team that loves what they do. Get to know the people who bring creativity, skill and genuine care to every salon experience.",
    members: [
      {
        id: "team-hair-styling",
        name: "Team Member",
        role: "Hair Stylist",
        speciality: "Hair Cutting & Styling",
        bio: "Precision haircuts, blow-dry styling, and personalised hair care.",
        image: "/images/salon/haircut-styling.jpg",
        imageAlt: "Ajanta's Salon hair stylist performing a precision haircut",
        objectPosition: "68% 22%"
      },
      {
        id: "team-hair-colour",
        name: "Team Member",
        role: "Hair Specialist",
        speciality: "Hair Colouring & Treatments",
        bio: "Team member portrait and profile details coming soon.",
        image: null,
        imageAlt: "Hair colouring and treatments specialist portrait placeholder"
      },
      {
        id: "team-bridal-makeup",
        name: "Team Member",
        role: "Makeup Artist",
        speciality: "Makeup & Bridal Makeup",
        bio: "Team member portrait and profile details coming soon.",
        image: null,
        imageAlt: "Makeup and bridal specialist portrait placeholder"
      }
    ]
  },

  // Beauty Academy Section
  academy: {
    tag: "LEARN WITH US",
    title: "Ajanta's Beauty Academy",
    subtitle: "Hands-on foundation and advanced training for aspiring beauty professionals in Nashik.",
    description: "Since 2007, Ajanta's has nurtured passion into career skills. Our academy courses offer practical, step-by-step guidance in modern salon techniques, hygiene standards, and client consultation.",
    courses: [
      {
        id: "course-hair",
        title: "Hair Dressing & Chemical Treatments",
        focus: "Haircuts, blow-dry styling, colour formulation, rebonding, keratin & hair spa techniques.",
        suitableFor: "Beginners & stylists wanting to upgrade hair mastery"
      },
      {
        id: "course-makeup",
        title: "Makeup Artistry & Bridal Styling",
        focus: "Skin prep, colour correction, bridal, party looks, eye makeup, and saree draping basics.",
        suitableFor: "Aspiring makeup artists & bridal specialists"
      },
      {
        id: "course-beauty",
        title: "Beauty & Skin Therapy Courses",
        focus: "Facial procedures, skin types, hygiene protocols, threading, waxing, and salon hygiene.",
        suitableFor: "Anyone aiming to build or expand salon service expertise"
      }
    ],
    enquiryMessage: "Hello Ajanta's Academy, I am interested in knowing more about your upcoming beauty, makeup, and hair courses."
  },

  // Curated Gallery: Authentic salon work across all categories, including Men's Grooming, Hair & Colour, Bridal, Skin, and Nails
  gallery: [
    // 1. Men's Grooming (Real client work at Ajanta's Salon)
    {
      id: "gal-men-1",
      serviceId: "haircuts-styling",
      title: "Precision Fade & Textured Top",
      category: "Men's Grooming",
      image: "/images/gallery/IMG_3108.JPG.jpeg",
      alt: "Men's precision fade haircut and styled pomp at Ajanta's Salon",
      aspect: "portrait",
      objectPosition: "center center"
    },
    {
      id: "gal-men-2",
      serviceId: "haircuts-styling",
      title: "Classic Taper & Modern Side Part",
      category: "Men's Grooming",
      image: "/images/gallery/IMG_3128.JPG.jpeg",
      alt: "Men's classic taper and clean side-part styling at Ajanta's Salon",
      aspect: "portrait",
      objectPosition: "center center"
    },
    {
      id: "gal-men-3",
      serviceId: "haircuts-styling",
      title: "Contoured High-Fade & Grooming",
      category: "Men's Grooming",
      image: "/images/gallery/IMG_3143.JPG.jpeg",
      alt: "Men's contoured fade haircut and beard grooming at Ajanta's Salon",
      aspect: "portrait",
      objectPosition: "center center"
    },
    {
      id: "gal-men-4",
      serviceId: "haircuts-styling",
      title: "Executive Styling & Subtle Highlights",
      category: "Men's Grooming",
      image: "/images/gallery/IMG_3146.JPG.jpeg",
      alt: "Men's executive scissor haircut with textured finish at Ajanta's Salon",
      aspect: "portrait",
      objectPosition: "center center"
    },
    {
      id: "gal-men-5",
      serviceId: "haircuts-styling",
      title: "Precision Neckline & Hair Sculpting",
      category: "Men's Grooming",
      image: "/images/gallery/IMG_3162.JPG.jpeg",
      alt: "Back profile of precision neckline taper and scissor sculpting",
      aspect: "portrait",
      objectPosition: "center center"
    },

    // 2. Hair & Styling (Women's hair colour, highlights, treatments & styling — mixed photos & videos)
    {
      id: "gal-hair-1",
      serviceId: "hair-treatments-colour",
      title: "Voluminous Layers & Blowout",
      category: "Hair & Styling",
      image: "/images/salon/IMG_8780_upright.jpg",
      alt: "Client's voluminous layered haircut and blowout styling at Ajanta's Salon",
      aspect: "portrait",
      objectPosition: "center top"
    },
    {
      id: "gal-hair-2",
      serviceId: "hair-treatments-colour",
      title: "Warm Honey Balayage Waves",
      category: "Hair & Styling",
      image: "/images/salon/IMG_8811_upright.jpg",
      alt: "Client's long styled waves with warm honey balayage seen from back",
      aspect: "portrait",
      objectPosition: "center top"
    },
    {
      id: "gal-hair-video-1",
      serviceId: "hair-treatments-colour",
      type: "video",
      title: "Multi-Tonal Gloss & Styling",
      category: "Hair & Styling",
      video: "/videos/IMG_6793.mp4",
      alt: "Client styling and blowout transformation video at Ajanta's Salon"
    },
    {
      id: "gal-hair-3",
      serviceId: "hair-treatments-colour",
      title: "Rich Brunette Waves & Shine",
      category: "Hair & Styling",
      image: "/images/salon/IMG_8795_upright.jpg",
      alt: "Textured brunette blowout and gloss therapy at Ajanta's Salon",
      aspect: "portrait",
      objectPosition: "center center"
    },
    {
      id: "gal-hair-4",
      serviceId: "hair-treatments-colour",
      title: "Dimensional Copper Balayage",
      category: "Hair & Styling",
      image: "/images/hair-colour/IMG_6795.jpg",
      alt: "Client's dimensional hair colour transformation at Ajanta's Salon",
      aspect: "portrait",
      objectPosition: "center center"
    },
    {
      id: "gal-hair-video-2",
      serviceId: "hair-treatments-colour",
      type: "video",
      title: "Radiant Brunette & Smoothing Blowout",
      category: "Hair & Styling",
      video: "/videos/IMG_6794.mp4",
      alt: "Client hair colour and smoothing transformation video at Ajanta's Salon"
    },
    {
      id: "gal-hair-5",
      serviceId: "hair-treatments-colour",
      title: "Auburn Reflections & Gloss",
      category: "Hair & Styling",
      image: "/images/hair-colour/IMG_6796.jpg",
      alt: "Rich auburn hair colour makeover at Ajanta's Salon",
      aspect: "portrait",
      objectPosition: "center center"
    },
    {
      id: "gal-hair-6",
      serviceId: "hair-treatments-colour",
      title: "Special Occasion Waves & Curls",
      category: "Hair & Styling",
      image: "/images/hair-colour/IMG_6797.jpg",
      alt: "Defined occasion curls and colour enhancement at Ajanta's Salon",
      aspect: "portrait",
      objectPosition: "center center"
    },

    // 3. Bridal & Occasion (Real wedding and bridal work at Ajanta's Salon)
    {
      id: "gal-bridal-1",
      serviceId: "makeup-bridal-artistry",
      title: "Maharashtrian Bridal Grace",
      category: "Bridal & Occasion",
      image: "/images/salon/IMG_5025.jpg",
      alt: "Traditional bridal makeup and floral jewelry by Ajanta's Salon",
      aspect: "portrait",
      objectPosition: "center top"
    },
    {
      id: "gal-bridal-2",
      serviceId: "makeup-bridal-artistry",
      title: "Luminous Wedding Couple Styling",
      category: "Bridal & Occasion",
      image: "/images/salon/IMG_5026_salon.jpg",
      alt: "Wedding couple in traditional ceremonial attire styled by Ajanta's Salon",
      aspect: "portrait",
      objectPosition: "center top"
    },
    {
      id: "gal-bridal-3",
      serviceId: "makeup-bridal-artistry",
      title: "Timeless Ceremony Portrait",
      category: "Bridal & Occasion",
      image: "/images/salon/IMG_5027.jpg",
      alt: "Bride and groom outdoor portrait with elegant hair and makeup",
      aspect: "portrait",
      objectPosition: "center top"
    },
    {
      id: "gal-bridal-4",
      serviceId: "makeup-bridal-artistry",
      title: "Royal Wedding Portrait Styling",
      category: "Bridal & Occasion",
      image: "/images/salon/IMG_5028.jpg",
      alt: "Bride and groom elegant wedding portrait by Ajanta's Salon",
      aspect: "portrait",
      objectPosition: "center top"
    },
    {
      id: "gal-bridal-5",
      serviceId: "makeup-bridal-artistry",
      title: "Celebration & Sangeet Radiance",
      category: "Bridal & Occasion",
      image: "/images/salon/IMG_4974.jpg",
      alt: "Sangeet occasion styling with custom floral accessories",
      aspect: "portrait",
      objectPosition: "center top"
    },

    // 4. Skin Care (Professional Facial & Dermal Rejuvenation)
    {
      id: "gal-skin-1",
      title: "Rejuvenating Herbal Facial Mask",
      category: "Skin Care",
      image: "/images/salon/skin-facial-care.jpg",
      alt: "Professional skincare therapist applying facial treatment at Ajanta's Salon",
      aspect: "landscape",
      objectPosition: "center center"
    },
    {
      id: "gal-skin-2",
      title: "Deep Hydration & Serum Therapy",
      category: "Skin Care",
      image: "/images/salon/skin-hydration.jpg",
      alt: "Restorative skin hydration and targeted dermal serum therapy",
      aspect: "portrait",
      objectPosition: "center center"
    },

    // 5. Nails & Spa (Artisan Gel Nails & Hand/Foot Wellness)
    {
      id: "gal-nails-1",
      title: "Sculpted Gel Extensions & French Tips",
      category: "Nails & Spa",
      image: "/images/salon/nail-extensions.jpg",
      alt: "Nail technician crafting delicate French tip gel extensions",
      aspect: "landscape",
      objectPosition: "center center"
    },
    {
      id: "gal-nails-2",
      title: "Artisan Tortoise & Gloss Nail Art",
      category: "Nails & Spa",
      image: "/images/salon/nail-art.jpg",
      alt: "Custom hand-painted tortoise shell artisan nail art design",
      aspect: "portrait",
      objectPosition: "center center"
    },
    {
      id: "gal-nails-3",
      title: "Floral Botanical Spa Pedicure",
      category: "Nails & Spa",
      image: "/images/salon/spa-manicure.jpg",
      alt: "Aromatic floral soak spa pedicure therapy for soothing relaxation",
      aspect: "landscape",
      objectPosition: "center center"
    }
  ],

  // Appointment Form Configuration
  appointmentForm: {
    serviceCategories: [
      "Haircut & Styling (He & She)",
      "Hair Spa & Deep Conditioning",
      "Hair Colouring & Highlights",
      "Keratin / Smoothing / Rebonding",
      "Skin Cleanup & Herbal Facials",
      "Eyebrow Threading & Waxing",
      "Bridal & Engagement Makeup",
      "Party & Occasion Styling",
      "Nail Art & Extensions",
      "Manicure, Pedicure & Body Spa",
      "Beauty Academy Courses Enquiry",
      "General Consultation / Other"
    ],
    timeSlots: [
      "Morning (10:30 AM - 01:00 PM)",
      "Afternoon (01:00 PM - 04:00 PM)",
      "Evening (04:00 PM - 07:30 PM)",
      "Flexible / Any Time"
    ],
    disclaimer: "Please note: Submitting this form sends an appointment enquiry via WhatsApp to +91 98603 47226. Your booking is confirmed only after the salon verifies slot availability and connects back with you."
  }
}

