import { MemoryPhoto } from "./types";

export const MASTER_AGENDA_PASSWORD = "SWEETAGENDA";

export const MEMORY_PHOTOS: MemoryPhoto[] = [
  {
    id: "l1",
    url: "https://images.unsplash.com/photo-1508615070457-7baeba4003ab?q=80&w=1200", // Soft white lily macro
    caption: `“If lilies symbolize purity and beauty, then they remind me of you.”`,
    date: "My Favorite Flower, Like You"
  },
  {
    id: "m1",
    url: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=1200", // Soft couple holding hands
    caption: "The silent warmth of holding your hand during our long city walks.",
    date: "Sempurna Bersamamu"
  },
  {
    id: "m2",
    url: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=1200", // Sunset cinematic couple moment
    caption: "Chasing the orange skies with you, realizing I found someone to walk with forever.",
    date: "Golden Hour Memories"
  },
  {
    id: "m3",
    url: "https://images.unsplash.com/photo-1544005313-94ddf0286df2??q=80&w=1200", // Dreamy focus profile
    caption: "Watching you bloom into the strongest, most beautiful person I know.",
    date: "Your Everyday Grace"
  },
  {
    id: "m4",
    url: "https://images.unsplash.com/photo-1464746133101-a2c3f88e0dd9?q=80&w=1200", // Intimate warm silhouette / adventure
    caption: "No matter where we go, every place feels like home when you are there.",
    date: "Our Quiet Adventures"
  },
  {
    id: "m5",
    url: "https://images.unsplash.com/photo-1504113888839-1c8003f33df4?q=80&w=1200", // Sparkling warm light candles/cake
    caption: "Celebrating your day of birth, endlessly grateful for your beautiful soul.",
    date: "May 28th Specials"
  }
];

export const DAILY_AGENDA = [
  {
    id: "a1",
    time: "07.00 - 08.00",
    unlockTime: "07:00",
    code: "LILY07",
    title: "Morning Coffee Date",
    place: "Cafe random yang lucu",
    image: "https://images.unsplash.com/photo-1748696984271-c6e65b3b9c11?q=80&w=1200&auto=format&fit=crop",
    tagline: "A gentle beginning wrapped in warm light.",
    note: "Mulai hari dengan sarapan santai, ngobrol ringan, dan foto candid dulu."
  },
  {
    id: "a2",
    time: "08.30 - 10.00",
    unlockTime: "08:30",
    code: "SUN08",
    title: "Mini City Walk",
    place: "Taman kota atau area favorit",
    image: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=1200&auto=format&fit=crop",
    tagline: "A soft stroll for two, with nowhere to rush.",
    note: "Jalan santai sambil cari spot manis dan nikmatin udara pagi."
  },
  {
    id: "a3",
    time: "10.30 - 12.00",
    unlockTime: "10:30",
    code: "BLOOM10",
    title: "Creative Time",
    place: "Studio kecil / tempat nyaman",
    image: "https://images.unsplash.com/photo-1508615070457-7baeba4003ab?q=80&w=1200&auto=format&fit=crop",
    tagline: "Little ideas, pretty details, and quiet happiness.",
    note: "Isi dengan aktivitas random seperti journaling, gambar, atau bikin playlist."
  },
  {
    id: "a4",
    time: "12.30 - 14.00",
    unlockTime: "12:30",
    code: "NOON12",
    title: "Lunch Break",
    place: "Restoran pilihan nanti",
    image: "https://images.unsplash.com/photo-1504113888839-1c8003f33df4?q=80&w=1200&auto=format&fit=crop",
    tagline: "A midday pause that feels unhurried and close.",
    note: "Makan siang yang tenang tanpa buru-buru, fokus menikmati momen."
  },
  {
    id: "a5",
    time: "15.00 - 17.00",
    unlockTime: "15:00",
    code: "GLOW15",
    title: "Golden Hour Escape",
    place: "Outdoor favorit",
    image: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=1200&auto=format&fit=crop",
    tagline: "Golden light, slow breath, and beautiful company.",
    note: "Cari suasana sore yang cantik buat ngobrol, foto, dan istirahat sejenak."
  },
  {
    id: "a6",
    time: "19.00 - 21.00",
    unlockTime: "19:00",
    code: "NIGHT19",
    title: "Night Closing Moment",
    place: "Dinner atau spot city light",
    image: "https://images.unsplash.com/photo-1464746133101-a2c3f88e0dd9?q=80&w=1200&auto=format&fit=crop",
    tagline: "An elegant ending for a day worth remembering.",
    note: "Tutup hari dengan makan malam hangat dan obrolan yang lebih personal."
  }
];
