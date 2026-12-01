import type { EditorialPerson, EditorialPhoto } from "@/components/EventEditorial";

/** Glitz Africa Fashion Week 2026 recap, from the GAFW 2026 brief. */

const img = (name: string) => `/images/gafw-2026/${name}.jpg`;

export const gafw2026 = {
  name: "Glitz Africa Fashion Week 2026",
  theme: "Sustainable by Design: Shaping Africa's Fashion Future",
  dates: "10–13 November 2026",
  city: "Accra, Ghana",
  hero: img("finale-christie-brown"),
  closing: img("finale-hertunba"),
};

export const gafwAbout = [
  "Glitz Africa Fashion Week (GAFW) returned in 2026 with a celebration of African fashion, creativity, craftsmanship and innovation, bringing together designers, fashion enthusiasts, industry professionals, creatives and fashion businesses for a multi-day experience in Accra, Ghana.",
  "Centred on the theme “Sustainable by Design: Shaping Africa's Fashion Future,” this year's edition explored the evolving relationship between fashion, culture, commerce and sustainability, highlighting the role of African designers in shaping the industry's future.",
];

/** Auto-scrolling strip directly after the About section. */
export const gafwSlider: EditorialPhoto[] = [
  { src: img("christie-brown-portrait"), alt: "Christie Brown look on the runway", caption: "Christie Brown" },
  { src: img("ejiro-amos-tafiri-lilac"), alt: "Lilac ruffled gown by Ejiro Amos Tafiri", caption: "Ejiro Amos Tafiri" },
  { src: img("kumissa-gown"), alt: "Cobalt column gown by Kumissa", caption: "Kumissa" },
  { src: img("botu-yellow"), alt: "Yellow ruffle dress by Botu", caption: "Botu" },
  { src: img("apricot-red-headpiece"), alt: "Apricot look with red headpiece", caption: "Apricot" },
  { src: img("dos-feather"), alt: "Black feathered dress by DOS", caption: "DOS" },
  { src: img("metakay-mustard"), alt: "Metakay look in navy and mustard", caption: "Metakay" },
  { src: img("lush-hair-portrait"), alt: "Sculpted hair piece, Lush Hair Moment", caption: "Lush Hair Moment" },
  { src: img("christie-brown-bronze"), alt: "Bronze draped look by Christie Brown", caption: "Christie Brown" },
  { src: img("hertunba-headwrap"), alt: "Hertunba look with headwrap", caption: "Hertunba" },
  { src: img("botu-violet-full"), alt: "Violet volume gown by Botu", caption: "Botu" },
  { src: img("gown-red-tulle"), alt: "Red tulle gown by Iremitide", caption: "Iremitide" },
  { src: img("ejiro-amos-tafiri-floral"), alt: "Olive gown with floral appliqué by Ejiro Amos Tafiri", caption: "Ejiro Amos Tafiri" },
  { src: img("metakay-ruffle"), alt: "Metakay red ruffle look", caption: "Metakay" },
  { src: img("models-closeup"), alt: "Models in the Hertunba finale", caption: "Hertunba" },
  { src: img("christie-brown-tulle"), alt: "Christie Brown tulle look", caption: "Christie Brown" },
  { src: img("botu-pink"), alt: "Fuchsia gown by Botu", caption: "Botu" },
  { src: img("stripe-menswear"), alt: "Striped look on the Fashion in Bloom runway", caption: "Fashion in Bloom" },
  { src: img("hertunba-stripe"), alt: "Hertunba striped bustier look", caption: "Hertunba" },
  { src: img("gown-violet"), alt: "Violet gown on the Fashion in Bloom runway", caption: "Fashion in Bloom" },
  { src: img("pleated-lilac-full"), alt: "Pleated lilac dress, Fashion in Bloom Day Two", caption: "Fashion in Bloom" },
];

export const beautyForum = {
  paragraphs: [
    "The Glitz Africa Fashion Week experience opened with the Beauty Forum, an engaging platform dedicated to the intersection of beauty, fashion, lifestyle and personal expression.",
    "The forum brought together conversations and experiences centred on beauty, industry trends, innovation and the evolving influence of the beauty industry within the wider fashion ecosystem.",
    "It provided an opportunity for beauty professionals, enthusiasts and industry stakeholders to engage, exchange ideas and explore the relationship between beauty, identity and contemporary culture.",
  ],
  theme: "Sustainable Beauty by Design",
  /** 3:2 landscape frames, shown two to a row. */
  landscape: [
    { src: img("beauty-backdrop"), alt: "The Beauty Forum backdrop: Sustainable Beauty by Design", caption: "Sustainable Beauty by Design", wide: true },
    { src: img("beauty-host"), alt: "The host opening the Beauty Forum", caption: "Opening", wide: true },
    { src: img("beauty-fireside"), alt: "Guests watching a fireside conversation at the Beauty Forum", caption: "In conversation", wide: true },
    { src: img("beauty-panel-trio"), alt: "Three panellists on stage at the Beauty Forum", caption: "Panel", wide: true },
    { src: img("beauty-panel"), alt: "Panel discussion on the Beauty Forum stage", caption: "Panel", wide: true },
    { src: img("beauty-panel-group"), alt: "Panellists together on the Beauty Forum stage", caption: "The panel", wide: true },
    { src: img("beauty-scentopia"), alt: "Scentopia fragrance display at W. Emporium", caption: "Scentopia at W. Emporium", wide: true },
    { src: img("beauty-guests-group"), alt: "Speakers and guests of the Beauty Forum", caption: "Speakers and guests", wide: true },
  ] as EditorialPhoto[],
  /** 2:3 portrait frames. */
  portrait: [
    { src: img("beauty-speaker-pink"), alt: "Speaker at the Beauty Forum", caption: "On stage" },
    { src: img("beauty-arrival-white-suit"), alt: "Guest arriving at the Beauty Forum", caption: "Guests" },
    { src: img("beauty-speaker-orange"), alt: "Speaker at the Beauty Forum", caption: "On stage" },
    { src: img("beauty-arrival-stripe"), alt: "Guest arriving at the Beauty Forum", caption: "Guests" },
    { src: img("beauty-moderator-purple"), alt: "Moderator at the Beauty Forum", caption: "On stage" },
    { src: img("beauty-arrival-burgundy"), alt: "Guest arriving at the Beauty Forum", caption: "Guests" },
    { src: img("beauty-panellist-white"), alt: "Panellist at the Beauty Forum", caption: "On stage" },
    { src: img("beauty-arrival-red"), alt: "Guest arriving at the Beauty Forum", caption: "Guests" },
    { src: img("beauty-panellist"), alt: "Panellist at the Beauty Forum", caption: "On stage" },
    { src: img("beauty-arrival-purple"), alt: "Guest arriving at the Beauty Forum", caption: "Guests" },
    { src: img("beauty-arrival-pink"), alt: "Guest arriving at the Beauty Forum", caption: "Guests" },
    { src: img("beauty-arrival-blue"), alt: "Guest arriving at the Beauty Forum", caption: "Guests" },
  ] as EditorialPhoto[],
};

export const designersOnTheRise = {
  paragraphs: [
    "A defining part of Glitz Africa Fashion Week is its commitment to discovering and supporting emerging creative talent.",
    "The Designers on the Rise showcase provided a platform for a new generation of designers to introduce their creative identities, showcase their collections and connect with a wider fashion audience.",
    "Featuring a diverse selection of emerging designers, the showcase highlighted fresh perspectives, experimental design approaches and the creativity shaping the next chapter of African fashion.",
  ],
  designers: ["Bio", "Chiiponeal", "Rivermindstyle", "Winara", "C'Arles", "Rami", "EssLokita", "Ekasa", "Alpha Costume", "Joey", "Staay", "Owusu Waa"],
  /** 2:3 portrait frames. */
  portrait: [
    { src: img("rise-host"), alt: "Host opening the Designers on the Rise showcase", caption: "The showcase" },
    { src: img("rise-backdrop-knit"), alt: "Guest at the Designers on the Rise backdrop", caption: "Designers on the Rise" },
    { src: img("rise-stripes"), alt: "Striped look at the Designers on the Rise showcase", caption: "The showcase" },
    { src: img("rise-backdrop-camera"), alt: "Guest at the Designers on the Rise backdrop", caption: "Designers on the Rise" },
    { src: img("rise-denim"), alt: "Denim look presented at the showcase", caption: "The showcase" },
    { src: img("rise-backdrop-skirt"), alt: "Guest in a printed skirt at the Designers on the Rise backdrop", caption: "Designers on the Rise" },
    { src: img("rise-guest-pink"), alt: "Guest in pink at the showcase", caption: "Guests" },
    { src: img("rise-backdrop-pair"), alt: "Two guests at the Designers on the Rise backdrop", caption: "Designers on the Rise" },
    { src: img("rise-guest-laugh"), alt: "Guest laughing at the showcase", caption: "Guests" },
    { src: img("rise-backdrop-stripes"), alt: "Guest in a striped skirt at the Designers on the Rise backdrop", caption: "Designers on the Rise" },
    { src: img("rise-backdrop-duo"), alt: "Two guests at the Designers on the Rise backdrop", caption: "Designers on the Rise" },
    { src: img("rise-backdrop-black"), alt: "Guest in black at the Designers on the Rise backdrop", caption: "Designers on the Rise" },
  ] as EditorialPhoto[],
  /** 3:4 portrait frames. */
  standard: [
    { src: img("rise-print-jacket"), alt: "Printed jacket at the Designers on the Rise showcase", caption: "The showcase" },
    { src: img("rise-burgundy"), alt: "Guest in a burgundy dress", caption: "Guests" },
    { src: img("rise-stripes-pair"), alt: "Two looks side by side at the showcase", caption: "The showcase" },
    { src: img("rise-embrace"), alt: "Guests embracing at the showcase", caption: "Guests" },
  ] as EditorialPhoto[],
};

export const cocktailEvening = {
  paragraphs: [
    "Following the emerging talent showcase, the Designers' Cocktail Evening brought together designers, fashion industry professionals, partners, media personalities and invited guests in an atmosphere of networking and celebration.",
    "The evening provided an opportunity for meaningful connections, conversations and industry engagement ahead of the main runway presentations.",
    "It celebrated the people behind the collections and the wider creative community contributing to the growth of African fashion.",
  ],
  /** 3:2 landscape frames, shown two to a row. */
  landscape: [
    { src: img("cocktail-backdrop-trio"), alt: "Guests at The Boudoir by Lena Luxe x GAFW backdrop", caption: "Guests", wide: true },
    { src: img("cocktail-speeches"), alt: "Speeches at the Designers' Cocktail Evening", caption: "The evening", wide: true },
    { src: img("cocktail-table"), alt: "Guests talking over drinks", caption: "Guests", wide: true },
    { src: img("cocktail-guests-talk"), alt: "Guests in conversation at The Boudoir", caption: "Guests", wide: true },
    { src: img("cocktail-rails"), alt: "Guests browsing the rails at The Boudoir", caption: "The Boudoir by Lena Luxe", wide: true },
    { src: img("cocktail-laughter"), alt: "Guests sharing a laugh", caption: "Guests", wide: true },
    { src: img("cocktail-toast"), alt: "Guests with drinks at the Cocktail Evening", caption: "Guests", wide: true },
    { src: img("cocktail-mingling"), alt: "Guests mingling at the Cocktail Evening", caption: "Guests", wide: true },
  ] as EditorialPhoto[],
  /** 2:3 portrait frames. */
  portrait: [
    { src: img("cocktail-trio"), alt: "Guests at the Cocktail Evening backdrop", caption: "Guests" },
    { src: img("cocktail-host"), alt: "Host addressing guests", caption: "The evening" },
    { src: img("cocktail-speakers"), alt: "Speakers beside a mannequin look", caption: "The evening" },
    { src: img("cocktail-designer-speech"), alt: "Speaker addressing guests beside a mannequin look", caption: "The evening" },
    { src: img("cocktail-embrace"), alt: "Two speakers embracing after the speeches", caption: "The evening" },
    { src: img("cocktail-pair"), alt: "Guests at the GAFW backdrop", caption: "Guests" },
    { src: img("cocktail-feathers"), alt: "Guest in a feathered black dress", caption: "Guests" },
    { src: img("cocktail-group"), alt: "Group of guests at the backdrop", caption: "Guests" },
    { src: img("cocktail-lace"), alt: "Guest in black lace", caption: "Guests" },
    { src: img("cocktail-print"), alt: "Two guests at the Cocktail Evening", caption: "Guests" },
    { src: img("cocktail-white-blouse"), alt: "Guest in a white blouse and cut-out skirt", caption: "Guests" },
    { src: img("cocktail-navy"), alt: "Guest in a beaded navy waistcoat", caption: "Guests" },
  ] as EditorialPhoto[],
};

export type RunwayDesigner = { name: string; collection?: string };

export const bloomDayOne = {
  paragraphs: [
    "The first day of the main runway presentations brought together established and contemporary African fashion labels for an evening of creativity, craftsmanship and style.",
    "Under the Fashion in Bloom showcase, designers presented collections reflecting individual creative identities, cultural influences, innovative silhouettes and distinct approaches to contemporary fashion.",
    "The runway featured a blend of established names and emerging creative voices, offering audiences a diverse perspective on African fashion.",
  ],
  designers: [
    { name: "ATAFO" },
    { name: "Christie Brown" },
    { name: "BOYEDOE", collection: "OATH (NTAM)" },
    { name: "Kumissa" },
    { name: "Apricot" },
    { name: "Bloom by Edzi" },
    { name: "Kokude", collection: "Afro Defence" },
    { name: "Metakay", collection: "The Art of Waiting" },
    { name: "Maara Clothing", collection: "DOTS" },
    { name: "Atto Tetteh", collection: "Form of Origin" },
    { name: "Iremitide", collection: "Celebrate It Fully" },
  ] as RunwayDesigner[],
  closing:
    "The presentations demonstrated the diversity of African fashion, bringing together distinctive design philosophies, craftsmanship and contemporary interpretations of style.",
  photos: [
    { src: img("kumissa-line-up"), alt: "Kumissa models line up on the runway", caption: "Kumissa" },
    { src: img("christie-brown-print"), alt: "Printed Christie Brown look", caption: "Christie Brown" },
    { src: img("christie-brown-black"), alt: "Black Christie Brown look", caption: "Christie Brown" },
    { src: img("apricot-cape"), alt: "Apricot sheer blue look", caption: "Apricot" },
    { src: img("kumissa-fringe"), alt: "Kumissa fringed cobalt dress", caption: "Kumissa" },
    { src: img("finale-apricot"), alt: "Apricot finale walk", caption: "Apricot" },
    { src: img("metakay-line"), alt: "Metakay lilac look", caption: "Metakay" },
    { src: img("gown-emerald"), alt: "Emerald gown on the Fashion in Bloom runway", caption: "Fashion in Bloom" },
    { src: img("christie-brown-pleat"), alt: "Pleated Christie Brown gown", caption: "Christie Brown" },
    { src: img("kumissa-gown"), alt: "Cobalt column gown by Kumissa", caption: "Kumissa" },
    { src: img("christie-brown-tulle"), alt: "Christie Brown tulle look", caption: "Christie Brown" },
    { src: img("metakay-navy"), alt: "Metakay navy and mustard look", caption: "Metakay" },
  ] as EditorialPhoto[],
};

export const privateShowcases = {
  text: "The day also featured private showcases by ATAFO and Christie Brown, offering a more intimate presentation of their creative work.",
  photos: [
    { src: img("private-showcase-menswear"), alt: "Menswear at the private showcase", caption: "Private showcase" },
    { src: img("private-showcase-portrait"), alt: "Guest at the private showcase", caption: "Private showcase" },
    { src: img("private-showcase-couple"), alt: "Guests at the private showcase", caption: "Private showcase" },
    { src: img("private-showcase-gown"), alt: "Look presented at the private showcase", caption: "Private showcase" },
  ] as EditorialPhoto[],
};

export const tradeTent = {
  paragraphs: [
    "Running alongside the main runway presentations, the Trade Tent provided a space for fashion businesses, brands and industry stakeholders to connect with audiences, showcase products and explore commercial opportunities.",
    "It extended the Fashion Week experience beyond the runway, creating opportunities for discovery, visibility and engagement.",
  ],
  photos: [] as EditorialPhoto[],
};

export const businessOfFashion = {
  theme: "Sustainable by Design: Shaping Africa's Fashion Future",
  paragraphs: [
    "The final day opened with the Business of Fashion Seminar, an industry-focused conversation examining the business, economic and creative realities shaping the future of African fashion.",
    "Moving beyond aesthetics and creative expression, the session explored what it takes to build sustainable fashion businesses, strengthen local production, develop the creative economy and position African fashion for greater global visibility.",
  ],
  moderator: { name: "Edwina Kulego", role: "Moderator · Cultural Ambassador" } as EditorialPerson,
  speakers: [
    { name: "Paul Kweku Akrofie", role: "Creative Economy Consultant, British Council and Co-founder, Orange Economy Africa" },
    { name: "Kwaku Bediako Oduro", role: "CEO and Founder, Chocolate Clothing" },
    { name: "David Kusi Boye-Doe", role: "Head and Creative Lead, BOYEDOE" },
    { name: "Elorm Sika Amankwa", role: "Fashion Business Consultant" },
  ] as EditorialPerson[],
  closing:
    "The conversation reinforced the importance of collaboration, investment, responsible production and stronger business structures in building a competitive and sustainable African fashion industry.",
  photos: [
    { src: img("bof-speakers-group"), alt: "Speakers and guests of the Business of Fashion Conversation", caption: "Business of Fashion Conversation", wide: true },
    { src: img("bof-moderator"), alt: "Edwina Kulego at the Business of Fashion Conversation", caption: "Edwina Kulego" },
    { src: img("bof-speaker-lime"), alt: "Panellist speaking at the Business of Fashion Conversation" },
    { src: img("bof-panel-wide"), alt: "The Business of Fashion panel on stage", wide: true },
    { src: img("bof-speaker-green"), alt: "Panellist speaking at the Business of Fashion Conversation" },
    { src: img("bof-panel"), alt: "Panellists in conversation on stage", wide: true },
    { src: img("bof-speaker-mic"), alt: "Panellist speaking" },
    { src: img("bof-speaker-black"), alt: "Panellist speaking" },
    { src: img("bof-audience"), alt: "Guests in the audience" },
  ] as EditorialPhoto[],
};

export const graduateShow = {
  paragraphs: [
    "The programme continued with the Graduate Show, providing a platform for emerging designers and graduating creative talents to present their work.",
    "The showcase highlighted the next generation of fashion creatives, offering them an opportunity to translate their training, experimentation and creative vision into runway presentations.",
    "It also reinforced the importance of nurturing young talent and creating pathways for emerging designers to participate in the fashion industry.",
  ],
  photos: [] as EditorialPhoto[],
};

export const bloomDayTwo = {
  paragraphs: [
    "The second day of the main runway presentations brought Glitz Africa Fashion Week 2026 to a close with another showcase of African fashion, design and craftsmanship.",
    "Featuring an impressive lineup of designers, the presentations celebrated the breadth of creative expression across the African fashion landscape.",
  ],
  designers: [
    "Ejiro Amos Tafiri", "DOS", "Botu", "Ometsey", "Attoh Andoh", "Amatchiwa", "Bakus Oraya",
    "Chocolate by Kwaku Bediako", "Hertunba", "Diwisah", "Eccentric Clothing", "StylebyNerd", "LFJ",
    "Kenneth Tetteh", "Lush Hair Moment",
  ].map((name) => ({ name })) as RunwayDesigner[],
  closing:
    "From bold creative statements to refined craftsmanship and contemporary silhouettes, the designers presented collections that reflected the diversity, innovation and growing influence of African fashion.",
  photos: [
    { src: img("botu-rose-full"), alt: "Sculpted yellow rose dress by Botu", caption: "Botu" },
    { src: img("ejiro-amos-tafiri-pink"), alt: "Pink coat by Ejiro Amos Tafiri", caption: "Ejiro Amos Tafiri" },
    { src: img("ejiro-amos-tafiri-red-full"), alt: "Burgundy organza by Ejiro Amos Tafiri", caption: "Ejiro Amos Tafiri" },
    { src: img("dos-green"), alt: "Green printed look by DOS", caption: "DOS" },
    { src: img("dos-white"), alt: "White pleated dress by DOS", caption: "DOS" },
    { src: img("ometsey-ochre"), alt: "Ochre look by Ometsey", caption: "Ometsey" },
    { src: img("attoh-andoh-burgundy"), alt: "Burgundy tailoring by Attoh Andoh", caption: "Attoh Andoh" },
    { src: img("attoh-andoh-white"), alt: "White blazer by Attoh Andoh", caption: "Attoh Andoh" },
    { src: img("lush-hair-heart"), alt: "Heart-shaped hair sculpture, Lush Hair Moment", caption: "Lush Hair Moment" },
    { src: img("lush-hair-sculpture"), alt: "Fan hair sculpture, Lush Hair Moment", caption: "Lush Hair Moment" },
    { src: img("hertunba-fringe-full"), alt: "Hertunba raffia look", caption: "Hertunba" },
    { src: img("hertunba-blue"), alt: "Hertunba cobalt fringe top", caption: "Hertunba" },
  ] as EditorialPhoto[],
  tradeTent:
    "The Trade Tent also continued throughout the main runway presentations, providing further opportunities for brand discovery and commercial engagement.",
};

export const beyondTheRunway = {
  paragraphs: [
    "Glitz Africa Fashion Week 2026 demonstrated that the future of African fashion extends beyond the clothes presented on the runway.",
    "Through its combination of beauty experiences, emerging designer showcases, networking opportunities, industry conversations and graduate presentations, the event created an inclusive platform for the wider fashion ecosystem.",
    "It brought together established designers, emerging creatives, fashion entrepreneurs, beauty professionals, media representatives and industry stakeholders to exchange ideas, build relationships and celebrate African creativity.",
    "As the African fashion industry continues to evolve, Glitz Africa Fashion Week remains committed to creating opportunities for designers, supporting creative businesses and championing the people shaping the continent's fashion narrative.",
  ],
  statement:
    "Glitz Africa Fashion Week 2026 was more than a showcase of collections. It was a celebration of creativity, an investment in emerging talent and a reflection of the future of African fashion.",
  photos: [
    { src: img("arrivals-backdrop"), alt: "Guests at the GAFW'26 backdrop", caption: "Guests" },
    { src: img("front-row-pair"), alt: "Guests on the front row", caption: "Front row" },
    { src: img("arrivals-denim"), alt: "Guest arriving at GAFW 2026", caption: "Guests" },
    { src: img("front-row-guests"), alt: "Guests at GAFW 2026", caption: "Front row" },
  ] as EditorialPhoto[],
};
