import { editorialImage } from "@/lib/img";

export type EventEdition = {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  dates: string;
  venue: string;
  image: string;
  status: "On sale" | "Applications open" | "Save the date" | "Archived";
  description: string;
  gallery?: { src: string; caption: string }[];
};

export const events: EventEdition[] = [
  {
    slug: "gafw",
    name: "Glitz Africa Fashion Week",
    shortName: "GAFW",
    tagline: "Sustainable by Design: Shaping Africa's Fashion Future.",
    dates: "10–13 November 2026",
    venue: "The Underbridge Annex, Accra, Ghana",
    image: "/images/gafw-2026/finale-christie-brown.jpg",
    status: "Archived",
    description:
      "Four days of beauty, emerging talent, industry conversation and runway in Accra: the Beauty Forum, Designers on the Rise, the Business of Fashion Conversation, the Graduate Show and two nights of Fashion in Bloom.",
  },
  {
    slug: "gwoty",
    name: "Ghana Women of the Year Honours",
    shortName: "GWOTY",
    tagline: "Honouring the women shaping Ghana.",
    dates: "30 April 2027 · Evening gala",
    venue: "Kempinski Hotel Gold Coast City, Accra",
    image: "/images/gwoty/honourees-on-stage.jpg",
    status: "Applications open",
    description:
      "The red tie gala celebrating exceptional Ghanaian women across business, governance, health, education, media, the creative arts and more. Now in its 10th edition, closing the Ghana Female CEO Summit.",
  },
  {
    slug: "female-ceo-summit",
    name: "Ghana Female CEO Summit",
    shortName: "Female CEO Summit",
    tagline: "Where Ghana's women in leadership convene.",
    dates: "28–30 April 2027",
    venue: "Kempinski Hotel Gold Coast City, Accra",
    image: "/images/ceo-summit/speakers-on-stage.jpg",
    status: "Save the date",
    description:
      "Three days for over 1,000 CEOs, policymakers, financiers and investors: the Business Owners Breakfast Forum, the Summit, the Deal Room and executive masterclasses.",
  },
  {
    slug: "sheboss-marrakech-retreat-2027",
    name: "SheBoss Global Marrakech Retreat 2027",
    shortName: "Marrakech Retreat",
    tagline: "A curated escape for women who lead, inspire and shape what's next.",
    dates: "3–7 February 2027",
    venue: "Marrakech, Morocco",
    image: "/images/sheboss/yacht-sunset-portrait.jpg",
    status: "On sale",
    description:
      "Two conference days, four curated luxury dinners, a closing gala in the Agafay Desert, spa and wellness, and cultural visits to Jardin Majorelle and the Musée Yves Saint Laurent. Early bird $3,300 until 15 December 2026.",
  },
  {
    slug: "sheboss-global",
    name: "SheBoss Global",
    shortName: "SheBoss Global",
    tagline: "Women in business, networking and growing together, worldwide.",
    dates: "2027 season · Marrakech, UK, South Africa, USA, Nigeria, Ghana",
    venue: "Global",
    image: "/images/sheboss/group-in-white.jpg",
    status: "On sale",
    description:
      "A Glitz Africa initiative bringing together corporate executives, professionals and entrepreneurs to network, share ideas and explore the unspoken rules of business, with editions across Africa, Europe and North America in 2027.",
  },
  {
    slug: "style-awards",
    name: "Glitz Style Awards",
    shortName: "Style Awards",
    tagline: "Africa's night of the best-dressed.",
    dates: "August 2027",
    venue: "Accra",
    image: editorialImage("event-style-awards", 1600, 1000),
    status: "Save the date",
    description:
      "The definitive celebration of style across fashion, entertainment and culture, with categories voted on by readers and a panel of editors.",
  },
];

export function getEvent(slug: string) {
  return events.find((e) => e.slug === slug);
}
