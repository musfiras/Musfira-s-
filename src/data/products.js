export const CHECKOUT_URL = 'https://www.musfiras.com/check_out';

// ============================================================================
//  PLACES  (heading + yeh batata hai ke product site par kahan aayega)
//
//  Product me placements: ['bags'] likho to product us page ki GRID me aayega.
//  Slider ke liye: 'bags-slide-1', 'bags-slide-2' ... likho.
//  Har page ki apni slides hain, aur har slide ki apni heading.
//
//  heading : section / slider ke upar dikhne wali heading ("" = koi nahi)
//  after   : (sirf slide) grid ke kitne products ke baad ye slide aaye
//  Jis slide me koi product na ho wo dikhti hi nahi.
//  Nayi slide chahiye to bas ek line add karo.
// ============================================================================
export const PLACES = {
  // ----- HOME: top banner ke neeche -----
  'home-top':         { page: 'Home: top banner ke neeche',     heading: 'Discover the Collection' },
  'home-top-slide-1': { page: 'Home-top Slide 1',               heading: 'Trending Now',        after: 2 },
  'home-top-slide-2': { page: 'Home-top Slide 2',               heading: 'New Arrivals',        after: 4 },
  'home-top-slide-3': { page: 'Home-top Slide 3',               heading: 'Customer Favourites', after: 6 },

  // ----- HOME: home-top ke neeche -----
  'home-2':           { page: 'Home: home-top ke neeche',       heading: '' },
  'home-2-slide-1':   { page: 'Home-2 Slide 1',                 heading: 'Best Sellers',        after: 4 },
  'home-2-slide-2':   { page: 'Home-2 Slide 2',                 heading: 'Hot Picks',           after: 8 },

  // ----- HOME: MusfirasChoice ke neeche -----
  'home':             { page: 'Home: MusfirasChoice ke neeche', heading: '' },
  'home-slide-1':     { page: 'Home Slide 1',                   heading: 'Just For You',        after: 6 },
  'home-slide-2':     { page: 'Home Slide 2',                   heading: 'Fresh Finds',         after: 12 },

  // ----- STORE PAGE /store/ -----
  'shop-all':         { page: 'Store page',                     heading: 'Shop All' },
  'shop-all-slide-1': { page: 'Store Slide 1',                  heading: 'Best Sellers',        after: 10 },
  'shop-all-slide-2': { page: 'Store Slide 2',                  heading: 'New Arrivals',        after: 20 },
  'shop-all-slide-3': { page: 'Store Slide 3',                  heading: 'Trending Now',        after: 30 },
  'shop-all-slide-4': { page: 'Store Slide 4',                  heading: 'Customer Favourites', after: 40 },
  'shop-all-slide-5': { page: 'Store Slide 5',                  heading: 'Special Picks',       after: 50 },

  // ----- BAGS & CARRYING -----
  'bags':             { page: 'Bags & Carrying page',           heading: 'Bags & Carrying' },
  'bags-slide-1':     { page: 'Bags Slide 1',                   heading: 'Bags - Best Sellers',  after: 15 },
  'bags-slide-2':     { page: 'Bags Slide 2',                   heading: 'Bags - New Arrivals',  after: 25 },
  'bags-slide-3':     { page: 'Bags Slide 3',                   heading: 'Bags - Special Picks', after: 40 },
  'bags-slide-4':     { page: 'Bags Slide 4',                   heading: 'Bags - Trending Now',  after: 55 },
  'bags-slide-5':     { page: 'Bags Slide 5',                   heading: 'Bags - More To Love',  after: 70 },

  // ----- FASHION & ACCESSORIES -----
  'fashion':          { page: 'Fashion & Accessories page',     heading: 'Fashion & Accessories' },
  'fashion-slide-1':  { page: 'Fashion Slide 1',                heading: 'Fashion - Trending',      after: 10 },
  'fashion-slide-2':  { page: 'Fashion Slide 2',                heading: 'Fashion - New Arrivals',  after: 20 },
  'fashion-slide-3':  { page: 'Fashion Slide 3',                heading: 'Fashion - Special Picks', after: 30 },
  'fashion-slide-4':  { page: 'Fashion Slide 4',                heading: 'Fashion - More To Love',  after: 40 },

  // ----- MUSFIRA'S CHOICE -----
  'choice':           { page: "Musfira's Choice page",          heading: "Musfira's Choice" },
  'choice-slide-1':   { page: 'Choice Slide 1',                 heading: 'Our Top Picks',       after: 8 },
  'choice-slide-2':   { page: 'Choice Slide 2',                 heading: 'More Picks',          after: 16 },
  'choice-slide-3':   { page: 'Choice Slide 3',                 heading: 'Fresh Picks',         after: 24 },
  'choice-slide-4':   { page: 'Choice Slide 4',                 heading: 'Just Added',          after: 32 },
};

// Kisi placement ki heading nikalne ke liye: headingFor('home-top')
export const headingFor = (place) => PLACES[place]?.heading ?? '';

// Kisi placement ka page ka naam: pageFor('bags')
export const pageFor = (place) => PLACES[place]?.page ?? '';

// 'bags-slide-2' -> 'bags'   (slide ka number hata kar asal page ka naam)
const SLIDE_RE = /^(.+)-slide-(\d+)$/;
export const baseOf = (place) => {
  const m = SLIDE_RE.exec(String(place));
  return m ? m[1] : String(place);
};

// PLACEMENT NAAM AUTO THEEK: 'HOME-TOP SLIDE 1', 'Home Top Slide 1', 'home_top_slide_1'
// sab apne aap 'home-top-slide-1' ban jate hain. Isse capital / space ki galti se
// slider grid me nahi girta.
export const normPlace = (pl) =>
  String(pl).trim().toLowerCase().replace(/[\s_]+/g, '-').replace(/-+/g, '-');

// ============================================================================
//  SETTINGS (yahan se poori site ka default behaviour control hota hai)
// ============================================================================
const DEFAULT_IMAGE = '/handbag.jpeg';   // agar product me images na do to ye lagegi
const OLD_PRICE_MULTIPLIER = 2;          // oldPrice na likho to: price x 2 (50 -> cut 100)
const DEFAULT_PLACEMENTS = ['shop-all']; // placements na likho to sirf store page
const DEFAULT_CATEGORY = 'handbags';        // category na likho to ye
const DEFAULT_DELIVERY = { min: 1, max: 3 }; // delivery na likho to 1-3 working days

// MULTI COLOR: stock me jis color ke naam me "multi" ho (Multi, Multi Color, Multicolour ...)
// us product ke color box ke sath chhota note khud aata hai. Sirf multi wale par, baqi par nahi.
// Product card par bhi "1 COLOR" ki jagah "MULTI COLOR" likha aata hai (colorLabel).
// Kisi product ka alag note chahiye to us product me  multiNote: '...'  likho.
// Note band karna ho to us product me  multi: false  likho.
const MULTI_RE = /multi/i;
const DEFAULT_MULTI_NOTE = 'Color, Design, and Size may vary based on availability';

// Filter ke delivery buckets (max din ke hisaab se). Yahin se badal sakte ho.
export const DELIVERY_BUCKETS = [
  { key: '1-3', label: '1–3 working days', max: 3 },
  { key: '3-5', label: '3–5 working days', max: 5 },
  { key: '5-7', label: '5–7 working days', max: 7 },
  { key: '7+',  label: '7+ working days',  max: Infinity },
];

// Default description (product me overview / highlights / why na likho to ye aayega)
const DEFAULT_OVERVIEW =
  'A perfect blend of modern minimalism and classic luxury. This sophisticated crossbody bag features a unique dual-texture finish with a beautifully textured flap and a sleek, smooth body. Accentuated by a premium gold-toned metallic emblem, it’s designed to transition effortlessly from casual brunch dates to elite evening gatherings.';

const DEFAULT_HIGHLIGHTS = [
  'Dual-Texture Artistry: A premium combination of a finely textured chevron-pattern flap and a smooth, minimalist base structure.',
  'Dual-Strap Versatility: Comes with a matching shoulder strap and an adjustable, detachable long sling strap for multi-way styling.',
  'Elite Accents: Crowned with a high-shine gold metallic front motif and heavy-duty golden hardware clips.',
  'Smart Organization: Dual-step structured compartment that holds your absolute essentials (phone, cards, lipstick) without losing its clean shape.',
];

const DEFAULT_WHY =
  "Most bags look good but feel ordinary. This piece is crafted specifically for the modern woman who refuses to settle for boring accessories. It doesn't just hold your essentials—it instantly upgrades your entire outfit, giving you that effortless high-end fashion aesthetic without trying too hard.";

// ============================================================================
//  HELPERS (inhe chhedna nahi)
// ============================================================================
const slugify = (s) =>
  String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

// Description HTML auto banta hai: colors stock ke naam se khud aate hain
const buildDesc = (p, colors) => {
  const highlights = (p.highlights ?? DEFAULT_HIGHLIGHTS).join('\n\n');
  return `<div class="m-el-title">✨ ${p.name}✨</div>
<b class="m-el-sub">Product Overview:</b>
${p.overview ?? DEFAULT_OVERVIEW}
• <b class="m-el-sub">Product Highlights:</b> 
${highlights}
• <b class="m-el-sub">💎 Why It’s a Must-Have:</b>
${p.why ?? DEFAULT_WHY}
• <b class="m-el-sub">🎨 Available Colors:</b>
${colors.join('\n\n')}`;
};

// OFFER LOGIC: offer tabhi maana jayega jab wo normal rate se sach mein sasta ho.
export const offerDetails = (p) => {
  const o2 = Number(p.offer2);
  const o3 = Number(p.offer3);
  const d = {
    o2: o2 > 0 && o2 < p.price * 2 ? o2 : 0,
    o3: o3 > 0 && o3 < p.price * 3 ? o3 : 0,
  };
  return d.o2 || d.o3 ? d : null;
};

// ---- delivery helpers ----
const toDays = (v) => { const n = Math.round(Number(v)); return n >= 1 && n <= 60 ? n : 0; };

// delivery: { min: 2, max: 4 }  ya  delivery: 3  (= 3 working days)
const readDelivery = (d) => {
  let min = 0, max = 0;
  if (d && typeof d === 'object') { min = toDays(d.min); max = toDays(d.max); }
  else { max = toDays(d); min = max; }
  if (!min && !max) return { ...DEFAULT_DELIVERY };
  if (!max) max = min;
  if (!min) min = max;
  if (min > max) [min, max] = [max, min];
  return { min, max };
};

export const deliveryText = (min, max) =>
  min === max ? `${max} working day${max === 1 ? '' : 's'}` : `${min}–${max} working days`;

const bucketOf = (max) =>
  (DELIVERY_BUCKETS.find((b) => max <= b.max) || DELIVERY_BUCKETS[DELIVERY_BUCKETS.length - 1]).key;

// Placement sahi hai ya nahi: PLACES me ho, ya slide ho jiska asal page PLACES me ho
const isKnownPlace = (pl) => pl in PLACES || (SLIDE_RE.test(pl) && baseOf(pl) in PLACES);

// Product list aur offer list yahan bharti hain (add() khud bharta hai)
export const products = [];
export const offerProducts = []; // sirf offer wale products (chat ke "Offers" button ke liye)

const make = (p) => {
  // SKU (andar ki baat): raw 'sku' field product object me copy nahi hoti (neeche alag nikal li jati hai)
  const { sku: rawSku, ...pClean } = p;

  const slug = p.slug ?? slugify(p.name);
  const price = Number(p.price);

  // Stock: { 'Color': qty }. Number do to "Default" color me jata hai.
  const stock = typeof p.stock === 'number' ? { Default: p.stock } : { ...(p.stock || {}) };
  const colors = p.colors ?? Object.keys(stock);
  const totalStock = Object.values(stock).reduce((a, b) => a + Number(b || 0), 0);

  // SKU MAP: sku: { 'Color': 'SKU-CODE' } -> skuMap. Color ka naam stock jaisa hi hona chahiye.
  const skuMap = {};
  const sk = rawSku && typeof rawSku === 'object' ? rawSku : {};
  Object.keys(sk).forEach((c) => {
    if (!(c in stock)) {
      console.warn('[products.js] sku: ye color stock mein nahi mila ->', p.name, c);
      return;
    }
    const v = String(sk[c] ?? '').trim();
    if (v) skuMap[c] = v;
  });
  // stock ka koi color jis ka SKU nahi likha, uski warning (sirf yaad dilane ke liye)
  if (Object.keys(sk).length) {
    Object.keys(stock).forEach((c) => {
      if (!skuMap[c]) console.warn('[products.js] sku: is color ka SKU nahi likha ->', p.name, c);
    });
  }

  // MULTI COLOR: naam me "multi" ho (stock ya colors me) to note khud aayega
  const hasMulti = [...Object.keys(stock), ...colors].some((c) => MULTI_RE.test(String(c)));
  const isMulti = p.multi === false ? false : (p.multi === true || hasMulti);
  const multiNote = isMulti ? String(p.multiNote || DEFAULT_MULTI_NOTE).trim() : '';

  // COLOR LABEL (product card ke liye): sirf multi color ho to "Multi Color",
  // warna "1 Color" / "2 Colors" ... Card isi ko dikhata hai.
  const onlyMulti = colors.length > 0 && colors.every((c) => MULTI_RE.test(String(c)));
  const colorLabel = onlyMulti
    ? 'Multi Color'
    : `${colors.length} Color${colors.length === 1 ? '' : 's'}`;

  // Price auto calc: oldPrice na do to price x multiplier
  let oldPrice = Number(p.oldPrice);
  if (!(oldPrice > price)) oldPrice = price * OLD_PRICE_MULTIPLIER;
  const save = oldPrice - price;
  const savePercent = Math.round((save / oldPrice) * 100);

  // Images: pehli = main (card/store page), baqi = details page gallery
  const images = Array.isArray(p.images) && p.images.length ? [...p.images] : [DEFAULT_IMAGE];

  // COLOR IMAGES: { 'Color': '/photo.jpeg' } -> har color ki photo ka number (colorIndex).
  const colorIndex = {};
  const ci = p.colorImages && typeof p.colorImages === 'object' ? p.colorImages : {};
  Object.keys(ci).forEach((c) => {
    if (!(c in stock)) {
      console.warn('[products.js] colorImages: ye color stock mein nahi mila ->', p.name, c);
      return;
    }
    const v = ci[c];
    if (typeof v === 'number') {
      if (v >= 0 && v < images.length) colorIndex[c] = v;
      return;
    }
    if (!v) return;
    let i = images.indexOf(v);
    if (i === -1) { images.push(v); i = images.length - 1; }
    colorIndex[c] = i;
  });

  // Placements: naam auto theek (capital / space / underscore), duplicate hata diye
  const rawPlacements = p.placements?.length ? p.placements : DEFAULT_PLACEMENTS;
  const placements = [...new Set(rawPlacements.map(normPlace).filter(Boolean))];

  // Agar placement PLACES me nahi likha to warning (galti pakadne ke liye)
  placements.forEach((pl) => {
    if (!isKnownPlace(pl)) {
      console.warn('[products.js] placement PLACES me nahi mila (heading nahi aayegi) ->', p.name, pl);
    }
  });

  const del = readDelivery(p.delivery);

  const item = {
    ...pClean,
    slug,
    id: p.id ?? slug,
    price,
    oldPrice,
    save,
    savePercent,
    stock,
    colors,
    colorLabel,
    totalStock,
    inStock: totalStock > 0,
    images,
    colorIndex,
    image: images[0],
    gallery: images.slice(1),
    placements,
    multi: isMulti,
    multiNote,
    category: p.category ? String(p.category).trim().toLowerCase() : DEFAULT_CATEGORY,
    delivery: del,
    deliveryMin: del.min,
    deliveryMax: del.max,
    deliveryText: deliveryText(del.min, del.max),
    deliveryBucket: bucketOf(del.max),
    descriptionHtml: p.descriptionHtml ?? buildDesc(p, colors),
  };

  // skuMap "chhupa hua" (non-enumerable): agar kahin poora product JSON.stringify ya {...p} ho
  // to SKU saath nahi jata. Sirf seedha p.skuMap likhne par milta hai (sirf product card ke data-sku me).
  Object.defineProperty(item, 'skuMap', { value: skuMap, enumerable: false });

  return item;
};

// add() = naya product jodne ki ek line. Galat entry ho to sirf wahi skip hogi, site nahi tootegi.
const add = (p) => {
  if (!p || !p.name || !(Number(p.price) > 0)) {
    console.warn('[products.js] SKIPPED: name ya price missing/galat ->', p?.id ?? p?.name ?? p);
    return;
  }
  if (!p.stock || (typeof p.stock === 'object' && !Object.keys(p.stock).length)) {
    console.warn('[products.js] SKIPPED: stock missing ->', p.name);
    return;
  }
  const item = make(p);
  if (products.some((x) => x.id === item.id || x.slug === item.slug)) {
    console.warn('[products.js] SKIPPED: id/slug pehle se maujood hai ->', item.id, item.slug);
    return;
  }
  products.push(item);
  if (offerDetails(item)) offerProducts.push(item);
};

// Kisi bhi page ke liye: productsFor('home'), productsFor('bags'), productsFor('shop-all') waghera
// (sirf us exact placement ke products: 'bags' me 'bags-slide-1' wale nahi aate)
export const productsFor = (place) => {
  const key = normPlace(place);
  return products.filter((p) => p.placements?.includes(key));
};

// ----------------------------------------------------------------------------
//  sectionsFor('bags')  ->  page ka poora layout (grid + slider mix)
//  Slide ki jagah PLACES ke 'after' se tay hoti hai:
//    after: 15 = grid ke pehle 15 products ke baad ye slide
//    after: 0  = slide sabse upar
//    after na likho = slide grid ke bilkul end me
// ----------------------------------------------------------------------------
export const sectionsFor = (base) => {
  const grid = productsFor(base);

  const slideNums = new Set();
  products.forEach((p) =>
    p.placements.forEach((pl) => {
      const m = SLIDE_RE.exec(pl);
      if (m && m[1] === base) slideNums.add(Number(m[2]));
    })
  );

  const slides = [...slideNums]
    .map((n) => {
      const key = `${base}-slide-${n}`;
      const a = Number(PLACES[key]?.after);
      return {
        type: 'slider',
        key,
        n,
        heading: headingFor(key),
        after: Number.isFinite(a) && a >= 0 ? a : Infinity,
        items: productsFor(key),
      };
    })
    .filter((s) => s.items.length > 0)
    .sort((a, b) => a.after - b.after || a.n - b.n);

  const out = [];
  let gi = 0;
  for (const s of slides) {
    const upto = Math.min(s.after, grid.length);
    if (upto > gi) {
      out.push({ type: 'grid', items: grid.slice(gi, upto) });
      gi = upto;
    }
    out.push(s);
  }
  if (gi < grid.length) out.push({ type: 'grid', items: grid.slice(gi) });
  return out;
};

// Slug se product (details page ke liye)
export const productBySlug = (slug) => products.find((p) => p.slug === slug);

// Filter bar ke liye: har card ke wrapper par data-f me ye JSON jata hai
export const filterMeta = (p) => ({
  n: p.name,
  price: p.price,
  cat: p.category,
  b: p.deliveryBucket,
  dMin: p.deliveryMin,
  dMax: p.deliveryMax,
  offer: !!offerDetails(p),
  colors: p.colors,
});

// ============================================================================
//  PRODUCTS
//
//  Upar se neeche aise chalta hai:
//     PAGE  ->  uski heading + products  ->  Slide 1 heading + products  ->  Slide 2 ...
//  Phir agla page. Naya product = sab se neeche wali TEMPLATE line copy karo,
//  "// " hatao, bharo, aur jis heading ke neeche dikhana hai wahin paste karo.
// ============================================================================
const STOCK = { 'Classic Black': 6, 'Warm Beige': 7 };


// ############################################################################
//  PAGE 1:  HOME  >  TOP BANNER KE NEECHE
// ############################################################################

// ======== HOME-TOP  |  heading: "Discover the Collection"  |  placements: ['home-top'] ========
//  (GRID: jo products yahan dikhane hon unme 'home-top' likho)











// -------- HOME-TOP SLIDE 1  |  heading: "Trending Now"  |  placements: ['home-top-slide-1'] --------
//  (SLIDER: ye 4 products ab home par slider me aate hain. Grid me nahi, kyunki 'home-top' nahi likha.
//   Grid me bhi chahiye to placements me 'home-top' bhi add kar do.)


add({ id: 'PROD_001', name: 'Two-Tone Structured Tote', price: 110, delivery: { min: 1, max: 2 }, category: 'handbags', oldPrice: 160, offer2: 215, offer3: 320, stock: { 'multi Color': 10 }, sku: { 'multi Color': 'EGTH-BGE-BWN-GF-ZAM' }, colorImages: {}, images: ['/products/nw (2).jpg', '/tonebag (3).jpg', '/tonebag (1).jpg', '/tonebag (2).jpg', '/tonebag (4).jpg', '/tonebag (5).jpg'], placements: ['shop-all', 'home-top-slide-1'], overview: 'A stylish blend of modern elegance and everyday utility. Crafted from high-quality synthetic leather with a two-tone panel design and soft pom-pom charm, this structured shoulder tote is ideal for office, shopping, travel, and daily outings.', highlights: ['Two-Tone Panel Design: Contrasting panels with a minimal, elegant finish suitable for all outfits.', 'Material & Build: Crafted from high-quality synthetic leather with durable stitching and a structured shape.', 'Comfort & Closure: Dual long shoulder handles for easy carrying with a spacious open-top interior for daily essentials.', 'Signature Charm: Includes a soft pom-pom charm accessory for a chic, trendy touch.'], why: 'Gives you the polished look and spacious organization needed for office, travel, and daily use without feeling bulky or plain.' });

add({ id: 'PROD_002', name: 'Slouchy Suede Totes', price: 120, delivery: { min: 1, max: 3 }, category: 'handbags', oldPrice: 170, offer2: 232, offer3: 345, stock: { 'Dark Brown': 5, 'Camel Brown': 5 }, sku: { 'Dark Brown': 'SYST-D-BWN-GF-ZAM', 'Camel Brown': 'SYST-C-BWN-GF-ZAM' }, colorImages: { 'Dark Brown': '/products/sue (1).jpg', 'Camel Brown': '/products/nw (1).jpg' }, images: ['/products/nw (1).jpg', '/products/sue (4).jpg', '/products/sue (1).jpg', '/products/sue (2).jpg', '/products/sue (3).jpg', '/products/sue (5).jpg', '/products/sue (6).jpg'], placements: ['shop-all', 'home-top-slide-1'], overview: 'Designed for everyday sophistication and practicality, this elegant brown suede-style tote handbag features a soft textured finish, classic silhouette, and a decorative belt-style strap with buckle for refined style.', highlights: ['Material & Texture: Premium suede-style synthetic leather with a soft, luxurious texture and durable stitching.', 'Design & Details: Classic tote silhouette paired with a decorative belt-style strap and buckle accent.', 'Closure & Capacity: Secure top zipper closure opening to a spacious main compartment for daily essentials.', 'Carry Style: Built with long, comfortable shoulder handles for easy shoulder or hand carry.'], why: 'Brings a refined, seasonal suede look with practical daily organization and zipper security for office, shopping, and casual outings.' });

add({ id: 'PROD_003', name: 'Royal Trends Tote Bags', price: 150, delivery: { min: 1, max: 3 }, category: 'handbags', oldPrice: 230, offer2: 288, offer3: 432, stock: { 'Tea Pink': 5, 'Black': 5 }, sku: { 'Tea Pink': 'RYTT-T-PNK-GF-ZAM', 'Black': 'RYTT-BLK-GF-ZAM' }, colorImages: { 'Tea Pink': '/products/ry (4).jpg', 'Black': '/products/ry (7).jpg' }, images: ['/products/ry (1).jpg', '/products/ry (2).jpg', '/products/ry (3).jpg', '/products/ry (4).jpg', '/products/ry (5).jpg', '/products/ry (6).jpg', '/products/ry (7).jpg'], placements: ['shop-all', 'home-top-slide-1'], overview: 'A stylish and practical choice for everyday elegance. Crafted from high-quality synthetic leather with an all-over RT monogram embossing, this structured tote offers a premium look with ample space for daily essentials.', highlights: ['Monogram Design: Features an all-in-one stylish RT embossed pattern for a chic appearance.', 'Material & Build: Crafted from high-quality synthetic leather with a sturdy base to maintain shape.', 'Storage & Closure: Spacious main compartment with secure top closure and a convenient front pocket with snap detail.', 'Carry Style: Built with durable dual shoulder handles for comfortable office, travel, and daily carry.'], why: 'Gives you high-end luxury branding and spacious daily organization without compromising on elegance or durability.' });

add({ id: 'PROD_004', name: 'Suede & Matte Minimalist Bag', price: 150, delivery: { min: 1, max: 3 }, category: 'handbags', oldPrice: 270, offer2: 285, offer3: 430, stock: { 'Green': 5, 'Black': 5 }, sku: { 'Green': 'SEMB-GRN-GF-ZAM', 'Black': 'SEMB-BLK-GF-ZAM' }, colorImages: { 'Green': '/products/sm (1).jpg', 'Black': '/products/sm (3).jpg' }, images: ['/products/sm (1).jpg', '/products/sm (2).jpg', '/products/sm (3).jpg', '/products/sm (4).jpg', '/products/sm (5).jpg', '/products/sm (6).jpg'], placements: ['shop-all', 'home-top-slide-1'], overview: 'Designed for women who love timeless style with a modern touch. Featuring a clean, structured silhouette with dual top handles and a sleek gold-tone accent, this bag adds effortless sophistication to both everyday and formal looks.', highlights: ['Structured Design: Clean and polished silhouette with an elegant gold-tone front accent.', 'Material & Build: Crafted from high-quality synthetic leather with a sturdy construction to maintain shape.', 'Storage & Capacity: Spacious interior with secure top zip closure to safely carry your daily essentials.', 'Carry Style: Designed with dual top handles for comfortable hand or shoulder carry.'], why: 'Brings a versatile, trendy olive green or classic black statement piece that elevates both casual and formal office outfits.' });








// -------- HOME-TOP SLIDE 2  |  heading: "New Arrivals"  |  placements: ['home-top-slide-2'] --------
//  (is slide ke products yahan paste karo)


// -------- HOME-TOP SLIDE 3  |  heading: "Customer Favourites"  |  placements: ['home-top-slide-3'] --------
//  (is slide ke products yahan paste karo)



// ############################################################################
//  PAGE 2:  HOME  >  HOME-TOP KE NEECHE
// ############################################################################

// ======== HOME-2  |  koi heading nahi  |  placements: ['home-2'] ========
//  (products yahan paste karo)

// -------- HOME-2 SLIDE 1  |  heading: "Best Sellers"  |  placements: ['home-2-slide-1'] --------
//  (is slide ke products yahan paste karo)


// -------- HOME-2 SLIDE 2  |  heading: "Hot Picks"  |  placements: ['home-2-slide-2'] --------
//  (is slide ke products yahan paste karo)



// ############################################################################
//  PAGE 3:  HOME  >  MUSFIRAS CHOICE KE NEECHE
// ############################################################################

// ======== HOME  |  koi heading nahi  |  placements: ['home'] ========
//  (products yahan paste karo)

// -------- HOME SLIDE 1  |  heading: "Just For You"  |  placements: ['home-slide-1'] --------
//  (is slide ke products yahan paste karo)


// -------- HOME SLIDE 2  |  heading: "Fresh Finds"  |  placements: ['home-slide-2'] --------
//  (is slide ke products yahan paste karo)



// ############################################################################
//  PAGE 4:  STORE PAGE (/store/)
// ############################################################################

// ======== STORE  |  heading: "Shop All"  |  placements: ['shop-all'] ========
//  (upar ke 4 products 'shop-all' me bhi hain. Naye products yahan paste karo)

// -------- STORE SLIDE 1  |  heading: "Best Sellers"  |  placements: ['shop-all-slide-1'] --------
//  (is slide ke products yahan paste karo)


// -------- STORE SLIDE 2  |  heading: "New Arrivals"  |  placements: ['shop-all-slide-2'] --------
//  (is slide ke products yahan paste karo)


// -------- STORE SLIDE 3  |  heading: "Trending Now"  |  placements: ['shop-all-slide-3'] --------
//  (is slide ke products yahan paste karo)


// -------- STORE SLIDE 4  |  heading: "Customer Favourites"  |  placements: ['shop-all-slide-4'] --------
//  (is slide ke products yahan paste karo)


// -------- STORE SLIDE 5  |  heading: "Special Picks"  |  placements: ['shop-all-slide-5'] --------
//  (is slide ke products yahan paste karo)



// ############################################################################
//  PAGE 5:  BAGS & CARRYING PAGE
// ############################################################################

// ======== BAGS  |  heading: "Bags & Carrying"  |  placements: ['bags'] ========
//  (products yahan paste karo)

// -------- BAGS SLIDE 1  |  heading: "Bags - Best Sellers"  |  placements: ['bags-slide-1'] --------
//  (is slide ke products yahan paste karo)


// -------- BAGS SLIDE 2  |  heading: "Bags - New Arrivals"  |  placements: ['bags-slide-2'] --------
//  (is slide ke products yahan paste karo)


// -------- BAGS SLIDE 3  |  heading: "Bags - Special Picks"  |  placements: ['bags-slide-3'] --------
//  (is slide ke products yahan paste karo)


// -------- BAGS SLIDE 4  |  heading: "Bags - Trending Now"  |  placements: ['bags-slide-4'] --------
//  (is slide ke products yahan paste karo)


// -------- BAGS SLIDE 5  |  heading: "Bags - More To Love"  |  placements: ['bags-slide-5'] --------
//  (is slide ke products yahan paste karo)



// ############################################################################
//  PAGE 6:  FASHION & ACCESSORIES PAGE
// ############################################################################

// ======== FASHION  |  heading: "Fashion & Accessories"  |  placements: ['fashion'] ========
//  (products yahan paste karo)

// -------- FASHION SLIDE 1  |  heading: "Fashion - Trending"  |  placements: ['fashion-slide-1'] --------
//  (is slide ke products yahan paste karo)


// -------- FASHION SLIDE 2  |  heading: "Fashion - New Arrivals"  |  placements: ['fashion-slide-2'] --------
//  (is slide ke products yahan paste karo)


// -------- FASHION SLIDE 3  |  heading: "Fashion - Special Picks"  |  placements: ['fashion-slide-3'] --------
//  (is slide ke products yahan paste karo)


// -------- FASHION SLIDE 4  |  heading: "Fashion - More To Love"  |  placements: ['fashion-slide-4'] --------
//  (is slide ke products yahan paste karo)



// ############################################################################
//  PAGE 7:  MUSFIRA'S CHOICE PAGE
// ############################################################################

// ======== CHOICE  |  heading: "Musfira's Choice"  |  placements: ['choice'] ========
//  (products yahan paste karo)

// -------- CHOICE SLIDE 1  |  heading: "Our Top Picks"  |  placements: ['choice-slide-1'] --------
//  (is slide ke products yahan paste karo)


// -------- CHOICE SLIDE 2  |  heading: "More Picks"  |  placements: ['choice-slide-2'] --------
//  (is slide ke products yahan paste karo)


// -------- CHOICE SLIDE 3  |  heading: "Fresh Picks"  |  placements: ['choice-slide-3'] --------
//  (is slide ke products yahan paste karo)


// -------- CHOICE SLIDE 4  |  heading: "Just Added"  |  placements: ['choice-slide-4'] --------
//  (is slide ke products yahan paste karo)




// ============================================================================
//  TEMPLATE  (SIRF EK LINE. Ye hamesha sab se neeche rahe)
//
//  Kaise use karein:
//    1. Neeche wali line copy karo, "// " hatao.
//    2. Bharo (id, name, price, stock zaroori hain, baqi optional).
//    3. placements me wo naam likho jahan product dikhana hai.
//       Bas naam likhna hai, grid ya slider apne aap ho jata hai:
//
//       GRID:  'home-top' | 'home-2' | 'home' | 'shop-all' | 'bags' | 'fashion' | 'choice'
//
//       SLIDE: 'home-top-slide-1..3' | 'home-2-slide-1..2' | 'home-slide-1..2'
//              'shop-all-slide-1..5' | 'bags-slide-1..5'
//              'fashion-slide-1..4'  | 'choice-slide-1..4'
//
//       Ek se zyada jagah: placements: ['shop-all', 'bags']
//       Sirf slider me:    placements: ['bags-slide-1']
//       Grid + slider:     placements: ['bags', 'bags-slide-1']
//       Capital / space ki galti chalegi: 'HOME-TOP SLIDE 1' bhi 'home-top-slide-1' ban jata hai.
//
//    4. Us page / slide ki heading ke neeche paste karo.
//
//  Slide kahan aaye / heading badalni ho: upar PLACES me us slide ki line me badlo.
//
//  MULTI COLOR (alag line nahi): stock me bas  'Multi Color': 10  likho.
//    Product page par "Multi Color" ka box ban jata hai aur uske barabar chhota pink note khud aata hai.
//    Product card par bhi "1 COLOR" ki jagah "MULTI COLOR" aata hai.
//    Note alag karna ho: multiNote: 'Your text'.   Note band: multi: false.
//
//  ZAROORI: id, name, price, stock
//  sku: { 'Color': 'SKU-CODE' } = har color ka ZM SKU (andar ki baat, customer ko nahi dikhta).
//    Color ka naam stock jaisa hi likho. Import dabane par dashboard SKU khud utha leta hai.
//  delivery: { min: 2, max: 4 } = 2 se 4 working days (na likho to 1-3).
//  category: 'handbags' / 'watches' / 'wallets' / 'jewellery' (na likho to handbags)
//  colorImages: har color ki photo. Color ka naam stock jaisa hi likho.
//  Text me apostrophe (') na likho, ya \' likho. Har field ke baad comma.
// ============================================================================






// add({ id: 'PROD_34', name: 'Product Name', price: 50, delivery: { min: 2, max: 4 }, category: 'handbags', oldPrice: 100, offer2: 95, offer3: 140, stock: { 'Classic Black': 5, 'Warm Beige': 5, 'Blush Pink': 3 }, sku: { 'Classic Black': 'ABCD-BLK-GF-ZAM', 'Warm Beige': 'ABCD-BGE-GF-ZAM', 'Blush Pink': 'ABCD-PNK-GF-ZAM' }, colorImages: { 'Classic Black': '/black.jpeg', 'Warm Beige': '/beige.jpeg', 'Blush Pink': '/pink.jpeg' }, images: ['/main.jpeg', '/img2.jpeg', '/img3.jpeg', '/img4.jpeg'], placements: ['bags'], overview: 'Short overview text', highlights: ['Title: detail one.', 'Title: detail two.'], why: 'Why customers should buy it' });







export const priceTable = () => {
  const out = {};
  products.forEach((p) => {
    const od = offerDetails(p);
    out[p.name] = { price: p.price, offer2: od ? od.o2 : 0, offer3: od ? od.o3 : 0 };
  });
  return out;
};