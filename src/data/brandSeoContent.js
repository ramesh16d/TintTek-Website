// src/data/brandSeoContent.js
// Landing-page content for each /brands/:brand page that sits alongside the
// core brand data in brandData.js. Keyed by the same slug.
//
// Inline links: write [anchor text](/internal/path) inside a paragraph and it
// renders as a client-side link (only use internal paths that exist in App.jsx).
// Absolute URLs, e.g. [anchor](https://example.com), render as external links
// that open in a new tab; use them for manufacturer and authoritative sources.

// Shared "Why Trust Tint Tek Plus with Your Vehicle?" section shown on every
// brand page.
export const whyTrustTintTek = {
  title: "Why Trust Tint Tek Plus with Your Vehicle?",
  paragraphs: [
    "At Tint Tek Plus, we understand that your vehicle is an investment, and we treat it that way.",
    "We're a locally operated automotive protection shop in Garland, Texas, specializing in premium window tint, paint protection film, ceramic coatings, and more.",
    "From daily drivers to luxury and exotic vehicles, our team takes pride in delivering professional craftsmanship, quality products, and an experience that makes our customers feel comfortable from start to finish.",
    "We believe in educating our customers rather than pushing them into the most expensive package. We'll explain your options, show you the differences, and help you choose the protection that makes the most sense for your vehicle and budget.",
    "Our installations are performed in-house in a controlled environment, because preparation, cleanliness, and attention to detail are essential to achieving professional results.",
    "And our relationship doesn't end when you pick up your vehicle. We're always here to answer questions, provide maintenance recommendations, and help with warranty-related concerns.",
  ],
  business: {
    name: "Tint Tek Plus",
    // Matches the address used in the site's LocalBusiness schema.
    address: "2518 W Kingsley Road, Garland, TX 75040",
    phone: "(972) 362-8468",
    phoneHref: "tel:+19723628468",
    hours: "Monday–Saturday, 9 AM–6 PM",
    languages: "English & Spanish assistance available",
  },
};

export const brandSeoContent = {
  llumar: {
    manufacturerUrl: "https://www.llumar.com",
    showBadge: true,
    image: "/gallery/Tint Tek-85.webp",
    imageAlt: "LLumar ceramic window film being installed at Tint Tek Plus in Garland, TX",
    // Wide photo band in the intro section (PageIntro); `image` is used further down.
    introImage: {
      src: "/gallery/gallery10-output.webp",
      alt: "Installers applying LLumar window tint to a Tesla at Tint Tek Plus in Garland, TX",
      caption: "Tesla tint install in progress",
    },
    warranty: {
      title: "Lifetime LLumar warranty",
      body: "Eligible LLumar automotive films carry a nationwide manufacturer's limited lifetime warranty against bubbling, peeling, and discoloration.",
    },
    heroPoints: [
      {
        title: "FormulaOne Select Dealer",
        body: "Multiple film options matched to your vehicle, budget, and the heat rejection you're looking for.",
      },
      {
        title: "Feel the Difference First",
        body: "Our in-shop heat demonstration lets you compare films before you decide.",
      },
      {
        title: "Lighter Doesn't Mean Hotter",
        body: "Ceramic film can outperform much darker traditional tint. Darkness is about looks and privacy.",
      },
    ],
    seo: {
      eyebrow: "FormulaOne Select Dealer · Garland, TX",
      heading: "Window Tint That Does More Than Look Good",
      paragraphs: [
        "That's why we proudly use [LLumar](https://llumar.com/en/) and FormulaOne window films, manufactured by Eastman, one of the most trusted names in the window film industry.",
        "As a LLumar FormulaOne Select Dealer, we offer multiple film options depending on your vehicle, budget, and the level of heat rejection you're looking for. Whether you're driving a daily commuter, family SUV, [Tesla](/services/tesla-window-tinting), or exotic vehicle, we'll help you choose the right film.",
        "One of the biggest things we explain to our customers is that the darkness of your tint doesn't determine how much heat it rejects. You can have a lighter ceramic film that performs better than a much darker traditional film. LLumar's [automotive window tint FAQ](https://llumar.com/en/resources/automotive-window-tint-frequently-asked-questions/) breaks down how visible light, heat, and UV performance differ, and the [International Window Film Association](https://iwfa.com/) is a good independent resource on window film in general.",
        "We also offer [residential](/services/residential-window-tinting) and [commercial](/services/commercial-window-tinting) window film solutions throughout DFW, helping homeowners and businesses reduce heat, glare, and UV exposure.",
        "Every installation is completed at our Garland facility, where we focus on cleanliness, precision, and long-lasting results. Eligible films are backed by the [LLumar manufacturer warranty](https://llumar.com/en/warranty/), and every vehicle install follows the darkness limits in the [Texas Transportation Code, Chapter 547](https://statutes.capitol.texas.gov/Docs/TN/htm/TN.547.htm).",
      ],
      highlights: [
        {
          title: "Automotive Window Tint",
          body: "Ceramic and premium ceramic films for cars, trucks, SUVs, and luxury vehicles.",
          to: "/services/vehicle-window-tinting",
          linkLabel: "Vehicle window tinting",
        },
        {
          title: "Tesla Window Tint",
          body: "Specialized installation for Tesla side windows, rear glass, windshields, and panoramic roofs.",
          to: "/services/tesla-window-tinting",
          linkLabel: "Tesla tinting",
        },
        {
          title: "Windshield Ceramic Film",
          body: "Nearly clear and lighter-shade options designed to reduce heat without dramatically changing visibility. Windshield applications must comply with Texas law.",
          to: "/texas-window-tint-laws",
          linkLabel: "Texas tint laws",
        },
        {
          title: "Residential & Commercial Film",
          body: "Professional heat, glare, and UV protection for homes, offices, and storefronts.",
          to: "/services/residential-window-tinting",
          linkLabel: "Residential film",
        },
      ],
    },
  },

  stek: {
    manufacturerUrl: "https://www.stek-usa.com/",
    showBadge: false,
    image: "/ppf/ppf-service.webp",
    imageAlt: "STEK DYNOshield paint protection film installed on a vehicle at Tint Tek Plus in Garland, TX",
    // Wide photo band in the intro section (PageIntro); `image` is used further down.
    introImage: {
      src: "/gallery/gallery8-output.webp",
      alt: "Full-hood STEK paint protection film being installed at Tint Tek Plus in Garland, TX",
      caption: "Full-hood paint protection film",
    },
    warranty: {
      title: "10-year STEK warranty",
      body: "STEK DYNOshield carries a 10-year limited manufacturer warranty, plus a complimentary two-week installation quality check from us.",
    },
    heroPoints: [
      {
        title: "Self-Healing & Hydrophobic",
        body: "Light swirls fade with heat, and water and grime have a harder time sticking.",
      },
      {
        title: "Tucked & Wrapped Edges",
        body: "Careful prep, and wrapped edges wherever the panel allows, for a near-factory look.",
      },
      {
        title: "Free Two-Week Quality Check",
        body: "Come back after two weeks and we'll inspect the edges and how the film has settled.",
      },
    ],
    seo: {
      eyebrow: "Authorized STEK Installer · Garland, TX",
      heading: "One Rock Is All It Takes",
      paragraphs: [
        "Here in Dallas–Fort Worth, our vehicles deal with constant highway construction, loose gravel, road debris, and everyday wear. Unfortunately, it only takes one rock hitting your front bumper or hood to leave a permanent chip in your paint.",
        "That's where [paint protection film](/services/vehicle-paint-protection) comes in.",
        "At Tint Tek Plus, we proudly install [STEK DYNOshield](https://www.stek-usa.com/paint-protection-film/dynoshield/), an 8-mil-thick, virtually invisible paint protection film designed to help protect your vehicle against rock chips, light scratches, and environmental contamination.",
        "What makes [STEK](https://www.stek-usa.com/) special is its combination of self-healing technology, hydrophobic properties, and exceptional clarity.",
        "Our goal isn't simply to install film. It's to make sure your vehicle leaves our shop looking as close to factory as possible, with protection that will last for years.",
        "We work on everything from everyday commuters and trucks to Teslas, Porsches, Corvettes, Lamborghinis, and other high-end vehicles.",
      ],
      highlights: [
        {
          title: "Full Front Clip PPF",
          body: "Protect the front bumper, full hood, full fenders, mirrors, headlights, door cups, and door edges.",
          to: "/services/vehicle-paint-protection",
          linkLabel: "PPF packages",
        },
        {
          title: "Full-Body PPF",
          body: "Comprehensive protection for painted exterior panels.",
          to: "/services/vehicle-paint-protection",
          linkLabel: "Full-body protection",
        },
        {
          title: "Matte & Satin PPF",
          body: "Preserve factory matte finishes or transform gloss paint into a satin appearance.",
          to: "/services/vehicle-paint-protection",
          linkLabel: "Matte & satin film",
        },
        {
          title: "Custom PPF Packages",
          body: "Rocker panels, rear bumper impact areas, A-pillars, and other high-impact areas.",
          to: "/services/vehicle-paint-protection",
          linkLabel: "Custom coverage",
        },
      ],
    },
  },

  gtechniq: {
    manufacturerUrl: "https://gtechniq.com",
    showBadge: false,
    image: "/ceramic/Tint Tek-111.webp",
    imageAlt: "Gtechniq ceramic coating being applied to a vehicle at Tint Tek Plus in Garland, TX",
    // Wide photo band in the intro section (PageIntro); `image` is used further down.
    introImage: {
      src: "/gallery/gallery6-output.webp",
      alt: "Mercedes-Maybach in for paint protection and coating at Tint Tek Plus in Garland, TX",
      caption: "Mercedes-Maybach in for protection",
    },
    warranty: {
      title: "2-year & 5-year packages",
      body: "Gtechniq EXO from $525, or Crystal Serum Light + EXO from $995. Final pricing depends on vehicle size and paint condition.",
    },
    heroPoints: [
      {
        title: "Easier Washing, Deeper Gloss",
        body: "A slick, water-beading finish that helps your vehicle stay cleaner between washes.",
      },
      {
        title: "Preparation Comes First",
        body: "We wash, decontaminate, inspect, and correct the paint when needed before coating.",
      },
      {
        title: "The Right Package for You",
        body: "Choose 2-year EXO or 5-year Crystal Serum Light + EXO, and we'll explain the difference.",
      },
    ],
    seo: {
      eyebrow: "Gtechniq Certified Installer · Garland, TX",
      heading: "Protection That Makes Your Vehicle Easier to Maintain",
      paragraphs: [
        "At Tint Tek Plus, we use [Gtechniq](https://gtechniq.com) professional [ceramic coatings](/services/ceramic-coating) to help protect your vehicle's finish while making it easier to maintain.",
        "Unlike traditional waxes and sealants that wear away relatively quickly, a professional ceramic coating chemically bonds to the surface, creating a durable layer of protection.",
        "The biggest benefits our customers notice are the enhanced gloss, water-beading properties, and how much easier their vehicles are to wash.",
        "But there's something we always explain: a ceramic coating is only as good as the preparation underneath it.",
        "Before applying a coating, we thoroughly wash and decontaminate the vehicle, inspect the paint, and recommend [paint correction](/services/vehicle-paint-correction) when necessary. This helps us achieve a cleaner finish and proper coating adhesion.",
        "Whether you drive a daily commuter, a brand-new Tesla, a luxury SUV, or a weekend exotic, we'll help you choose the right level of protection for your vehicle.",
      ],
      highlights: [
        {
          title: "2-Year Ceramic Coating",
          body: "Gtechniq EXO for excellent water repellency, gloss, and easier maintenance.",
          to: "/services/ceramic-coating",
          linkLabel: "Ceramic coating",
        },
        {
          title: "5-Year Ceramic Coating",
          body: "Gtechniq Crystal Serum Light paired with EXO for longer-term protection.",
          to: "/services/ceramic-coating",
          linkLabel: "Coating packages",
        },
        {
          title: "Paint Correction",
          body: "Remove or reduce light scratches, swirl marks, and paint imperfections before coating.",
          to: "/services/vehicle-paint-correction",
          linkLabel: "Paint correction",
        },
        {
          title: "Glass & Wheel Coatings",
          body: "Additional protection for glass surfaces and wheels.",
          to: "/services/ceramic-coating",
          linkLabel: "Glass & wheels",
        },
        {
          title: "Ceramic Coating Over PPF",
          body: "Enhance the maintenance and appearance of your paint protection film.",
          to: "/brands/stek",
          linkLabel: "About STEK PPF",
        },
      ],
    },
  },

  exoshield: {
    manufacturerUrl: "https://www.getexoshield.com/",
    showBadge: false,
    image: "/windshield/windshield-service.webp",
    imageAlt: "ExoShield windshield protection film installed on a vehicle at Tint Tek Plus in Garland, TX",
    // Wide photo band in the intro section (PageIntro); `image` is used further down.
    introImage: {
      src: "/gallery/gallery9-output.webp",
      alt: "Windshield protection film being fitted to a vehicle at Tint Tek Plus in Garland, TX",
      caption: "Film fitted to a windshield",
    },
    warranty: {
      title: "3-year limited warranty",
      body: "ExoShield GT3+ and ULTRA carry three-year limited product warranties in eligible markets.",
    },
    heroPoints: [
      {
        title: "Helps Reduce Rock Chips",
        body: "A sacrificial layer that absorbs and spreads impact energy from everyday road debris.",
      },
      {
        title: "Nearly Invisible",
        body: "Designed to be optically clear, with minimal change to how your windshield looks.",
      },
      {
        title: "Vehicle-Specific Fitment",
        body: "We review cameras, sensors, and fitment requirements before recommending a product.",
      },
    ],
    seo: {
      eyebrow: "Windshield Protection · Dallas–Fort Worth",
      heading: "A Small Chip Can Become an Expensive Replacement",
      paragraphs: [
        "One minute your windshield is perfectly fine, and the next, a small rock leaves a chip that can eventually turn into a crack.",
        "For newer vehicles, windshield replacement can be especially expensive. Many modern vehicles have cameras and [advanced driver-assistance systems](https://www.iihs.org/research-areas/advanced-driver-assistance) that may require recalibration after the glass is replaced.",
        "That's why we offer ExoShield [windshield protection film](/services/windshield-protection-film).",
        "[ExoShield](https://www.getexoshield.com/products/windshield-protection-film) is a nearly invisible protective film installed on the exterior of your windshield. It's designed to absorb and distribute the impact energy from everyday road debris, helping reduce the likelihood of rock chips and cracks. You can read more in ExoShield's [product facts](https://www.getexoshield.com/exoshield-facts) and [warranty details](https://www.getexoshield.com/warranty).",
        "We especially recommend windshield protection for customers who drive frequently on highways, own luxury or exotic vehicles, or simply want to help avoid expensive windshield replacements.",
        "At Tint Tek Plus, our goal is to help protect not only your vehicle's paint but also the glass you rely on every day.",
      ],
      highlights: [
        {
          title: "Windshield Protection",
          body: "Exterior film designed to reduce damage from everyday road debris.",
          to: "/services/windshield-protection-film",
          linkLabel: "Windshield protection",
        },
        {
          title: "Tesla Windshield Protection",
          body: "Protection options for Tesla vehicles with expensive windshield glass.",
          to: "/tesla/cybertruck",
          linkLabel: "Tesla protection",
        },
        {
          title: "Luxury & Exotic Vehicles",
          body: "Added protection for specialty windshields that can be costly to replace.",
          to: "/services/windshield-protection-film",
          linkLabel: "Get a quote",
        },
        {
          title: "Complete Vehicle Protection",
          body: "Combine windshield film with STEK PPF and LLumar ceramic window tint.",
          to: "/brands/stek",
          linkLabel: "About STEK PPF",
        },
      ],
    },
  },
};
