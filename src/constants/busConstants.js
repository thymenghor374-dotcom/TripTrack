import {
  Bus,
  BadgeCheck,
  ShieldCheck,
  Headphones,
  BadgePercent,
  RotateCcw,
  Sparkles,
  UserCheck,
  ClipboardCheck,
  LocateFixed,
  Umbrella,
  PhoneCall,
  Receipt,
  Gauge,
  Users,
  Route,
  Timer,
  CalendarDays,
  Smile,
  MapPin,
  Scale,
  Clock,
  CheckCircle2,
  Tag,
  Building2,
  Landmark,
  HelpCircle,
} from "lucide-react";

/* ---------- shared design tokens & motion presets ---------- */

export const heading = { fontFamily: "'Plus Jakarta Sans', sans-serif" };
export const body = { fontFamily: "'Inter', sans-serif" };
export const img = (id, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};
export const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};
export const sectionReveal = {
  variants: fadeUp,
  initial: "hidden",
  whileInView: "show",
  viewport: { once: true, margin: "-80px" },
};
export const scrollToId = (id) =>
  document
    .getElementById(id)
    ?.scrollIntoView({ behavior: "smooth", block: "start" });

/* ---------- breadcrumb ---------- */

export const BUS_BREADCRUMB = ["Home", "VIP Bus Hire"];

/* ---------- search card ---------- */

export const PICKUP_SUGGESTIONS = [
  { name: "Phnom Penh International Airport", sub: "Airport · Cambodia" },
  { name: "Phnom Penh City Center", sub: "City · Cambodia" },
  { name: "Siem Reap Angkor Airport", sub: "Airport · Cambodia" },
  { name: "Siem Reap Old Market", sub: "Landmark · Cambodia" },
  { name: "Sihanoukville Port", sub: "Port · Cambodia" },
  { name: "Kampot Riverside", sub: "City · Cambodia" },
  { name: "Battambang Bus Station", sub: "Station · Cambodia" },
  { name: "Bangkok Suvarnabhumi Airport", sub: "Airport · Thailand" },
  { name: "Ho Chi Minh City Center", sub: "City · Vietnam" },
];

export const TIME_SLOTS = Array.from({ length: 48 }, (_, i) => {
  const h24 = Math.floor(i / 2);
  const m = i % 2 ? "30" : "00";
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${String(h12).padStart(2, "0")}:${m} ${h24 < 12 ? "AM" : "PM"}`;
});

/* ---------- companies (placeholder logos) ---------- */

export const BUS_COMPANIES = [
  {
    id: "city",
    name: "City Express",
    initials: "CE",
    tone: "from-sky-500 to-blue-700",
  },
  {
    id: "royal",
    name: "Royal Coach",
    initials: "RC",
    tone: "from-amber-400 to-orange-600",
  },
  {
    id: "asia",
    name: "Asia Bus",
    initials: "AB",
    tone: "from-emerald-400 to-teal-700",
  },
  {
    id: "premium",
    name: "Premium Travel",
    initials: "PT",
    tone: "from-violet-500 to-purple-700",
  },
  {
    id: "vip",
    name: "VIP Transit",
    initials: "VT",
    tone: "from-rose-500 to-pink-700",
  },
];
export const companyById = (id) => BUS_COMPANIES.find((c) => c.id === id);

/* ---------- why choose ---------- */

export const WHY_FEATURES = [
  {
    icon: BadgePercent,
    title: "Find Cheap Bus Hire",
    text: "Compare hundreds of operators in one search and always see the best daily rate.",
    tone: "bg-orange-100 text-[#FF6B35]",
  },
  {
    icon: ShieldCheck,
    title: "Book With Confidence",
    text: "Transparent pricing with no hidden fees, so the price you see is the price you pay.",
    tone: "bg-sky-100 text-sky-600",
  },
  {
    icon: RotateCcw,
    title: "Flexible Cancellation",
    text: "Plans change. Cancel free of charge on eligible bookings up to 48 hours before pickup.",
    tone: "bg-emerald-100 text-emerald-600",
  },
  {
    icon: Headphones,
    title: "24/7 Customer Support",
    text: "Real travel experts, ready to help before, during and after your journey.",
    tone: "bg-blue-100 text-blue-600",
  },
  {
    icon: BadgeCheck,
    title: "Verified Bus Operators",
    text: "Every partner is licensed, reviewed and checked before joining TripTrack.",
    tone: "bg-violet-100 text-violet-600",
  },
  {
    icon: Sparkles,
    title: "Premium Fleet",
    text: "Modern, spotless coaches with air conditioning, Wi-Fi and plenty of legroom.",
    tone: "bg-rose-100 text-rose-600",
  },
];

/* ---------- quick navigation ---------- */

export const QUICK_NAV = [
  {
    id: "bus-deals",
    icon: Tag,
    label: "Bus Hire Deals",
    stat: "From $120/day",
  },
  {
    id: "destinations",
    icon: MapPin,
    label: "Popular Destinations",
    stat: "50+ Cities",
  },
  {
    id: "partners",
    icon: Building2,
    label: "Bus Companies",
    stat: "120+ Operators",
  },
  {
    id: "confidence",
    icon: ShieldCheck,
    label: "Hire With Confidence",
    stat: "8 Guarantees",
  },
  { id: "fast-facts", icon: Gauge, label: "Fast Facts", stat: "6 Insights" },
  { id: "faqs", icon: HelpCircle, label: "FAQs", stat: "25 Answers" },
];

/* ---------- destinations ---------- */

export const BUS_DESTINATIONS = [
  {
    name: "Phnom Penh",
    from: 120,
    buses: 84,
    src: "https://i.pinimg.com/736x/13/f8/f0/13f8f0875949833df549cec7e0e014e9.jpg",
  },
  {
    name: "London",
    from: 135,
    buses: 62,
    src: "https://i.pinimg.com/1200x/f8/89/90/f889902b21906f96e410db0520ab0519.jpg",
  },
  {
    name: "Munich",
    from: 110,
    buses: 24,
    src: "https://i.pinimg.com/736x/9c/aa/8c/9caa8cae6836245aaac9f1d6534458e6.jpg",
  },
  {
    name: "Lisbon",
    from: 125,
    buses: 38,
    src: "https://i.pinimg.com/1200x/8d/98/39/8d9839af31276f96640a2ec80dd1ef2f.jpg",
  },
  {
    name: "Brussels",
    from: 105,
    buses: 19,
    src: "https://i.pinimg.com/736x/b7/eb/2d/b7eb2d6ba18df8f998bed4c7b3667f6c.jpg",
  },
  {
    name: "New York",
    from: 115,
    buses: 14,
    src: "https://i.pinimg.com/1200x/ff/d8/d7/ffd8d74ae2e1e32ecaa411eda083e91d.jpg",
  },
  {
    name: "Hong Kong",
    from: 160,
    buses: 120,
    src: "https://i.pinimg.com/736x/82/20/6d/82206d905d42a496348f1e16cf9844a8.jpg",
  },
  {
    name: "Ho Chi Minh City",
    from: 150,
    buses: 96,
    src: "https://i.pinimg.com/1200x/ac/de/2e/acde2ee8c25d147e0dd1eb2be536ea80.jpg",
  },
];

/* ---------- deals ---------- */

export const BUS_CATEGORIES = [
  "Show All",
  "Single-deck Bus",
  "Double-decker Bus",
  "Mini Bus",
  "Luxury Coach",
  "VIP Bus",
  "Electric Bus",
];

const BUS_PHOTOS = [
  "photo-1544620347-c4fd4a3d5957",
  "photo-1570125909232-eb263c188f7e",
  "photo-1557223562-6c77ef16210f",
  "photo-1464219789935-c2d9d9aba644",
  "photo-1469854523086-cc02fe5d8800",
  "https://i.pinimg.com/1200x/0d/2f/d4/0d2fd45541fc4d546c64324e93f4113c.jpg",
  "https://i.pinimg.com/736x/62/b9/f9/62b9f964a17d41d88502ef32c6f00086.jpg",
  "https://i.pinimg.com/1200x/64/5f/e3/645fe3e1bdc22e2782b4daba8a94ef5b.jpg",
  "https://i.pinimg.com/1200x/61/b9/79/61b9797c3c63500e46306fcb7b01d71a.jpg",
];
const bp = (i) => img(BUS_PHOTOS[i % BUS_PHOTOS.length], 900);

export const BUS_DEALS = [
  {
    id: 1,
    name: "Mekong Cruiser 45",
    company: "city",
    category: "Single-deck Bus",
    seats: 45,
    wifi: true,
    luggage: "14 large bags",
    transmission: "Manual",
    price: 185,
    rating: 4.7,
    reviews: 312,
    src: bp(0),
  },
  {
    id: 2,
    name: "Angkor Explorer 50",
    company: "asia",
    category: "Single-deck Bus",
    seats: 50,
    wifi: false,
    luggage: "16 large bags",
    transmission: "Manual",
    price: 170,
    rating: 4.5,
    reviews: 204,
    src: bp(1),
  },
  {
    id: 3,
    name: "Skyline Double-decker",
    company: "royal",
    category: "Double-decker Bus",
    seats: 72,
    wifi: true,
    luggage: "22 large bags",
    transmission: "Automatic",
    price: 340,
    rating: 4.8,
    reviews: 156,
    src: bp(2),
  },
  {
    id: 4,
    name: "City Mini 18",
    company: "city",
    category: "Mini Bus",
    seats: 18,
    wifi: true,
    luggage: "8 large bags",
    transmission: "Automatic",
    price: 120,
    rating: 4.6,
    reviews: 421,
    src: bp(3),
  },
  {
    id: 5,
    name: "Family Hopper 24",
    company: "asia",
    category: "Mini Bus",
    seats: 24,
    wifi: false,
    luggage: "10 large bags",
    transmission: "Manual",
    price: 135,
    rating: 4.4,
    reviews: 188,
    src: BUS_PHOTOS[7],
  },
  {
    id: 6,
    name: "Royal Luxury Coach",
    company: "royal",
    category: "Luxury Coach",
    seats: 38,
    wifi: true,
    luggage: "18 large bags",
    transmission: "Automatic",
    price: 290,
    rating: 4.9,
    reviews: 267,
    src: BUS_PHOTOS[5],
  },
  {
    id: 7,
    name: "Premium Voyager 40",
    company: "premium",
    category: "Luxury Coach",
    seats: 40,
    wifi: true,
    luggage: "20 large bags",
    transmission: "Automatic",
    price: 310,
    rating: 4.8,
    reviews: 143,
    src: bp(0),
  },
  {
    id: 8,
    name: "VIP Executive Lounge",
    company: "vip",
    category: "VIP Bus",
    seats: 24,
    wifi: true,
    luggage: "12 large bags",
    transmission: "Automatic",
    price: 395,
    rating: 5.0,
    reviews: 98,
    src: BUS_PHOTOS[6],
  },
  {
    id: 9,
    name: "EcoGlide Electric 35",
    company: "premium",
    category: "Electric Bus",
    seats: 35,
    wifi: true,
    luggage: "12 large bags",
    transmission: "Automatic",
    price: 260,
    rating: 4.7,
    reviews: 76,
    src: BUS_PHOTOS[8],
  },
];

/* ---------- partners ---------- */

export const APP_FEATURES = [
  "Manage bookings on the go",
  "Live bus tracking",
  "Exclusive app-only deals",
];

/* ---------- hire with confidence ---------- */

export const CONFIDENCE_ITEMS = [
  {
    icon: UserCheck,
    title: "Experienced Drivers",
    text: "Professional drivers with 10–30 years on the road and a spotless safety record.",
  },
  {
    icon: BadgeCheck,
    title: "Licensed Operators",
    text: "Every operator holds valid transport licences and passes our verification.",
  },
  {
    icon: ClipboardCheck,
    title: "Regular Vehicle Inspection",
    text: "Buses are inspected on a strict schedule, so you ride in a safe, reliable vehicle.",
  },
  {
    icon: LocateFixed,
    title: "GPS Tracking",
    text: "Follow your journey in real time and share live location with your group.",
  },
  {
    icon: Umbrella,
    title: "Fully Insured Fleet",
    text: "Comprehensive passenger and vehicle insurance comes with every booking.",
  },
  {
    icon: PhoneCall,
    title: "24/7 Emergency Assistance",
    text: "A dedicated support line is always a call away if something unexpected happens.",
  },
  {
    icon: Sparkles,
    title: "Clean & Sanitized Vehicles",
    text: "Each bus is deep-cleaned and sanitized before every single trip.",
  },
  {
    icon: Receipt,
    title: "Transparent Pricing",
    text: "Fuel, driver and taxes shown up front. No surprises when you pay.",
  },
];

/* ---------- fast facts ---------- */

export const FAST_FACTS = [
  {
    icon: Tag,
    label: "Average Daily Price",
    value: "$185",
    note: "per bus, driver included",
  },
  {
    icon: Users,
    label: "Average Bus Capacity",
    value: "42",
    note: "passenger seats",
  },
  {
    icon: Route,
    label: "Most Popular Route",
    value: "PP → SR",
    note: "Phnom Penh to Siem Reap",
  },
  {
    icon: Timer,
    label: "Average Booking Time",
    value: "3 min",
    note: "from search to confirmation",
  },
  {
    icon: CalendarDays,
    label: "Best Booking Month",
    value: "March",
    note: "lowest prices of the year",
  },
  {
    icon: Smile,
    label: "Customer Satisfaction",
    value: "96%",
    note: "would book again",
  },
];

/* ---------- how to find the best deal ---------- */

export const DEAL_STEPS = [
  {
    icon: MapPin,
    title: "Choose destination",
    text: "Enter your pickup point and where you want to go.",
  },
  {
    icon: Scale,
    title: "Compare operators",
    text: "See prices, ratings and fleets from verified companies side by side.",
  },
  {
    icon: Bus,
    title: "Select your bus",
    text: "Pick the size and style that fits your group and budget.",
  },
  {
    icon: Clock,
    title: "Choose pickup time",
    text: "Set the date and time that works best for your itinerary.",
  },
  {
    icon: CheckCircle2,
    title: "Confirm booking",
    text: "Review the details, confirm and receive your voucher instantly.",
  },
  {
    icon: Landmark,
    title: "Enjoy your journey",
    text: "Sit back, relax and enjoy the ride with your professional driver.",
  },
];

/* ---------- FAQs ---------- */

export const BUS_FAQS = [
  [
    "How old must I be to hire a bus?",
    "Bookings must be made by someone aged 18 or over. All buses come with a licensed, professional driver, so no special driving licence is required from you.",
  ],
  [
    "Can I hire with a driver?",
    "Yes. Every TripTrack bus hire includes an experienced driver by default. You can also request a driver with 10–30 years of experience when you search.",
  ],
  [
    "Can I return at another location?",
    "Yes. Tick “Return to a different location” in the search form and choose where the bus should finish. Some one-way trips may include a small repositioning fee.",
  ],
  [
    "How many passengers are allowed?",
    "It depends on the vehicle. Mini buses seat 18–24 passengers, standard coaches 40–50, and double-deckers up to 72. Seat counts are shown on each bus card.",
  ],
  [
    "Can I cancel for free?",
    "Most bookings offer free cancellation up to 48 hours before pickup. Look for the cancellation details on your chosen bus before confirming.",
  ],
  [
    "Do buses include luggage space?",
    "Yes. Every bus has under-floor luggage storage, and the capacity is listed on each card so you can pick a bus that fits your bags.",
  ],
];

/* ---------- trip planner CTA ---------- */

export const TRIP_CTA_CARDS = [
  {
    key: "hotels",
    title: "Hotels",
    text: "Handpicked stays, from riverside boutiques to five-star resorts.",
    button: "Explore Hotels",
    path: "/hotel"
  },
  {
    key: "flights",
    title: "Flights",
    text: "Compare fares across hundreds of airlines and find your best deal.",
    button: "Find Flights",
    path: "/flights"
  },
];

/* ---------- road trip planning ---------- */

export const ROAD_TRIP_TABS = [
  "Popular Destinations",
  "One-way Bus Hire",
  "Luxury Coaches",
  "Airport Transfers",
];

const CITIES = [
  "Phnom Penh",
  "Siem Reap",
  "Kampot",
  "Sihanoukville",
  "Bangkok",
  "Singapore",
  "Kuala Lumpur",
  "Ho Chi Minh City",
  "Tokyo",
  "Paris",
];

export const ROAD_TRIP_LINKS = {
  "Popular Destinations": CITIES.map((c) => `Bus Hire in ${c}`),
  "One-way Bus Hire": [
    "Phnom Penh to Siem Reap",
    "Siem Reap to Phnom Penh",
    "Phnom Penh to Kampot",
    "Phnom Penh to Sihanoukville",
    "Siem Reap to Bangkok",
    "Phnom Penh to Ho Chi Minh City",
    "Kampot to Kep",
    "Sihanoukville to Koh Kong",
    "Battambang to Siem Reap",
    "Bangkok to Pattaya",
  ].map((r) => `One-way Bus Hire ${r}`),
  "Luxury Coaches": [
    "Phnom Penh",
    "Siem Reap",
    "Sihanoukville",
    "Kampot",
    "Bangkok",
    "Singapore",
    "Kuala Lumpur",
    "Ho Chi Minh City",
    "Tokyo",
    "Paris",
  ].map((c) => `Luxury Coach Hire in ${c}`),
  "Airport Transfers": [
    "Phnom Penh International (PNH)",
    "Siem Reap Angkor (SAI)",
    "Sihanoukville International (KOS)",
    "Bangkok Suvarnabhumi (BKK)",
    "Bangkok Don Mueang (DMK)",
    "Singapore Changi (SIN)",
    "Kuala Lumpur (KUL)",
    "Ho Chi Minh City Tan Son Nhat (SGN)",
    "Tokyo Narita (NRT)",
    "Paris Charles de Gaulle (CDG)",
  ].map((a) => `Airport Transfer Bus · ${a}`),
};
