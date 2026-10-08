export const SITE_URL = process.env.SITE_URL ?? "https://www.arnakfilms.pl";

export const SITE_NAME = "Artur Nakau | Reels, Commercial Films & Events – Gdańsk/Tricity";
export const SITE_NAME_PL = "Artur Nakau | Reels, Filmy Reklamowe i Eventy – Gdańsk/Trójmiasto";

export const CONTACT = {
  email: "nakauartur@gmail.com",
  phone: "+48 500 000 000",
  city: "Gdańsk",
  region: "Pomorskie",
  regionCode: "PL-22",
  country: "PL",
  streetAddress: "Gdańsk, Polska",
  geo: {
    lat: 54.352025,
    lng: 18.646638,
  },
  openingHours: [
    "Mo 09:00-19:00",
    "Tu 09:00-19:00",
    "We 09:00-19:00",
    "Th 09:00-19:00",
    "Fr 09:00-19:00",
    "Sa 10:00-16:00",
  ],
  priceRange: "$$",
  socials: ["https://instagram.com/arnak.mov"],
};

export const SITE_PUBLISHED = "2025-01-01";

export function absoluteUrl(path: string) {
  return `${SITE_URL}${path}`;
}

export function isoDuration(mss: string) {
  const [m = "0", s = "0"] = mss.split(":");
  const mins = parseInt(m, 10) || 0;
  const secs = parseInt(s, 10) || 0;
  return `PT${mins}M${secs}S`;
}
