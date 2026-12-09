export const WA = "https://wa.me/6282247976327?text=Hi%20Ohana%20Retreat%20Bali%2C%20I%27d%20like%20to%20check%20availability.";
export const PHONE = "+62 822 4797 6327";
export const MAP =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3944.4660930533655!2d115.12344781524108!3d-8.647142690340187!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd239ab0ae4f377%3A0x499a354f1d84f011!2sOhana%20Retreat%20Bali!5e0!3m2!1sen!2sid!4v1579763259977!5m2!1sen!2sid";
export const DIRECTIONS = "https://maps.google.com/?cid=5303610125096120337";

export const NAV = [
  { id: "stay", label: "Stay" },
  { id: "rooms", label: "Rooms" },
  { id: "spaces", label: "Spaces" },
  { id: "nearby", label: "Nearby" },
  { id: "contact", label: "Contact" },
];

export const HERO = [
  { src: "/img/hero-rooftop-sunset.webp", alt: "Rooftop bar at sunset with Indian Ocean views" },
  { src: "/img/aerial-ocean.webp", alt: "Aerial view of Ohana Retreat towards the ocean" },
  { src: "/img/exterior-and-pool.webp", alt: "Ohana Retreat exterior and pool" },
  { src: "/img/lazy-sunset.webp", alt: "Lazy sunset on the rooftop" },
];

export const ROOMS = [
  {
    name: "Mezzanine Loft", units: "One of four lofts",
    text: "Two levels: a king bed with private en-suite below, a lounge loft above.",
    feat: "King bed, en-suite, mini bar, LED TV, lounge chairs",
    imgs: ["loft-living", "loft-bed", "loft-levels", "loft-upstairs", "loft-bathroom"],
  },
  {
    name: "Superior Room", units: "One of two rooms",
    text: "For couples, honeymooners and solo travellers. One calm room, done well.",
    feat: "King bed, en-suite, mini bar, garden windows",
    imgs: ["superior-bedroom-windows", "superior-honeymoon-bed", "superior-bedroom-doors", "superior-bathroom"],
  },
  {
    name: "Full-Size Apartment", units: "The full apartment",
    text: "A bedroom with king bed and en-suite, plus living room, dining table and full kitchen.",
    feat: "King bed, en-suite, kitchen, dining, living room",
    imgs: ["existing-living", "existing-bedroom", "existing-kitchen", "existing-dining", "existing-bathroom"],
  },
  {
    name: "New Apartment", units: "The newest unit",
    text: "Built for rest and work: a luxurious king bed, private en-suite and a cozy TV lounge.",
    feat: "King bed, en-suite, TV lounge, work space",
    imgs: ["new-living", "new-bedroom", "new-exterior", "new-vanity-h1920"],
  },
];

/** The eight doors: one panel per unit, each pointing at its room type. */
export const DOORS = [
  { r: 0, img: "loft-living" }, { r: 0, img: "loft-bed" }, { r: 0, img: "loft-levels" }, { r: 0, img: "loft-upstairs" },
  { r: 1, img: "superior-bedroom-windows" }, { r: 1, img: "superior-honeymoon-bed" },
  { r: 2, img: "existing-living" }, { r: 3, img: "new-living" },
];

export const TILES = [
  { front: "rooftop-lounge", fcap: "Rooftop bar", back: "hero-rooftop-sunset", bcap: "Rooftop bar at sunset" },
  { front: "exterior-and-pool", fcap: "The pool", back: "aerial-top", bcap: "Pool from above" },
  { front: "existing-dining", fcap: "Poolside dining", back: "existing-kitchen", bcap: "Shared kitchen" },
  { front: "lazy-sunset", fcap: "Lazy sunsets", back: "aerial-ocean", bcap: "Ocean on the horizon" },
];

export const NEARBY = [
  { img: "origen-mexican-restaurant-pererenan-bali", title: "Origen Mexican", tag: "Eat", text: "Authentic Mexican flavours with Bali's laid-back soul, in Pererenan." },
  { img: "st-ali-coffee-roasters-bali-near-ohana-retreat-pererenan", title: "St Ali Coffee Roasters", tag: "Coffee", text: "The must-visit specialty coffee shop in Pererenan." },
  { img: "babastreet-in-pererenan-near-ohana-retreat-bali-1280", title: "BABAstreet", tag: "Eat", text: "Where Thai, Malay, Indonesian and Singaporean street food meet." },
  { img: "monthly-and-extended-stay-accommodation-in-canggu-bali-poolside", title: "Monthly stays", tag: "Stay", text: "A month or longer in Canggu, in your own space, without the upkeep." },
  { img: "adventure-activities-in-bali-you-have-to-try-beyond-surfing", title: "Adventure beyond surfing", tag: "Explore", text: "Batur sunrise hikes, waterfall treks, rafting and canyoning." },
  { img: "bali-monthly-rent-for-digital-nomad-accommodation", title: "Digital nomad living", tag: "Guide", text: "Real monthly rents, the best areas and where to stay long term." },
];
