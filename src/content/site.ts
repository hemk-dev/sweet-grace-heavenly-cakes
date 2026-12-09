// Every fact here comes from the bakery's Facebook page (posts, About, reviews) or the
// CBS Boston story (Oct 2022). See docs/BRIEF.md and CREDITS.md. Edit content here only.

export type Photo = { src: string; w: number; h: number; alt: string };

const img = (name: string, w: number, h: number, alt: string): Photo => ({
  src: `/images/sg/${name}.webp`,
  w,
  h,
  alt,
});

export const site = {
  name: "Sweet Grace Heavenly Cakes",
  legalName: "Sweet Grace Heavenly Cakes LLC",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://sweet-grace-heavenly-cakes-mauve.vercel.app",
  description:
    "Dominican and Puerto Rican cakes, flan, tres leches, cupcakes and dessert tables, made to order at 100 Essex St in Lawrence, MA. Order on WhatsApp or call (978) 258-9418.",
  owner: "Danaris Mazara",
  phone: { display: "(978) 258-9418", tel: "+19782589418" },
  phone2: { display: "(914) 513-6684", tel: "+19145136684" },
  whatsapp: "https://wa.me/19782589418?text=" + encodeURIComponent("Hola Sweet Grace! I'd like to order a cake."),
  email: "sweetgracehc@gmail.com",
  address: {
    street: "100 Essex St",
    locality: "Lawrence",
    region: "MA",
    postalCode: "01840",
    country: "US",
  },
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=100+Essex+St+Lawrence+MA+01840",
  mapsEmbed: "https://www.google.com/maps?q=100+Essex+St,+Lawrence,+MA+01840&output=embed",
  orderHours: "10:00 AM to 7:00 PM",
  facebook: "https://www.facebook.com/sweetgraceheavenlycakes/",
  instagram: "https://www.instagram.com/sweetgraceheavenlycakes",
  tiktok: "https://www.tiktok.com/@sweetgracecakes",
  rating: { percent: 94, count: 268 },
};

export const photos = {
  pearlBow: img("cake-pearl-bow", 959, 1200, "Ivory cake wrapped like a gift with a satin bow, pearls and the name Marielle in gold script"),
  andrea: img("cake-andrea", 960, 1200, "Tall white cake with gold leaf, sugar flowers and the name Andrea"),
  andreaTiers: img("cake-andrea-tiers", 960, 1200, "Tiered quinceañera cake with gold crown, roses and the name Andrea"),
  blackGold: img("cake-18-black-gold", 675, 1200, "Two-tier black drip cake with gold spheres and a Happy 18th topper"),
  redRoses: img("cake-red-roses", 675, 1200, "Black and white birthday cake crowned with red roses"),
  manuel: img("cake-manuel", 900, 1200, "White and navy cake with gold beads and a Happy Birthday Manuel topper"),
  cupcakes: img("cupcakes-roses", 1200, 1200, "Tray of cupcakes piped with pink rosettes"),
  cakesicles: img("cakesicles-pink", 1200, 1200, "Pink and white cakesicles with satin bows and pearls"),
  treats15: img("treats-15-bows", 1200, 1200, "Pink quinceañera cake pops with gold 15 and satin bows"),
  cakepop15: img("cakepop-15", 1200, 1200, "Pink cake pop with a gold 15 and an ivory bow"),
  cookieButterfly: img("cookie-butterfly", 1200, 1200, "Decorated cookie with a pink butterfly inside a gold frame"),
  construction: img("cake-construction", 900, 1200, "Construction-themed birthday cake with crushed cookie dirt and toy diggers"),
  pinkRoses: img("cake-pink-roses", 652, 637, "Pink and lilac cake topped with pink roses"),
  rosesFace: img("cake-roses-face", 637, 780, "White cake with a gold line-art face and red roses"),
  godMarble: img("cake-god-marble", 551, 864, "Three-tier white and gold marble cake with a baby's breath layer"),
  tuxedo: img("cake-tuxedo", 566, 971, "Black tuxedo cake with a gold bow tie"),
  mint: img("cake-mint-flowers", 600, 860, "Mint cake with teal flowers and balloons"),
  butterflies: img("cake-butterflies", 525, 951, "Yellow and white cake with butterflies and sprinkles"),
  unicorn: img("cake-unicorn", 552, 681, "Pink unicorn cake with a rainbow and a number 4"),
  icecream: img("cake-icecream", 551, 864, "Lilac and blue drip cake with a sugar cone on top"),
  firefighter: img("cake-firefighter", 610, 809, "Red firefighter cake with a number 4"),
  dominoes: img("cake-dominoes", 566, 907, "Black and white dominoes birthday cake"),
  gamer: img("cake-gamer", 573, 863, "Green and black gamer cake with a controller topper"),
  snowWhite: img("cake-snow-white", 559, 700, "Fairy-tale cake with a red apple topper"),
  stitch: img("cake-stitch", 573, 840, "Blue cartoon-themed birthday cake with butterflies"),
  superhero: img("cake-superman", 619, 694, "Bright superhero birthday cake with red, yellow and blue rosettes"),
  heroes: img("cake-heroes", 642, 860, "Two-tier superhero cake for Owen's fourth birthday"),
  racing: img("cake-ferrari", 617, 912, "Two-tier red and cream racing cake for Isaiah's fifth birthday"),
  monsterTruck: img("cake-monster-jam", 648, 755, "Green monster-truck cake with orange flames"),
  paris: img("cake-paris", 551, 864, "Red Paris-themed cake with an Eiffel Tower topper for Ariana"),
  pokemon: img("cake-pokemon", 810, 1014, "Yellow and white character cake for Mason's seventh birthday"),
  storefront: img("storefront", 1200, 1200, "Sweet Grace Heavenly Cakes sign above the shop on Essex Street"),
  ribbon: img("ribbon-cutting", 1200, 800, "Grand opening speech inside the new bakery on Essex Street"),
  certificate: img("mayor-certificate", 800, 1200, "Danaris Mazara receiving a certificate at the grand opening"),
  crowd: img("ribbon-crowd", 1200, 800, "Ribbon cutting outside the bakery with family and city officials"),
};

/** The ring of cakes in the 3D showcase, in order. */
export const showcase: { photo: Photo; title: string; note: string }[] = [
  { photo: photos.pearlBow, title: "The gift-wrapped cake", note: "Satin bow, pearls, a name in gold" },
  { photo: photos.andreaTiers, title: "Quinceañera tiers", note: "Gold crown, roses, sugar flowers" },
  { photo: photos.blackGold, title: "Black & gold drip", note: "For an 18th birthday" },
  { photo: photos.rosesFace, title: "Line-art & roses", note: "Gold face, red roses" },
  { photo: photos.godMarble, title: "Marble in three tiers", note: "Gold veins and baby's breath" },
  { photo: photos.manuel, title: "Navy & gold", note: "Happy Birthday, Manuel" },
  { photo: photos.pinkRoses, title: "Rose garden", note: "Pink and lilac buttercream" },
  { photo: photos.tuxedo, title: "The tuxedo", note: "Black fondant, gold bow tie" },
  { photo: photos.construction, title: "Under construction", note: "Cookie dirt and diggers" },
  { photo: photos.andrea, title: "Gold leaf & flowers", note: "Tall, white, all detail" },
];

/** Prices from the bakery's own Thanksgiving 2025 menu post. */
export const menu = [
  {
    group: "Dominican cakes",
    es: "Bizcochos",
    items: [
      { name: "Bizcocho dominicano", detail: "½ lb / 1 lb", price: "$60 / $85" },
      { name: "Beso de ángel", detail: "½ lb / 1 lb", price: "$85 / $130" },
      { name: "Carrot cake", detail: "½ lb / 1 lb", price: "$60 / $85" },
    ],
  },
  {
    group: "Flan & classics",
    es: "Postres",
    items: [
      { name: "Flan", detail: "Traditional, pumpkin spice or coconut · medium / large", price: "$25 / $50" },
      { name: "Tres leches", detail: "Small / medium / large", price: "$25 / $60 / $100" },
      { name: "Flancocho", detail: "Vanilla, chocolate or red velvet", price: "$60" },
      { name: "Cheesecake", detail: "Cherry, dulce de leche or red berries", price: "$55" },
      { name: "Volteado de piña", detail: "Pineapple upside-down cake", price: "$50" },
    ],
  },
  {
    group: "Sweet shots by the dozen",
    es: "Para compartir",
    items: [
      { name: "Sweet mousse ×12", detail: "Passion fruit, strawberry or dulce de leche", price: "$50" },
      { name: "Tres leches cups ×12", detail: "", price: "$50" },
      { name: "Cupcakes ×12", detail: "Up to two fillings", price: "$50" },
      { name: "Mini tarts ×12", detail: "", price: "$40" },
    ],
  },
];

export const occasions = [
  {
    title: "Birthdays, any theme",
    es: "Cumpleaños",
    body: "Bring the idea: a name, a colour, a favourite character, a number. Every cake on this page was made for one person's day.",
    photos: [photos.heroes, photos.unicorn, photos.racing],
  },
  {
    title: "Quinceañeras",
    es: "Quince años",
    body: "Tiered cakes with crowns and sugar flowers, plus matching cake pops, cakesicles and cookies for the table.",
    photos: [photos.andreaTiers, photos.treats15, photos.cakesicles],
  },
  {
    title: "Dessert tables",
    es: "Mesas de dulces",
    body: "Cupcakes, flan, tres leches, quesitos and sweet shots by the dozen, so a whole room can help themselves.",
    photos: [photos.cupcakes, photos.cookieButterfly, photos.cakepop15],
  },
];

export const gallery: Photo[] = [
  photos.redRoses,
  photos.mint,
  photos.butterflies,
  photos.icecream,
  photos.paris,
  photos.firefighter,
  photos.dominoes,
  photos.gamer,
  photos.monsterTruck,
  photos.snowWhite,
  photos.superhero,
  photos.pokemon,
];

/** Real Facebook recommendations, quoted as written (Spanish kept, translation beside). */
export const reviews = [
  { name: "Karina F.", quote: "My cake was absolutely gorgeous and tasted wonderful." },
  { name: "Diana N.", quote: "Highly recommended! Great customer service. Definitely the best tres leches." },
  {
    name: "Violeta H.",
    quote: "Los mejores bizcochos de Lawrence, la mejor atención al cliente.",
    translation: "The best cakes in Lawrence, the best customer service.",
  },
  {
    name: "Alaina F.",
    quote: "Los mejores bizcochos de toda el área y las mejores atenciones.",
    translation: "The best cakes in the whole area, and the kindest service.",
  },
  { name: "Juliana A.", quote: "Good quality and good flavor." },
  {
    name: "Jay N.",
    quote: "Los mejores de Lawrence, siempre complacen mis expectativas.",
    translation: "The best in Lawrence, they always meet my expectations.",
  },
];

export const steps = [
  {
    title: "Message or call",
    body: "WhatsApp or call (978) 258-9418 or (914) 513-6684, 10 AM to 7 PM. Orders aren't taken by Instagram DM.",
  },
  {
    title: "Tell us the day",
    body: "The date, how many people, the flavour and the look you want. A photo of an idea helps.",
  },
  {
    title: "Pick it up on Essex St",
    body: "Collect your order in store at 100 Essex St, Lawrence. You'll also find Sweet Grace on DoorDash.",
  },
];

export const faqs = [
  {
    q: "How do I place an order?",
    a: "Send a WhatsApp message or call (978) 258-9418 or (914) 513-6684 between 10 AM and 7 PM. The bakery doesn't take orders through Instagram messages because of how many arrive there.",
  },
  {
    q: "How much does a custom cake cost?",
    a: "Made-to-order cakes start from $20. A half-pound Dominican bizcocho was $60 and a one-pound bizcocho $85 on the latest holiday menu. Size, flavour and decoration change the price, so ask for a quote with your date.",
  },
  {
    q: "What do you make besides cakes?",
    a: "Flan, flancocho, tres leches, cheesecake, volteado de piña, cupcakes, quesitos, bread pudding, cake pops, cakesicles, mousse cups and full dessert tables.",
  },
  {
    q: "Do you deliver?",
    a: "Orders are picked up in store at 100 Essex St, Lawrence. Sweet Grace is also on DoorDash for what's available that day.",
  },
  {
    q: "¿Hablan español?",
    a: "Sí. Escríbenos por WhatsApp o llámanos en español o en inglés.",
  },
];
