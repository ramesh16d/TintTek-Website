// src/data/videoData.js
// One entry per video watch page (/videos/:slug). Google only indexes a video
// when it is the main content of its page, so each clip gets its own page here
// with VideoObject schema (see VideoWatchPage.jsx) and a video sitemap entry
// (see generate-sitemap.cjs).
//
// Plain data only (no JSX): generate-sitemap.cjs and scripts/prerender-ssr.js
// import this file directly in Node.
//
// - file / poster: served from /public. Use H.264 MP4 (not .mov/HEVC) so
//   Googlebot and every browser can decode it.
// - uploadDate: when the clip was first published on the site (git history).
// - duration: ISO 8601, from ffprobe.

export const VIDEO_SITE = "https://tinttekplus.com";

export const videos = [
  {
    slug: "customer-testimonial",
    title: "Customer Testimonial: Why I Chose Tint Tek Plus",
    metaTitle: "Customer Testimonial Video | Tint Tek Plus Garland, TX",
    metaDescription:
      "Watch a Tint Tek Plus customer explain why they chose our Garland, TX shop for their vehicle's window tint, paint protection, and ceramic coating.",
    file: "/videos/web/customer-testimonial.mp4",
    poster: "/videos/web/customer-testimonial-poster.webp",
    orientation: "portrait",
    duration: "PT47S",
    uploadDate: "2025-08-24T12:00:00-05:00",
    paragraphs: [
      "We asked one of our customers a simple question: what made you choose Tint Tek Plus? In this short interview, filmed in our Garland, Texas shop, they share their experience in their own words.",
      "Most of our customers find us through referrals and reviews, and we work hard to earn that trust on every vehicle. We take time to explain your options, recommend what actually fits your vehicle and budget, and complete every installation in-house.",
      "If you're comparing shops for window tint, paint protection film, ceramic coating, or windshield protection in Dallas–Fort Worth, we'd love to show you around and answer your questions in person.",
    ],
    related: { label: "See our work in the gallery", to: "/gallery" },
    keywords: "Tint Tek Plus reviews, window tint testimonial Dallas, Garland TX tint shop reviews",
  },
  {
    slug: "porsche-911-gt3-rs-paint-protection-film",
    title: "Porsche 911 GT3 RS Paint Protection Film Installation",
    metaTitle: "Porsche 911 GT3 RS PPF Installation Video | Tint Tek Plus",
    metaDescription:
      "Watch Tint Tek Plus install paint protection film on a Porsche 911 GT3 RS at our Garland, TX shop, from prep to wrapped edges and the finished car.",
    file: "/videos/web/ppf.mp4",
    poster: "/videos/web/ppf-poster.webp",
    orientation: "landscape",
    duration: "PT47S",
    uploadDate: "2025-08-24T12:00:00-05:00",
    paragraphs: [
      "This video follows a black Porsche 911 GT3 RS through a paint protection film installation at our Garland, Texas shop, from careful surface prep to laying, squeegeeing, and trimming film on the panels.",
      "Paint protection film (PPF) is a clear, self-healing urethane film that helps protect your paint from rock chips, road debris, light scratches, and bug and bird-dropping damage. On a car like the GT3 RS, which sits low and sees a lot of highway debris, the front end takes the most abuse.",
      "We install STEK paint protection film, and we wrap edges wherever the panel allows for a near-factory look. Coverage options range from high-impact areas to a full front clip or the full body.",
    ],
    related: { label: "Paint protection film service", to: "/services/vehicle-paint-protection" },
    brand: { label: "About STEK PPF", to: "/brands/stek" },
    keywords: "Porsche GT3 RS PPF, paint protection film Dallas, STEK PPF install, clear bra Garland TX",
  },
  {
    slug: "porsche-911-gt3-rs-windshield-protection-film",
    title: "Porsche 911 GT3 RS Windshield Protection Film Installation",
    metaTitle: "Windshield Protection Film on a Porsche 911 GT3 RS | Tint Tek Plus",
    metaDescription:
      "Watch Tint Tek Plus install windshield protection film on a Porsche 911 GT3 RS to help prevent rock chips and cracks. Garland, TX.",
    file: "/videos/web/windshield.mp4",
    poster: "/videos/web/windshield-poster.webp",
    orientation: "portrait",
    duration: "PT41S",
    uploadDate: "2025-03-31T12:00:00-05:00",
    paragraphs: [
      "In this video, our installers apply windshield protection film to a Porsche 911 GT3 RS, shaping the film to the curve of the glass before the finished car rolls out of our Garland, Texas shop.",
      "Windshield protection film is a nearly invisible layer on the outside of the glass. It's designed to absorb and spread the impact of everyday road debris, helping reduce the chance of rock chips and cracks.",
      "On many newer vehicles, replacing a windshield is expensive, and the cameras and driver-assistance sensors behind the glass may need to be recalibrated afterward. Protecting the glass up front is often the more affordable option.",
    ],
    related: { label: "Windshield protection film service", to: "/services/windshield-protection-film" },
    brand: { label: "About ExoShield", to: "/brands/exoshield" },
    keywords: "windshield protection film Dallas, ExoShield install, Porsche windshield film, rock chip protection",
  },
  {
    slug: "gmc-sierra-at4-ceramic-coating",
    title: "GMC Sierra AT4 Ceramic Coating Application",
    metaTitle: "GMC Sierra AT4 Ceramic Coating Video | Tint Tek Plus Garland, TX",
    metaDescription:
      "Watch Tint Tek Plus apply a professional ceramic coating to a red GMC Sierra AT4 at our Garland, TX shop for deep gloss and easier washing.",
    file: "/videos/web/ceramic.mp4",
    poster: "/videos/web/ceramic-poster.webp",
    orientation: "portrait",
    duration: "PT33S",
    uploadDate: "2025-09-14T12:00:00-05:00",
    paragraphs: [
      "This video shows a red GMC Sierra AT4 getting a professional ceramic coating at our Garland, Texas shop, from applying the coating panel by panel to the finished, glossy truck under the shop lights.",
      "A ceramic coating bonds to your paint and creates a durable, slick layer that adds gloss, beads water, and makes your vehicle much easier to wash. It lasts far longer than traditional wax or sealant.",
      "Preparation matters as much as the coating. Before we coat a vehicle, we wash and decontaminate it, inspect the paint, and recommend paint correction when needed so the coating locks in a clean finish. We use Gtechniq professional coatings.",
    ],
    related: { label: "Ceramic coating service", to: "/services/ceramic-coating" },
    brand: { label: "About Gtechniq", to: "/brands/gtechniq" },
    keywords: "ceramic coating Dallas, GMC Sierra ceramic coating, Gtechniq coating Garland TX, truck ceramic coating",
  },
  {
    slug: "genesis-taillight-tint",
    title: "Hyundai Genesis 5.0 Taillight Tint Installation",
    metaTitle: "Genesis Taillight Tint Installation Video | Tint Tek Plus",
    metaDescription:
      "Watch Tint Tek Plus tint the taillights on a Hyundai Genesis 5.0 with smoked protection film, before and after. Garland, TX.",
    file: "/videos/web/headlight.mp4",
    poster: "/videos/web/headlight-poster.webp",
    orientation: "portrait",
    duration: "PT18S",
    uploadDate: "2025-04-06T12:00:00-05:00",
    paragraphs: [
      "A quick before-and-after: we install smoked film on the taillights of a Hyundai Genesis 5.0 sedan, giving the rear end a darker, cleaner look.",
      "Headlight and taillight film does more than change the look. It adds a protective layer that helps guard the lenses against rock chips, scratches, and the yellowing and hazing that sun exposure causes over time.",
      "We offer clear protection film as well as tinted options. Ask us about what's legal for your vehicle in Texas before you choose a darker shade.",
    ],
    related: { label: "Headlight & taillight services", to: "/services/headlight-services" },
    keywords: "taillight tint Dallas, smoked taillight film, headlight protection film Garland TX, Genesis taillight tint",
  },
  {
    slug: "truck-window-tint-installation",
    title: "Pickup Truck Window Tint Installation with LLumar Film",
    metaTitle: "Truck Window Tint Installation Video | Tint Tek Plus Garland, TX",
    metaDescription:
      "Watch Tint Tek Plus install LLumar window tint on a pickup truck at our Garland, TX shop, from cutting the film to the final squeegee.",
    file: "/videos/web/vehicle-window-tint.mp4",
    poster: "/videos/web/vehicle-window-tint-poster.webp",
    orientation: "landscape",
    duration: "PT1M9S",
    uploadDate: "2025-04-25T12:00:00-05:00",
    paragraphs: [
      "Go inside our Garland, Texas shop as our installers tint the windows on a pickup truck. You'll see the door panels protected, the film shaped and applied, and each window squeegeed for a clean, bubble-free finish.",
      "We install LLumar and FormulaOne window films. Ceramic films reject a large share of the sun's heat and block UV, which makes a real difference in a Texas summer, and the shade you choose is about looks and privacy rather than heat rejection.",
      "Every vehicle install follows Texas window tint law. We'll walk you through legal shade options for your windows before we start.",
    ],
    related: { label: "Vehicle window tinting service", to: "/services/vehicle-window-tinting" },
    brand: { label: "About LLumar", to: "/brands/llumar" },
    keywords: "truck window tint Dallas, LLumar window tint install, car window tinting Garland TX, ceramic window tint",
  },
  {
    slug: "tesla-window-tint",
    title: "Tesla Window Tint Installation",
    metaTitle: "Tesla Window Tint Installation Video | Tint Tek Plus Garland, TX",
    metaDescription:
      "Watch Tint Tek Plus tint the windows and glass roof on a Tesla at our Garland, TX shop using LLumar ceramic window film.",
    file: "/videos/web/tesla.mp4",
    poster: "/videos/web/tesla-poster.webp",
    orientation: "landscape",
    duration: "PT27S",
    uploadDate: "2025-04-06T12:00:00-05:00",
    paragraphs: [
      "Watch our installers tint a Tesla at our Garland, Texas shop, including the side windows and the large glass roof that lets so much heat into the cabin.",
      "Tesla glass covers a lot of surface area, so ceramic window film makes a noticeable difference in cabin temperature, glare, and UV exposure, and it helps the air conditioning work less on hot days.",
      "We tint Model 3, Model Y, Model S, Model X, and Cybertruck, and we'll recommend film and shades that suit your Tesla and comply with Texas law.",
    ],
    related: { label: "Tesla window tinting service", to: "/services/tesla-window-tinting" },
    brand: { label: "About LLumar", to: "/brands/llumar" },
    keywords: "Tesla window tint Dallas, Tesla glass roof tint, Model Y tint Garland TX, Tesla ceramic tint",
  },
  {
    slug: "residential-window-film-installation",
    title: "Residential Window Film Installation",
    metaTitle: "Home Window Film Installation Video | Tint Tek Plus DFW",
    metaDescription:
      "Watch Tint Tek Plus install residential window film in a Dallas–Fort Worth home to reduce heat, glare, and UV exposure.",
    file: "/videos/web/residential.mp4",
    poster: "/videos/web/residential-poster.webp",
    orientation: "landscape",
    duration: "PT50S",
    uploadDate: "2025-09-14T12:00:00-05:00",
    paragraphs: [
      "In this video, our installer measures, cuts, and applies window film inside a home in the Dallas–Fort Worth area, working window by window for a clean edge on every pane.",
      "Residential window film helps keep rooms cooler, cuts glare on screens, and blocks most UV rays that fade floors, furniture, and artwork, without changing your view or the way your home looks from the street.",
      "We offer LLumar residential films in a range of shades, from nearly clear to darker privacy options, and we'll help you pick the right one for each room.",
    ],
    related: { label: "Residential window tinting service", to: "/services/residential-window-tinting" },
    brand: { label: "About LLumar", to: "/brands/llumar" },
    keywords: "residential window tint Dallas, home window film DFW, LLumar residential film, house window tinting",
  },
  {
    slug: "commercial-window-film-installation",
    title: "Commercial Window Film Installation",
    metaTitle: "Commercial Window Film Installation Video | Tint Tek Plus DFW",
    metaDescription:
      "Watch Tint Tek Plus install commercial window film on an office building in Dallas–Fort Worth for heat, glare, and UV control.",
    file: "/videos/web/commercial.mp4",
    poster: "/videos/web/commercial-poster.webp",
    orientation: "portrait",
    duration: "PT45S",
    uploadDate: "2025-03-31T12:00:00-05:00",
    paragraphs: [
      "Follow along as our team installs window film on a commercial building, from measuring and cutting the film to applying it on large glass doors and windows.",
      "Commercial window film helps offices and storefronts stay cooler, reduces glare for the people working inside, and blocks UV rays that fade merchandise and furnishings. Many businesses also use it for privacy or a more uniform look from outside.",
      "We work with businesses across Dallas–Fort Worth and schedule installs to keep disruption to your day as low as possible.",
    ],
    related: { label: "Commercial window tinting service", to: "/services/commercial-window-tinting" },
    brand: { label: "About LLumar", to: "/brands/llumar" },
    keywords: "commercial window tint Dallas, office window film DFW, storefront window tinting, LLumar commercial film",
  },
];

export const videosBySlug = Object.fromEntries(videos.map((v) => [v.slug, v]));

// "PT1M9S" -> "1:09"
export function formatDuration(iso) {
  const m = /PT(?:(\d+)M)?(?:(\d+)S)?/.exec(iso) || [];
  const min = Number(m[1] || 0);
  const sec = Number(m[2] || 0);
  return `${min}:${String(sec).padStart(2, "0")}`;
}
