export const imageSet = {
  hero: "/images/hero-omani-gentleman.png",
  atelier: "/images/atelier-tailoring.png",
  fabric: "/images/fabric-macro.png",
  lifestyle: "/images/vip-arrival.png",
  collection: "/images/collection-salon.png"
};

export const collections = [
  {
    slug: "royal-collection",
    title: "Royal Collection",
    image: imageSet.collection,
    mood: "Ceremony / Authority / Majlis",
    description:
      "Ceremonial dishdasha crafted for grand majlis evenings, national celebrations, and occasions where presence must be unmistakable.",
    detail: "Hand-finished collars, luminous cotton, discreet ceremonial accents.",
    narrative:
      "A formal expression of Omani prestige, cut for men who understand that ceremony requires control, restraint, and a garment with quiet gravity.",
    story:
      "Built around commanding stillness, the Royal Collection is tailored for national occasions, family majlis evenings, and ceremonial rooms where every detail must feel deliberate.",
    fabricHighlights: ["Pearl cotton", "Luminous silk blend", "Structured collar canvas"],
    specifications: ["Ceremonial collar balance", "Hand-finished cuffs", "Private monogram option", "Formal fall inspection"]
  },
  {
    slug: "executive-collection",
    title: "Executive Collection",
    image: imageSet.hero,
    mood: "Leadership / Boardroom / Travel",
    description:
      "A precise business wardrobe for boardrooms, private offices, and men who treat elegance as part of their authority.",
    detail: "Clean silhouettes, fast crease recovery, executive-grade finishing.",
    narrative:
      "Designed for principals, executives, and advisors who move between offices, private meetings, and formal appointments without losing composure.",
    story:
      "The Executive Collection is calibrated for travel, boardroom presence, and long days that require immaculate structure without visual noise.",
    fabricHighlights: ["Executive cotton", "Crease recovery weave", "Climate-balanced lining"],
    specifications: ["Boardroom silhouette", "Travel-ready drape", "Soft shoulder control", "Priority production route"]
  },
  {
    slug: "signature-collection",
    title: "Wedding Collection",
    image: imageSet.lifestyle,
    mood: "Wedding / Family Ceremony / Evening",
    description:
      "A graceful ceremonial wardrobe for weddings, family receptions, and evenings where elegance should feel radiant but never excessive.",
    detail: "Soft ivory palette, luminous drape, ceremonial cuffs, refined collar structure.",
    narrative:
      "A composed wedding expression for grooms, fathers, and honoured guests who want the garment to carry light, dignity, and emotional permanence.",
    story:
      "The Wedding Collection is treated like a private ceremony in cloth: fabric is selected for light, photography, movement, and the quiet confidence required on a significant day.",
    fabricHighlights: ["Soft ivory cotton", "Silk-lustre blend", "Photographic pearl finish"],
    specifications: ["Wedding consultation", "Ceremonial cuff finish", "Family set coordination", "Final press presentation"]
  },
  {
    slug: "heritage-collection",
    title: "Heritage Collection",
    image: imageSet.atelier,
    mood: "Omani Heritage / Craft / Memory",
    description:
      "Traditional craftsmanship interpreted with modern luxury restraint, preserving the dignity of Omani dress.",
    detail: "Heritage-inspired stitching, atelier construction, premium cottons.",
    narrative:
      "A respectful interpretation of Omani identity, shaped through handwork, proportion, and details that feel inherited rather than decorated.",
    story:
      "Heritage is expressed through proportion, restraint, and handwork rather than ornament, giving the collection a sense of continuity and cultural precision.",
    fabricHighlights: ["Premium Omani cotton", "Heritage hand-stitch", "Matte ceremonial weave"],
    specifications: ["Atelier handwork", "Traditional collar discipline", "Heritage stitch mapping", "Archive-inspired finishing"]
  },
  {
    slug: "imperial-vip-collection",
    title: "VIP Bespoke Collection",
    image: imageSet.fabric,
    mood: "Private / Rare / Invitation",
    description:
      "A private collection for members, produced with rare fabrics, dedicated advisory, and invitation-only finishing options.",
    detail: "Rare imported fabrics, personal advisor, private delivery.",
    narrative:
      "The most discreet collection, reserved for clients who expect rare cloth, private fittings, and a wardrobe handled with concierge precision.",
    story:
      "The VIP Bespoke Collection is managed as a private wardrobe service, with limited fabrics, appointment discretion, and advisory attention from first request to delivery.",
    fabricHighlights: ["Rare imported cotton", "Limited silk blend", "Private fabric reserve"],
    specifications: ["Dedicated advisor", "After-hours fitting", "Concierge delivery", "Invitation-only finishing"]
  }
];

export const journalEntries = [
  {
    title: "The Quiet Weight Of Pearl Cotton",
    category: "Fabric Stories",
    image: imageSet.fabric,
    excerpt:
      "A study of opacity, climate, hand-feel, and why the most luxurious dishdasha fabrics are judged first by restraint."
  },
  {
    title: "Inside The Private Fitting Room",
    category: "VIP Fittings",
    image: imageSet.hero,
    excerpt:
      "The atmosphere, etiquette, and preparation behind a consultation designed for principals and private clients."
  },
  {
    title: "Omani Dress Codes, Modern Authority",
    category: "Heritage",
    image: imageSet.lifestyle,
    excerpt:
      "How proportion, collar discipline, and finishing details translate tradition into a contemporary luxury language."
  },
  {
    title: "The Final Press",
    category: "Craftsmanship",
    image: imageSet.atelier,
    excerpt:
      "A garment is not complete when it is stitched. It is complete when the fall, light, and line are finally approved."
  }
];

export const tailoringSteps = [
  {
    step: "01",
    title: "Consultation",
    description:
      "A private style session defines occasion, fit preference, collar language, and the level of presence the garment must carry."
  },
  {
    step: "02",
    title: "Measurements",
    description:
      "Master tailors record posture, shoulder balance, sleeve fall, and body proportions with atelier-level precision."
  },
  {
    step: "03",
    title: "Fabric Selection",
    description:
      "Cottons, silk blends, and imported textiles are curated by climate, movement, hand-feel, and ceremonial tone."
  },
  {
    step: "04",
    title: "Tailoring",
    description:
      "The garment moves through cutting, handwork, collar formation, cuff finishing, and proportional refinement."
  },
  {
    step: "05",
    title: "Quality Inspection",
    description:
      "Every seam, fall line, button, and fold is reviewed under controlled light before the final press."
  },
  {
    step: "06",
    title: "Delivery",
    description:
      "Finished pieces are presented through private collection, home delivery, or concierge wardrobe handover."
  }
];

export const fabrics = [
  {
    title: "Cotton",
    image: imageSet.fabric,
    metric: "Everyday refinement",
    description:
      "Breathable, elegant, and structured for Oman's climate without losing the crisp presence expected of luxury dress."
  },
  {
    title: "Premium Cotton",
    image: imageSet.collection,
    metric: "Pearl-white finish",
    description:
      "A smoother hand-feel with a stronger drape, selected for men who want daily garments to feel ceremonial."
  },
  {
    title: "Silk Blend",
    image: imageSet.lifestyle,
    metric: "Soft luminous fall",
    description:
      "A quietly radiant blend for evening wear, private receptions, and high-formality moments."
  },
  {
    title: "Luxury Imported Fabrics",
    image: imageSet.atelier,
    metric: "Curated rarity",
    description:
      "Limited seasonal fabrics chosen for texture, resilience, and an unmistakably international luxury hand."
  }
];

export const memberships = [
  {
    name: "Silver",
    tone: "silver",
    price: "OMR 500+",
    badge: "Essential Privilege",
    description:
      "A refined entry into the house for clients who want reliable priority, private fitting access, and a more considered tailoring rhythm.",
    benefits: ["Private fitting", "Priority tailoring", "VIP consultation", "Complimentary delivery", "Seasonal fabric preview"]
  },
  {
    name: "Gold",
    tone: "gold",
    price: "OMR 900+",
    badge: "Preferred House Client",
    description:
      "A higher-touch membership for men who need sharper appointment control, wardrobe planning, and access to more selective finishing.",
    benefits: ["Private fitting", "Priority tailoring", "VIP consultation", "Complimentary delivery", "Exclusive events access"]
  },
  {
    name: "Royal Elite",
    tone: "royal",
    price: "By Invitation",
    badge: "Private Atelier Priority",
    description:
      "A discreet privilege tier for principals, family offices, and clients who expect the atelier to prepare around their calendar.",
    benefits: ["Dedicated advisor", "After-hours private fitting", "Priority tailoring", "VIP consultation", "Exclusive events access"]
  },
  {
    name: "Diamond",
    tone: "diamond",
    price: "House Circle",
    badge: "Concierge Wardrobe",
    description:
      "The most private circle, built for rare fabric access, concierge wardrobe handling, and appointments arranged with absolute discretion.",
    benefits: ["Personal concierge", "Rare fabric reserve", "Private fitting", "Complimentary delivery", "Invitation-only previews"]
  }
];

export const consultationTimeline = [
  {
    number: "01",
    title: "Private Request",
    description:
      "The concierge records occasion, preferred timing, privacy requirements, and whether the visit is for ceremony, business, or wardrobe planning."
  },
  {
    number: "02",
    title: "Room Preparation",
    description:
      "A private advisor prepares fabric trays, measurement references, collar directions, and a recommended production calendar before arrival."
  },
  {
    number: "03",
    title: "Atelier Appointment",
    description:
      "The fitting is conducted with master tailoring attention, quiet service, and clear guidance on fabric, fall, finishing, and delivery."
  },
  {
    number: "04",
    title: "Concierge Follow-Up",
    description:
      "The house confirms production details through the client's preferred private channel, including a WhatsApp placeholder for rapid coordination."
  }
];

export const consultationHighlights = [
  "VIP concierge messaging",
  "WhatsApp appointment placeholder",
  "Private fitting room preparation",
  "Fabric and occasion advisory"
];

export const features = [
  {
    title: "Master Tailors",
    description:
      "Senior makers trained in Omani proportions, clean shoulder balance, and the disciplined restraint of luxury menswear."
  },
  {
    title: "Precision Craftsmanship",
    description:
      "Every collar, sleeve, and fall line is shaped to sit naturally, photograph beautifully, and move with control."
  },
  {
    title: "Luxury Fabrics",
    description:
      "Textiles are selected by climate performance, texture, opacity, and how they hold dignity throughout the day."
  },
  {
    title: "Fast Delivery",
    description:
      "Expedited atelier routes are available without turning refinement into haste or compromising inspection."
  },
  {
    title: "Personalized Service",
    description:
      "Appointments are guided around wardrobe goals, events, personal preferences, and repeat measurement records."
  },
  {
    title: "Exclusive Finishing",
    description:
      "Discreet embroidery, collar refinements, button choices, and ceremonial treatments remain reserved and elegant."
  }
];

export const testimonials = [
  {
    name: "Sayyid Khalid Al Busaidi",
    position: "Private Banker",
    rating: 5,
    quote:
      "The fit has the quiet confidence I need for client meetings. Nothing feels loud, but everyone notices the finish."
  },
  {
    name: "Eng. Rashid Al Hinai",
    position: "Property Developer",
    rating: 5,
    quote:
      "Their team understands proportion. My dishdasha feels tailored to my posture, not just my measurements."
  },
  {
    name: "Dr. Mahmood Al Zadjali",
    position: "Consultant Surgeon",
    rating: 5,
    quote:
      "The premium cotton keeps its structure through long days. The service is calm, exact, and genuinely private."
  },
  {
    name: "Faisal Al Harthy",
    position: "Hospitality Group Director",
    rating: 5,
    quote:
      "Imperial Black feels like a luxury house membership. Appointments, delivery, and advice are handled beautifully."
  },
  {
    name: "Nasser Al Rawahi",
    position: "Family Office Advisor",
    rating: 5,
    quote:
      "The finishing is subtle but superior. It is the kind of garment that looks expensive without needing to announce it."
  },
  {
    name: "Hamad Al Riyami",
    position: "Aviation Executive",
    rating: 5,
    quote:
      "For travel, meetings, and formal evenings, the consistency is exceptional. Every piece arrives inspection-ready."
  }
];

export const gallery = [
  {
    title: "Private Fitting",
    image: imageSet.hero,
    span: "md:row-span-2"
  },
  {
    title: "Atelier Handwork",
    image: imageSet.atelier,
    span: ""
  },
  {
    title: "Fabric Ceremony",
    image: imageSet.fabric,
    span: ""
  },
  {
    title: "VIP Arrival",
    image: imageSet.lifestyle,
    span: "md:row-span-2"
  },
  {
    title: "Collection Salon",
    image: imageSet.collection,
    span: ""
  },
  {
    title: "Imperial Finish",
    image: imageSet.atelier,
    span: ""
  }
];

export const dashboardMetrics = {
  revenue: [
    { label: "Monthly Revenue", value: "OMR 128,400", change: "+18%" },
    { label: "Revenue Growth", value: "18.2%", change: "+4.1%" },
    { label: "Average Order Value", value: "OMR 94", change: "+12%" }
  ],
  branches: [
    { label: "Al Khuwair", value: 42 },
    { label: "Qurum", value: 31 },
    { label: "Nizwa", value: 17 },
    { label: "Sohar", value: 10 }
  ],
  customers: [
    { label: "New Customers", value: "486", change: "+22%" },
    { label: "Repeat Customers", value: "1,248", change: "+14%" },
    { label: "VIP Customers", value: "312", change: "+9%" }
  ],
  membership: [
    { label: "Silver Members", value: 520 },
    { label: "Gold Members", value: 286 },
    { label: "Black Members", value: 74 }
  ],
  production: [
    { label: "Daily Production", value: "148 pcs", change: "+11%" },
    { label: "Monthly Production", value: "3,920 pcs", change: "+16%" },
    { label: "Team Performance", value: "96.4%", change: "+3%" }
  ],
  aiInsights: [
    "Revenue increased 18% this month, driven by Executive Collection repeat orders.",
    "VIP customers generated 42% of revenue while representing 13% of the customer base.",
    "Qurum appointments convert 21% higher when fabric previews are prepared before arrival.",
    "Production velocity is strongest on Tuesdays and Wednesdays between 10 AM and 2 PM."
  ]
};

export const crmProfile = {
  name: "H.E. Ahmed Al Kindi",
  tier: "Imperial Black",
  mobile: "+968 9XXX XXXX",
  advisor: "Mansoor Al Balushi",
  lastVisit: "12 June 2026",
  preferences: ["Premium Cotton", "Soft collar structure", "Pearl white", "Discreet cuff embroidery"],
  measurements: [
    { label: "Shoulder", value: "48 cm" },
    { label: "Chest", value: "108 cm" },
    { label: "Sleeve", value: "64 cm" },
    { label: "Length", value: "151 cm" },
    { label: "Collar", value: "41 cm" },
    { label: "Cuff", value: "24 cm" }
  ],
  orders: [
    { id: "ID-2841", collection: "Executive Collection", status: "Final Inspection", value: "OMR 420" },
    { id: "ID-2778", collection: "Royal Collection", status: "Delivered", value: "OMR 680" },
    { id: "ID-2699", collection: "Signature Collection", status: "Delivered", value: "OMR 310" }
  ]
};
