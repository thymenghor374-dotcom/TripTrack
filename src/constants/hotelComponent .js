import {
  Waves, Utensils, Wifi, Car, Dumbbell, Coffee, ConciergeBell, Sparkles, Plane,
  AirVent, Wine, Tv, Laptop, Bath, Sun, Flower2, Baby, Briefcase, ParkingSquare,
  Shirt, Presentation, TreePine, Sunset, Ticket, Hotel,Landmark
} from "lucide-react";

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

/* ---------- data (static placeholder content) ---------- */


export const BREADCRUMB = [
  "Home",
  "Hotels",
  "Cambodia",
  "Phnom Penh",
  "Lumière Riverside Hotel",
];

export const breadcrumbRoutes = {
  Home: "/",
  Hotels: "/hotel",
};

export const PHOTO = {
  exterior: img("photo-1566073771259-6a8506099945", 1600),
  lobby: img("photo-1564501049412-61c2a3083791", 800),
  room: img("photo-1631049307264-da0ec9d70304", 800),
  pool: img("photo-1571896349842-33c89424de2d", 800),
  restaurant: img("photo-1414235077428-338989a2e8c0", 800),
};

export const G = (id) => img(id, 900);
export const GALLERY = {
  all: { label: "All", shots: [
    { label: "Hotel exterior", src: PHOTO.exterior }, { label: "Lobby", src: PHOTO.lobby }, { label: "Room", src: PHOTO.room },
    { label: "Swimming Pool", src: PHOTO.pool }, { label: "Restaurant", src: PHOTO.restaurant } ] },
  luxury: { label: "Luxury", shots: [
    { label: "Executive Suite", src: G("photo-1590490360182-c33d57733427") }, { label: "Grand Lobby", src: G("photo-1564501049412-61c2a3083791") },
    { label: "Presidential Suite", src: G("photo-1611892440504-42a792e24d32") }, { label: "Marble Bathroom", src: G("photo-1584622650111-993a426fbf0a") },
    { label: "Fine Dining", src: G("photo-1414235077428-338989a2e8c0") } ] },
  pool: { label: "Pool", shots: [
    { label: "Infinity Pool", src: G("photo-1571896349842-33c89424de2d") }, { label: "Pool Deck", src: G("photo-1566073771259-6a8506099945") },
    { label: "Poolside Lounge", src: G("photo-1520250497591-112f2f40a3f4") }, { label: "Kids Pool", src: G("photo-1542314831-068cd1dbfeeb") },
    { label: "Sunset Swim", src: G("photo-1551882547-ff40c63fe5fa") } ] },
  spa: { label: "Spa & Wellness", shots: [
    { label: "Spa Entrance", src: G("photo-1540555700478-4be289fbecef") }, { label: "Treatment Room", src: G("photo-1544161515-4ab6ce6db874") },
    { label: "Massage Suite", src: G("photo-1519823551278-64ac92734fb1") }, { label: "Sauna", src: G("photo-1584622650111-993a426fbf0a") },
    { label: "Relaxation Lounge", src: G("photo-1445019980597-93fa8acb246c") } ] },
  rooftop: { label: "Rooftop Bar", shots: [
    { label: "Rooftop Bar", src: G("photo-1514933651103-005eec06c04b") }, { label: "Signature Cocktails", src: G("photo-1470337458703-46ad1756a187") },
    { label: "Skyline Terrace", src: G("photo-1480714378408-67cf0d13bc1b") }, { label: "Sunset Lounge", src: G("photo-1414235077428-338989a2e8c0") },
    { label: "Night Views", src: G("photo-1449824913935-59a10b8d2000") } ] },
  ocean: { label: "Ocean View", shots: [
    { label: "Ocean View", src: G("photo-1507525428034-b723cf961d3e") }, { label: "Sunrise Horizon", src: G("photo-1506929562872-bb421503ef21") },
    { label: "Balcony View", src: G("photo-1519046904884-53103b34b206") }, { label: "Beachfront", src: G("photo-1473116763249-2faaef81ccda") },
    { label: "Sea-view Suite", src: G("photo-1631049307264-da0ec9d70304") } ] },
  city: { label: "City View", shots: [
    { label: "City View", src: G("photo-1480714378408-67cf0d13bc1b") }, { label: "Skyline", src: G("photo-1449824913935-59a10b8d2000") },
    { label: "City at Night", src: G("photo-1519501025264-65ba15a82390") }, { label: "Skyline Room", src: G("photo-1618773928121-c32242e63f39") },
    { label: "Terrace", src: G("photo-1514933651103-005eec06c04b") } ] },
};
export const GALLERY_TABS = Object.keys(GALLERY);

/* kind: gallery → switches gallery tab · room → scrolls to rooms · amenity → scrolls to amenities · info → tooltip only */
export const CHIPS = [
  { id: "luxury", emoji: "⭐", label: "Luxury", kind: "gallery", target: "luxury" },
  { id: "bestseller", emoji: "🔥", label: "Best Seller", kind: "info", tip: "One of the most booked hotels this month." },
  { id: "favorite", emoji: "🏆", label: "Guest Favorite", kind: "info", tip: "Highly rated by previous guests." },
  { id: "premium", emoji: "💎", label: "Premium Hotel", kind: "info", tip: "Selected for its luxury facilities and exceptional service." },
  { id: "cancel", emoji: "✅", label: "Free Cancellation", kind: "room", target: "Free Cancellation" },
  { id: "breakfast", emoji: "🍳", label: "Breakfast Included", kind: "room", target: "Breakfast Included" },
  { id: "shuttle", emoji: "🚐", label: "Airport Shuttle", kind: "amenity", target: "Airport Transfer" },
  { id: "pool", emoji: "🏊", label: "Infinity Pool", kind: "gallery", target: "pool" },
  { id: "spa", emoji: "💆", label: "Spa & Wellness", kind: "gallery", target: "spa" },
  { id: "gym", emoji: "🏋️", label: "Fitness Center", kind: "amenity", target: "Fitness Center" },
  { id: "wifi", emoji: "📶", label: "Free Wi-Fi", kind: "amenity", target: "Free Wi-Fi" },
  { id: "family", emoji: "👨‍👩‍👧", label: "Family Friendly", kind: "info", tip: "Family rooms, a kids club and a children’s pool on site." },
  { id: "couples", emoji: "❤️", label: "Great for Couples", kind: "info", tip: "Romantic suites, riverside dining and couples spa treatments." },
  { id: "eco", emoji: "🌿", label: "Eco Friendly", kind: "info", tip: "Solar hot water, refillable amenities and local sourcing." },
  { id: "rooftop", emoji: "🍸", label: "Rooftop Bar", kind: "gallery", target: "rooftop" },
  { id: "ocean", emoji: "🌅", label: "Ocean View", kind: "gallery", target: "ocean" },
  { id: "city", emoji: "🌇", label: "City View", kind: "gallery", target: "city" },
];

export const roomPulse = (flash, feature) => (flash?.type === "room" && flash.feature === feature ? flash.id : 0);

export const THUMBS = [
  { label: "Lobby", src: PHOTO.lobby },
  { label: "Room", src: PHOTO.room },
  { label: "Swimming Pool", src: PHOTO.pool },
  { label: "Restaurant", src: PHOTO.restaurant },
];

export const HIGHLIGHTS = [
  { icon: Waves, label: "Outdoor Pool" },
  { icon: Utensils, label: "Restaurant" },
  { icon: Wifi, label: "Free Wi-Fi" },
  { icon: Car, label: "Airport Transfer" },
  { icon: Dumbbell, label: "Fitness Center" },
  { icon: Coffee, label: "Breakfast Included" },
  { icon: ConciergeBell, label: "24-hour Reception" },
  { icon: Sparkles, label: "Daily Housekeeping" },
];
export const QUICK_FILTERS = [
  "Free Cancellation",
  "Breakfast",
  "Pay at Hotel",
  "Luxury",
  "Family Friendly",
];

export const AMENITY_ICONS = {
  "Free Wi-Fi": Wifi,
  "Air Conditioning": AirVent,
  "Mini Bar": Wine,
  "Coffee Machine": Coffee,
  TV: Tv,
  Workspace: Laptop,
  "Private Bathroom": Bath,
  Balcony: Sun,
};
export const ALL_AMENITIES = Object.keys(AMENITY_ICONS);

export const ROOMS = [
  {
    id: "deluxe",
    name: "Deluxe King Room",
    bed: "1 King Bed",
    size: "38 m²",
    occupancy: "2 Adults",
    view: "City view",
    old: 189,
    price: 142,
    left: 2,
    imgs: [
      img("photo-1631049307264-da0ec9d70304", 900),
      img("photo-1618773928121-c32242e63f39", 400),
      img("photo-1584622650111-993a426fbf0a", 400),
    ],
    more: [
      img("photo-1611892440504-42a792e24d32", 500),
      img("photo-1590490360182-c33d57733427", 500),
      img("photo-1584622650111-993a426fbf0a", 500),
    ],
    desc: "A calm, light-filled room with a plush king bed, marble bathroom and floor-to-ceiling windows over the city.",
  },
  {
    id: "executive",
    name: "Executive Suite · River View",
    bed: "1 King Bed + Sofa Bed",
    size: "56 m²",
    occupancy: "3 Adults",
    view: "River view",
    old: 265,
    price: 219,
    left: 3,
    imgs: [
      img("photo-1590490360182-c33d57733427", 900),
      img("photo-1611892440504-42a792e24d32", 400),
      img("photo-1584622650111-993a426fbf0a", 400),
    ],
    more: [
      img("photo-1631049307264-da0ec9d70304", 500),
      img("photo-1618773928121-c32242e63f39", 500),
      img("photo-1584622650111-993a426fbf0a", 500),
    ],
    desc: "A separate living area, private balcony and sweeping Mekong river views, with executive lounge access.",
  },
  {
    id: "family",
    name: "Family Twin Room",
    bed: "2 Twin Beds",
    size: "46 m²",
    occupancy: "2 Adults + 2 Children",
    view: "Garden view",
    old: 215,
    price: 176,
    left: 5,
    imgs: [
      img("photo-1618773928121-c32242e63f39", 900),
      img("photo-1631049307264-da0ec9d70304", 400),
      img("photo-1584622650111-993a426fbf0a", 400),
    ],
    more: [
      img("photo-1611892440504-42a792e24d32", 500),
      img("photo-1590490360182-c33d57733427", 500),
      img("photo-1584622650111-993a426fbf0a", 500),
    ],
    desc: "Spacious family comfort with two twin beds, a play corner and direct access to the garden and pool.",
  },
  {
    id: "presidential",
    name: "Presidential Suite",
    bed: "1 King Bed",
    size: "98 m²",
    occupancy: "4 Adults",
    view: "Panoramic river view",
    old: 560,
    price: 459,
    left: 1,
    imgs: [
      img("photo-1611892440504-42a792e24d32", 900),
      img("photo-1590490360182-c33d57733427", 400),
      img("photo-1584622650111-993a426fbf0a", 400),
    ],
    more: [
      img("photo-1631049307264-da0ec9d70304", 500),
      img("photo-1618773928121-c32242e63f39", 500),
      img("photo-1584622650111-993a426fbf0a", 500),
    ],
    desc: "Our signature suite with a private dining room, spa bathroom and a wraparound terrace over the river.",
  },
];
export const INCLUDED = [
  "Daily buffet breakfast",
  "Airport shuttle (on request)",
  "Welcome drink on arrival",
  "Late check-out (subject to availability)",
];
export const ROOM_POLICIES = [
  "Free cancellation until 48 hours before check-in",
  "No prepayment needed — pay at the hotel",
  "Children of all ages welcome",
];

export const FACILITIES = [
  { icon: Flower2, label: "Spa" },
  { icon: Waves, label: "Swimming Pool" },
  { icon: Dumbbell, label: "Gym" },
  { icon: Baby, label: "Kids Club" },
  { icon: Briefcase, label: "Business Center" },
  { icon: ParkingSquare, label: "Parking" },
  { icon: Shirt, label: "Laundry" },
  { icon: Utensils, label: "Restaurant" },
  { icon: Wine, label: "Bar" },
  { icon: Presentation, label: "Meeting Room" },
  { icon: TreePine, label: "Garden" },
  { icon: Sunset, label: "Rooftop Lounge" },
];

export const ATTRACTIONS = [
  {
    name: "Royal Palace",
    dist: "1.2 km",
    walk: "15 min walk",
    src: img("photo-1539650116574-8efeb43e2750", 700),
  },
  {
    name: "National Museum",
    dist: "1.5 km",
    walk: "19 min walk",
    src: img("photo-1566127444979-b3d2b654e3d7", 700),
  },
  {
    name: "Night Market",
    dist: "0.6 km",
    walk: "8 min walk",
    src: img("photo-1555921015-5532091f6026", 700),
  },
  {
    name: "Airport",
    dist: "11 km",
    walk: "25 min drive",
    src: img("photo-1436491865332-7a61a109cc05", 700),
    drive: true,
  },
  {
    name: "Riverside",
    dist: "0.2 km",
    walk: "3 min walk",
    src: img("photo-1507525428034-b723cf961d3e", 700),
  },
  {
    name: "Shopping Mall",
    dist: "2.1 km",
    walk: "6 min drive",
    src: img("photo-1519567241046-7f570eee3ce6", 700),
    drive: true,
  },
];

export const MAP_PINS = [
  { id: "hotel", kind: "hotel", label: "Lumière Riverside", x: 50, y: 52 },
  { id: "airport", kind: "airport", label: "Airport", x: 14, y: 20 },
  { id: "palace", kind: "attraction", label: "Royal Palace", x: 66, y: 30 },
  { id: "museum", kind: "attraction", label: "National Museum", x: 74, y: 56 },
  { id: "market", kind: "attraction", label: "Night Market", x: 38, y: 70 },
  { id: "rest1", kind: "restaurant", label: "Mekong Kitchen", x: 58, y: 76 },
  { id: "rest2", kind: "restaurant", label: "Café Lotus", x: 30, y: 42 },
];
export const PIN_STYLE = {
  hotel: { icon: Hotel, tone: "bg-[#FF6B35] text-white" },
  airport: { icon: Plane, tone: "bg-[#0F172A] text-white" },
  attraction: { icon: Landmark, tone: "bg-sky-500 text-white" },
  restaurant: { icon: Utensils, tone: "bg-emerald-500 text-white" },
};

export const REVIEW_FILTERS = [
  "Newest",
  "Highest Rating",
  "Families",
  "Business",
  "Couples",
  "Solo",
];
export const REVIEWS = [
  {
    name: "Sophie Laurent",
    country: "🇫🇷 France",
    rating: 5.0,
    date: "Stayed Nov 2026",
    room: "Deluxe King Room",
    text: "Impeccable service and a gorgeous riverside setting. The breakfast spread was the best we had on the whole trip.",
  },
  {
    name: "Daniel Kim",
    country: "🇰🇷 South Korea",
    rating: 4.8,
    date: "Stayed Oct 2026",
    room: "Executive Suite",
    text: "Perfect for a business trip. Fast Wi-Fi, a proper desk, and the shuttle got me to the airport on time.",
  },
  {
    name: "Amelia Brooks",
    country: "🇬🇧 United Kingdom",
    rating: 4.9,
    date: "Stayed Oct 2026",
    room: "Family Twin Room",
    text: "Our kids loved the pool and kids club. The staff went out of their way to make us feel at home.",
  },
  {
    name: "Liam Carter",
    country: "🇦🇺 Australia",
    rating: 4.6,
    date: "Stayed Sep 2026",
    room: "Deluxe King Room",
    text: "Beautiful rooms and a fantastic rooftop lounge at sunset. Walking distance to the night market.",
  },
  {
    name: "Mei Tanaka",
    country: "🇯🇵 Japan",
    rating: 5.0,
    date: "Stayed Sep 2026",
    room: "Presidential Suite",
    text: "A truly special anniversary stay. The terrace view over the river was unforgettable.",
  },
  {
    name: "Lucas Meyer",
    country: "🇩🇪 Germany",
    rating: 4.7,
    date: "Stayed Aug 2026",
    room: "Executive Suite",
    text: "Quiet, spotless and very comfortable. Solo travelling here felt safe and effortless.",
  },
];
export const AVATAR_TONES = [
  "from-orange-400 to-[#FF6B35]",
  "from-sky-400 to-blue-600",
  "from-emerald-400 to-teal-600",
  "from-violet-400 to-purple-600",
  "from-rose-400 to-pink-600",
  "from-amber-400 to-orange-500",
];

export const POLICIES = [
  [
    "Check-in",
    "From 2:00 PM. Early check-in is subject to availability — contact the hotel in advance.",
  ],
  [
    "Check-out",
    "Until 12:00 PM. Late check-out can be requested at the front desk.",
  ],
  [
    "Cancellation",
    "Free cancellation up to 48 hours before check-in. After that, the first night is charged.",
  ],
  [
    "Children",
    "Children of all ages are welcome. Kids under 6 stay free using existing beds.",
  ],
  ["Pets", "Pets are not allowed, except for registered service animals."],
  [
    "Payment",
    "Major credit cards and cash are accepted. Pay at the hotel or online.",
  ],
  [
    "Smoking",
    "The property is non-smoking, with a designated smoking area outdoors.",
  ],
  [
    "Extra Beds",
    "Extra beds are available on request for an additional charge, subject to room type.",
  ],
];
export const FAQS = [
  [
    "Is breakfast included?",
    "Breakfast is included with selected rooms. Look for the “Breakfast Included” badge on the room card.",
  ],
  [
    "Can I cancel?",
    "Yes — most rates offer free cancellation up to 48 hours before check-in. Check the badge on each room.",
  ],
  [
    "Is airport pickup available?",
    "Yes. The airport shuttle runs on request and can be arranged when you reserve or by contacting the hotel.",
  ],
  [
    "Does the hotel have parking?",
    "Yes, free on-site parking is available for guests, subject to availability.",
  ],
];

export const SIMILAR = [
  {
    name: "Mekong Palace Hotel",
    rating: "4.7",
    loc: "Phnom Penh, Cambodia",
    price: "$128",
    src: img("photo-1542314831-068cd1dbfeeb", 700),
  },
  {
    name: "Orchid Garden Resort",
    rating: "4.8",
    loc: "Phnom Penh, Cambodia",
    price: "$154",
    src: img("photo-1551882547-ff40c63fe5fa", 700),
  },
  {
    name: "The Heritage Boutique",
    rating: "4.6",
    loc: "Phnom Penh, Cambodia",
    price: "$112",
    src: img("photo-1520250497591-112f2f40a3f4", 700),
  },
  {
    name: "Silk River Suites",
    rating: "4.9",
    loc: "Phnom Penh, Cambodia",
    price: "$187",
    src: img("photo-1445019980597-93fa8acb246c", 700),
  },
  {
    name: "Angkor Crown Hotel",
    rating: "4.5",
    loc: "Phnom Penh, Cambodia",
    price: "$98",
    src: img("photo-1455587734955-081b22074882", 700),
  },
];
export const BUNDLE = [
  { icon: Plane, title: "Flight", text: "Round-trip fares to Phnom Penh" },
  { icon: Hotel, title: "Hotel", text: "Lumière Riverside, your room" },
  { icon: Car, title: "Airport Transfer", text: "Private pickup & drop-off" },
  { icon: Ticket, title: "Activities", text: "City tours & river cruises" },
];

export const DESTINATIONS = [
  "Kampot",
  "Siem Reap",
  "Battambang",
  "Kep",
  "Phnom Penh",
];
