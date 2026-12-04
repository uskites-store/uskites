/* =====================================================================
 * US KITES — SITE CONFIG (single source of truth)
 * ---------------------------------------------------------------------
 * Edit ONLY this file to update the season, WhatsApp number, licence,
 * dates, products and prices. Every place on the page that shows the
 * year, number, licence etc. is filled from here automatically.
 * ===================================================================== */
window.SITE_CONFIG = {
  /* ---- Season ------------------------------------------------------ */
  basantYear: 2027,                 // <- change once a year, nothing else
  // Govt-notified Basant festival dates (ISO format YYYY-MM-DD).
  // Used for the countdown and the "delivery / pickup" section.
  basantDates: ["2027-03-12", "2027-03-13", "2027-03-14"],
  // Set false while dates are not yet notified — page says "dates to be announced".
  datesConfirmed: true,
  bookingOpen: true,                // false => buttons say "Join waiting list"

  /* ---- Business ---------------------------------------------------- */
  brandName: "US Kites",
  tagline: "Fly with US Kites",
  slogan: "Fly Higher, Stronger!",
  logo: "assets/images/logo.svg",   // replace with the original logo file if you have it
  city: "Lahore",
  siteUrl: "https://uskites.store", // live domain (must match CNAME); used for canonical / Open Graph / schema / sitemap
  // WhatsApp number in international format, digits only (no +, no spaces).
  whatsappNumber: "923298750100",   // 0329 8750100
  whatsappDisplay: "0329 8750100",
  pickupAddress: "Nabipura, Lalpul, near Bilal Masjid, Lahore",
  pickupMapUrl: "https://maps.app.goo.gl/LFD3M6DmXedB6tcc8",
  deliveryAreas: "All over Lahore (other cities on request)",
  businessHours: "11:00 AM – 10:00 PM, every day",

  /* ---- TikTok ------------------------------------------------------ */
  // username without "@". Leave "" to hide the TikTok section completely.
  // videos: paste full video links (https://www.tiktok.com/@user/video/123...)
  // — each one shows in a phone frame with its cover. Short vm.tiktok.com
  // links do not work; open them in a browser and copy the full link.
  tiktok: {
    username: "uskites.pk",
    videos: [
      // "https://www.tiktok.com/@uskites.pk/video/7300000000000000000",
    ],
  },
  // Instagram username without "@". Leave "" to hide.
  instagram: "uskites.pk",

  /* ---- Manufacturing licence --------------------------------------- */
  licence: {
    number: "PKFA-LHR-0000",                         // TODO: real licence no.
    issuedBy: "Deputy Commissioner Office, Lahore",  // TODO: issuing authority
    validTill: "2027-12-31",
    image: "assets/images/licence-placeholder.svg",  // replace with scan/photo
  },

  /* ---- Analytics (optional) ---------------------------------------- */
  // If GA4 (gtag) or Meta Pixel (fbq) is installed, WhatsApp clicks are
  // tracked automatically as "generate_lead" / "Lead" events.

  /* ---- Products ----------------------------------------------------
   * category: "tawa15" | "dor"
   * price: number in PKR per `unit`, or null to show "Ask for rate".
   * oldPrice: optional strike-through price.
   * images.front: main photo. images.back: optional 2nd photo (tap to flip).
   * ----------------------------------------------------------------- */
  currency: "Rs",
  // singular / material / about are used on the product pages (kites/<id>/) for SEO copy.
  categories: [
    { id: "tawa15", label: "1.5 Tawa Kites", short: "1.5 Tawa", singular: "1.5 Tawa Kite",
      material: "Kite paper and bamboo (govt approved)",
      about: "The 1.5 Tawa (dedh tawa patang) is the classic Lahori kite size. It is light, quick and easy to control, which makes it a favourite for pecha and for both beginners and experienced flyers. Every kite is handmade in our Lahore workshop from approved paper and bamboo, balanced and checked before it is packed." },
    { id: "dor",    label: "Dor & Pinna",     short: "Dor Pinna", singular: "Dor Pinna",
      material: "Cotton thread only (govt approved, no metal, nylon or glass coating)",
      about: "Our Dor Pinna uses approved cotton thread only. Metal wire, nylon and chemical or glass-coated string are banned because they cause serious accidents, so flying with approved cotton dor keeps you within the law and keeps motorcyclists, children and neighbours safe." },
  ],
  products: [
    { id: "hukam", category: "tawa15", name: "Hukam",
      desc: "White kite with a red cross and spade, the card-lover's pick on every rooftop.",
      unit: "piece", price: null, badge: "Best Seller",
      images: { front: "assets/images/kites/hukam.webp" } },
    { id: "neela-ankhi", category: "tawa15", name: "Neela 2 Ankhi",
      desc: "White kite with 2 navy ankhi, nukka and pan design.",
      unit: "piece", price: null,
      images: { front: "assets/images/kites/neela-ankhi.webp", back: "assets/images/kites/neela-ankhi-2.webp" } },
    { id: "laal-neela-ankhi", category: "tawa15", name: "Laal Neela 2 Ankhi",
      desc: "Red and blue ankhi on white with nukka and pan design. Easy to spot during a pecha.",
      unit: "piece", price: null, badge: "Popular",
      images: { front: "assets/images/kites/laal-neela-ankhi.webp", back: "assets/images/kites/laal-neela-ankhi-2.webp" } },
    { id: "narangi-ankhi", category: "tawa15", name: "Narangi 2 Ankhi",
      desc: "2 orange ankhi on white with nukka and pan design, bright against the sky.",
      unit: "piece", price: null,
      images: { front: "assets/images/kites/narangi-ankhi.webp" } },
    { id: "neela-kona", category: "tawa15", name: "Neela Kona",
      desc: "White kite with a deep blue tail corner and top patch.",
      unit: "piece", price: null,
      images: { front: "assets/images/kites/neela-kona.webp", back: "assets/images/kites/neela-kona-stack.webp" } },
    { id: "kala-ankhi", category: "tawa15", name: "Kala 2 Ankhi",
      desc: "2 bold black ankhi on white with nukka and pan design.",
      unit: "piece", price: null,
      images: { front: "assets/images/kites/kala-ankhi.webp" } },
    { id: "sitara", category: "tawa15", name: "Sitara",
      desc: "Eight-point black star kite with gold work and red tassels.",
      unit: "piece", price: null, badge: "Limited",
      images: { front: "assets/images/kites/sitara.webp" } },
    { id: "kala-kona", category: "tawa15", name: "Kala Kona",
      desc: "Black tail with red tulip cut-work on a white body.",
      unit: "piece", price: null, badge: "Best Seller",
      images: { front: "assets/images/kites/kala-kona.webp", back: "assets/images/kites/kala-kona-2.webp" } },
    { id: "kukkar", category: "tawa15", name: "Kukkar",
      desc: "White kite with a red rooster head and black tail corner.",
      unit: "piece", price: null,
      images: { front: "assets/images/kites/kukkar.webp", back: "assets/images/kites/kukkar-stack.webp" } },
    { id: "kala-gumbad", category: "tawa15", name: "Kala Gumbad",
      desc: "All-black kite with a red dome and orange tulip.",
      unit: "piece", price: null,
      images: { front: "assets/images/kites/kala-gumbad.webp" } },
    { id: "laal-badal", category: "tawa15", name: "Laal Badal",
      desc: "Red cloud cut-work on white with gold accents and a tassel.",
      unit: "piece", price: null,
      images: { front: "assets/images/kites/lal-badal.webp" } },
    { id: "laal-patti", category: "tawa15", name: "Laal Patti",
      desc: "2 red ankhi with black and red stripes, a striking festival design.",
      unit: "piece", price: null,
      images: { front: "assets/images/kites/lal-patti.webp" } },
    { id: "sunehri", category: "tawa15", name: "Sunehri",
      desc: "Matte black kite with shiny gold corners.",
      unit: "piece", price: null,
      images: { front: "assets/images/kites/sunehri.webp" } },

    { id: "minar-35", category: "dor", name: "35 Minar Indian",
      desc: "2000 meter, 2-piece pinna (5 gitthi). Supports Patang and 1.5 Tawa.",
      unit: "pinna", price: null,
      images: { front: "assets/images/kites/minar-35.webp" } },
    { id: "chain-8", category: "dor", name: "8 Chain Indian",
      desc: "2000 meter, 2-piece pinna (5 gitthi). Supports Patang and 1.5 Tawa.",
      unit: "pinna", price: null,
      images: { front: "assets/images/kites/chain-8.webp" } },
    { id: "panda-2", category: "dor", name: "2 Panda Indian",
      desc: "2000 meter, 2-piece pinna (5 gitthi). Supports Patang and 1.5 Tawa.",
      unit: "pinna", price: null,
      images: { front: "assets/images/kites/panda.webp", back: "assets/images/kites/panda-2.webp" } },
  ],
};
