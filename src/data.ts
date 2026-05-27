import { MemoryPhoto } from "./types";
import adinda1 from "./assets/adinda/adinda1.jpeg";
import adinda4 from "./assets/adinda/adinda4.jpeg";
import adinda8 from "./assets/adinda/adinda8.jpeg";
import adinda12 from "./assets/adinda/adinda12.jpeg";
import adinda15 from "./assets/adinda/adinda15.jpeg";
import adinda16 from "./assets/adinda/adinda16.jpeg";

export const MASTER_AGENDA_PASSWORD = "SWEETAGENDA";

export const MEMORY_PHOTOS: MemoryPhoto[] = [
  {
    id: "l1",
    url: adinda1,
    caption: "The kind of calm beauty that makes even lilies look like they were trying to resemble you.",
    date: "Lily Night"
  },
  {
    id: "m1",
    url: adinda4,
    caption: "If softness had a face, I think it would smile exactly like this.",
    date: "Softest Smile"
  },
  {
    id: "m2",
    url: adinda8,
    caption: "Even the warmest room still borrowed its glow from you.",
    date: "Borrowed Glow"
  },
  {
    id: "m3",
    url: adinda12,
    caption: "You have this quiet way of making every place look more graceful just by passing through it.",
    date: "Grace In Motion"
  },
  {
    id: "m4",
    url: adinda15,
    caption: "Sunset felt prettier that day, mostly because it had you in it.",
    date: "Golden Hour"
  },
  {
    id: "m5",
    url: adinda16,
    caption: "You sitting there looked like peace had decided to take a beautiful shape.",
    date: "Where Peace Belongs"
  }
];

export const DAILY_AGENDA = [
  {
    id: "a1",
    time: "14.00 - 16.30",
    unlockTime: "14:00",
    code: "DJIWANA14",
    title: "Djiwana Cafe Date",
    place: "Djiwana Cafe",
    image: adinda1,
    tagline: "A warm afternoon start in a place worth lingering in.",
    note: "Kita mulai perayaan dengan menikmati waktu slow kita di Djiwana Cafe."
  },
  {
    id: "a2",
    time: "17.00 - 18.00",
    unlockTime: "17:00",
    code: "SHARE17",
    title: "Share Food With 25 Peoples",
    place: "Untuk 25 orang, syukur untuk tahun ini",
    image: adinda16,
    tagline: "A small act of kindness to celebrate your special day.",
    note: "Nanti kita berbagi ke 25 orang sebagai bentuk syukur ulang tahunmu."
  },
  {
    id: "a3",
    time: "18.30 - 19.00",
    unlockTime: "18:30",
    code: "PHOTO18",
    title: "Photo Session",
    place: "Noted Gejayan",
    image: adinda4,
    tagline: "A short little pause to capture the evening beautifully.",
    note: "Kita abadikan dengan foto di Noted Gejayan."
  },
  {
    id: "a4",
    time: "19.00 - 21.00",
    unlockTime: "19:00",
    code: "PAKU19",
    title: "Strolling Around Pakuwon",
    place: "Pakuwon",
    image: adinda8,
    tagline: "Walking slowly while finding our favorite drink and food.",
    note: "Strolling around Pakuwon buat beli minuman dan makanan favorit kita sambil menikmati malam."
  }
];
