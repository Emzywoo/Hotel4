export const hotel = {
  name: "Bonhill Blu Hotel",
  address: "Enotel Street, off Ezenei Avenue",
  city: "Asaba, Delta State, Nigeria",
  phone: "+234 905 012 0121",
  telephone: "tel:+2349050120121",
  directions: "https://www.google.com/maps/dir/?api=1&destination=Bonhill%20Blu%20Hotel%2C%20Asaba&destination_place_id=ChIJpe8j8EPtQxARqAjuf70mvHk",
  listing: "https://www.google.com/maps?cid=8771928769547864232",
  directory: "https://hotels.ng/hotel/1470826-bonhill-blu-hotel",
  mapEmbed: "https://www.google.com/maps?q=Bonhill%20Blu%20Hotel%2C%20Asaba%2C%20Delta%20State%2C%20Nigeria&output=embed",
} as const;

export const navigation = [
  { label: "Rooms", href: "/rooms" },
  { label: "Dining", href: "/dining" },
  { label: "Events", href: "/events" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
] as const;

export const rooms = [
  {
    id: "classic",
    name: "The Classic",
    image: "/images/classic.webp",
    alt: "Illustrative Classic room with a cobalt throw, woven accents and ivory linen",
    description: "Light timber, soft ivory and a clear hit of blue.",
    detail: "The Classic concept keeps the focus on light, texture and a calm place to settle. Natural wood warms the cream palette and deep blue brings in the colour of the courtyard.",
    features: ["Natural timber", "Woven accents", "Cobalt and ivory palette"],
    guests: 2,
    demoNightlyKobo: 4_600_000,
  },
  {
    id: "deluxe",
    name: "The Deluxe",
    image: "/images/deluxe.webp",
    alt: "Illustrative Deluxe room with a woven headboard and an indigo chair",
    description: "Warm textures and a seat by the light for a slower morning.",
    detail: "The Deluxe room concept pairs a woven headboard with sand tones and a deep blue seat. It explores a slightly warmer palette and a dedicated spot to sit down.",
    features: ["Woven headboard", "Reading chair", "Warm lighting"],
    guests: 3,
    demoNightlyKobo: 6_400_000,
  },
  {
    id: "suite",
    name: "The Blu Suite",
    image: "/images/suite.webp",
    alt: "Illustrative Blu Suite with an ultramarine sofa and a bright adjoining bedroom",
    description: "A generous seating area with a bright, easy-going feel.",
    detail: "The Blu Suite concept puts lounge seating alongside the bedroom. A generous blue sofa and natural oak define a casual place to spend time together.",
    features: ["Lounge seating", "Natural oak finishes", "Layered blue accents"],
    guests: 4,
    demoNightlyKobo: 8_900_000,
  },
] as const;

export type Room = typeof rooms[number];
export type PhotoCategory = "Pool" | "Rooms" | "Dining" | "Events";
export type GalleryPhoto = { src: string; alt: string; title: string; category: PhotoCategory };

export const poolPhoto = { src: "/images/pool.webp", alt: "Illustrative courtyard with a blue swimming pool, palms and a warm cream building", title: "A morning by the pool", category: "Pool" } as const;
export const diningPhoto = { src: "/images/dining.webp", alt: "Illustrative restaurant with timber tables, woven seating and a blue banquette", title: "A place at the table", category: "Dining" } as const;
export const venuePhoto = { src: "/images/events.webp", alt: "Illustrative small event room with a long table, blue accents and daylight", title: "A table for the occasion", category: "Events" } as const;

export const gallery: GalleryPhoto[] = [
  poolPhoto,
  diningPhoto,
  ...rooms.map((room) => ({ src: room.image, alt: room.alt, title: `${room.name} concept`, category: "Rooms" as const })),
  venuePhoto,
];

export function findRoom(id: unknown) {
  return rooms.find((room) => room.id === id);
}

export const roomPath = (room: Room) => `/rooms/${room.id}`;
export const bookingPath = (room: Room) => `/book?room=${room.id}`;
