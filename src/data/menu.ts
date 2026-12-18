export type Category = "coffee" | "tea" | "pastries" | "specials";

export interface MenuItem {
  id: string;
  name: string;
  desc: string;
  price: number;
  img: string;
  category: Category;
  tag?: string;
  rating: number;
  kcal: number;
}

const px = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940`;

export const MENU_ITEMS: MenuItem[] = [
  // ── COFFEE ──────────────────────────────────────────────
  { id: "c1", name: "Velvet Latte", desc: "Double espresso folded into silk-steamed milk with hand-poured rosetta art.", price: 5.5, img: px(19252265), category: "coffee", tag: "Bestseller", rating: 4.9, kcal: 180 },
  { id: "c2", name: "Heart & Soul Cappuccino", desc: "Classic thirds — espresso, steamed milk, cloud foam — finished with a heart.", price: 5.0, img: px(2226091), category: "coffee", rating: 4.8, kcal: 120 },
  { id: "c3", name: "Rustic Espresso", desc: "A bold single-origin shot pulled slow, served dark on a warm ceramic saucer.", price: 4.5, img: px(244407), category: "coffee", rating: 4.7, kcal: 10 },
  { id: "c4", name: "Flat White", desc: "Velvety micro-foam over a double ristretto. Smooth, strong, quietly elegant.", price: 5.25, img: px(33216070), category: "coffee", rating: 4.9, kcal: 110 },
  { id: "c5", name: "Leaf Pour Latte", desc: "Our signature tulip-leaf pour, layered over a honeyed single-origin espresso.", price: 5.75, img: px(20350467), category: "coffee", tag: "Signature", rating: 5.0, kcal: 190 },
  { id: "c6", name: "Trio Tasting Flight", desc: "Three mini pours — latte, cappuccino & cortado — for the curious palate.", price: 12.0, img: px(28989967), category: "coffee", tag: "For Two", rating: 4.9, kcal: 320 },
  { id: "c7", name: "Emerald Cappuccino", desc: "A playful twist: matcha-kissed foam over rich espresso in our green ceramic cup.", price: 5.5, img: px(111159), category: "coffee", rating: 4.6, kcal: 150 },
  { id: "c8", name: "Garden Latte", desc: "Lavender and vanilla bloom in steamed milk over a mellow morning blend.", price: 5.5, img: px(37676681), category: "coffee", rating: 4.7, kcal: 170 },
  { id: "c9", name: "Morning Ritual", desc: "The house cappuccino that started it all — dusted with single-origin cocoa.", price: 4.75, img: px(6747870), category: "coffee", rating: 4.8, kcal: 130 },
  { id: "c10", name: "Aerial Latte", desc: "Top-view perfection: a swan of foam over our darkest roast, served in stoneware.", price: 5.75, img: px(35549066), category: "coffee", tag: "New", rating: 4.8, kcal: 185 },

  // ── TEA ─────────────────────────────────────────────────
  { id: "t1", name: "Rooibos Sunset", desc: "South African rooibos with orange peel, poured from our matte black teapot.", price: 4.5, img: px(12698360), category: "tea", rating: 4.7, kcal: 0 },
  { id: "t2", name: "Jade Garden Green Tea", desc: "First-flush green tea with fresh leaves, steeped gently at 80°C.", price: 4.75, img: px(4390022), category: "tea", tag: "Bestseller", rating: 4.9, kcal: 0 },
  { id: "t3", name: "Herbal Meadow", desc: "Chamomile, lemon verbena and wildflowers in a glass teapot — watch it bloom.", price: 4.5, img: px(8329305), category: "tea", rating: 4.8, kcal: 5 },
  { id: "t4", name: "Cinnamon Spice Pour", desc: "Aromatic black tea poured over cinnamon quills and rock sugar crystals.", price: 5.0, img: px(2458719), category: "tea", rating: 4.8, kcal: 15 },
  { id: "t5", name: "Blossom Bloom", desc: "Jasmine pearls unfurling in hot water — a serene, floral cup.", price: 5.25, img: px(9041624), category: "tea", tag: "Signature", rating: 5.0, kcal: 0 },
  { id: "t6", name: "Spice Trail Chai", desc: "Cardamom, clove, ginger and black pepper simmered with Assam leaves.", price: 5.5, img: px(8329295), category: "tea", rating: 4.9, kcal: 60 },
  { id: "t7", name: "Midnight Teapot", desc: "Smoky lapsang souchong with a whisper of pine — for slow evenings.", price: 5.0, img: px(327136), category: "tea", rating: 4.7, kcal: 0 },
  { id: "t8", name: "Serenity Tray Tea", desc: "Our calming house blend served on a wooden tray with honeycomb.", price: 4.75, img: px(19310028), category: "tea", rating: 4.8, kcal: 20 },
  { id: "t9", name: "Golden Ceremony", desc: "A traditional gongfu-style pour with a brass kettle — theatre in a cup.", price: 6.5, img: px(230477), category: "tea", tag: "Ceremony", rating: 5.0, kcal: 0 },
  { id: "t10", name: "Blooming Glass Tea", desc: "Hand-tied flowering tea that opens like a flower in the glass pot.", price: 5.75, img: px(8329936), category: "tea", tag: "New", rating: 4.9, kcal: 0 },

  // ── PASTRIES ────────────────────────────────────────────
  { id: "p1", name: "Golden Croissant", desc: "27 layers of laminated butter dough, baked at dawn until shatter-crisp.", price: 3.75, img: px(20002837), category: "pastries", tag: "Baked 6 AM", rating: 4.9, kcal: 280 },
  { id: "p2", name: "Butter Display Croissant", desc: "Straight from the glass case — flaky, warm, impossibly buttery.", price: 4.25, img: px(12660003), category: "pastries", rating: 4.8, kcal: 290 },
  { id: "p3", name: "Bakery Fresh Croissant", desc: "Our daily batch, golden and honeycomb-soft inside.", price: 4.0, img: px(13736076), category: "pastries", rating: 4.7, kcal: 275 },
  { id: "p4", name: "Wooden Tray Croissants", desc: "A basket of four for the table — best shared with a pot of tea.", price: 9.5, img: px(40600911), category: "pastries", tag: "For the Table", rating: 4.9, kcal: 1100 },

  // ── SPECIALS ────────────────────────────────────────────
  { id: "s1", name: "Orion Cafe Signature", desc: "Smoked caramel, double espresso and a whisper of oak — our house legend.", price: 6.5, img: px(20350467), category: "specials", tag: "House Legend", rating: 5.0, kcal: 220 },
  { id: "s2", name: "Ceremony Tea Set", desc: "Golden kettle pour, three steeps, served with candied ginger.", price: 11.0, img: px(230477), category: "specials", tag: "For Two", rating: 5.0, kcal: 10 },
  { id: "s3", name: "The Full Ritual", desc: "Latte, blooming tea and croissant — the complete Orion Cafe morning.", price: 13.5, img: px(28989967), category: "specials", tag: "Complete", rating: 4.9, kcal: 560 },
  { id: "s4", name: "Spice & Steam", desc: "Chai latte with cinnamon dust and a croissant on the side.", price: 8.25, img: px(8329295), category: "specials", rating: 4.8, kcal: 340 },
];

export const GALLERY_IMAGES = [
  { src: px(19252265), alt: "Velvet latte art", tall: false },
  { src: px(30267628), alt: "Barista pour-over precision", tall: true },
  { src: px(4390022), alt: "Jade green tea from above", tall: false },
  { src: px(39047893), alt: "Warm cafe interior", tall: false },
  { src: px(2226091), alt: "Heart latte art", tall: false },
  { src: px(8329305), alt: "Glass teapot herbal tea", tall: true },
  { src: px(11789691), alt: "Pouring coffee at the counter", tall: false },
  { src: px(20002837), alt: "Golden croissants on rack", tall: false },
  { src: px(9041624), alt: "Blossom tea pour", tall: false },
  { src: px(17104305), alt: "Guests relaxing in the cafe", tall: false },
  { src: px(33216070), alt: "Flat white on wooden table", tall: true },
  { src: px(230477), alt: "Traditional tea ceremony", tall: false },
  { src: px(30267627), alt: "Gooseneck kettle pour", tall: false },
  { src: px(12698360), alt: "Rooibos with black teapot", tall: false },
  { src: px(776538), alt: "Warm restaurant glow", tall: false },
  { src: px(20350467), alt: "Leaf foam latte", tall: true },
];

export const TEAM = [
  { name: "Maya Okafor", role: "Head Barista & Roaster", img: px(9001206), quote: "Every bean has a story. We just listen." },
  { name: "Jonas Lindqvist", role: "Tea Master", img: px(30267628), quote: "Tea is patience you can taste." },
  { name: "Priya Sharma", role: "Pastry Chef", img: px(31713068), quote: "Butter, time, and love — in that order." },
  { name: "Marco Ruiz", role: "Founder & Brew Lead", img: px(2067431), quote: "A cafe is a promise kept daily." },
];
