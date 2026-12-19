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

// HIGHLIGHT LABEL BOLD: "Title: detail" me sirf "Title:" bold hota hai.
// Agar ':' na ho ya 40 harf ke baad ho to line jaisi hai waisi hi rehti hai.
const boldLabel = (line) => {
  const s = String(line);
  const i = s.indexOf(':');
  if (i < 1 || i > 40) return s;
  return `<b class="m-el-lbl">${s.slice(0, i + 1)}</b>${s.slice(i + 1)}`;
};

// Category ka naam description ke liye: 'handbags' -> 'Handbags'
const catLabel = (c) => {
  const s = String(c || DEFAULT_CATEGORY).trim();
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : '';
};

// PRODUCT INFORMATION: product me  info: { Material: '...', Closure: '...' }  likho to
// description me "Product Information" section aata hai. Product Name aur Category khud aate hain.
// Jo row likhi hogi wahi dikhegi. Khaali ('') row nahi dikhti.
// Auto row hatani ho to likho:  info: { 'Product Name': '', Category: '', ... }
// info na likho to ye section dikhta hi nahi (purane products jaise ke taise).
const buildInfo = (p) => {
  const raw = p.info && typeof p.info === 'object' ? p.info : null;
  if (!raw) return '';
  const rows = { 'Product Name': p.name, Category: catLabel(p.category), ...raw };
  const lines = Object.keys(rows)
    .map((k) => [k, String(rows[k] ?? '').trim()])
    .filter(([, v]) => v)
    .map(([k, v]) => `<b class="m-el-lbl">${k}:</b> ${v}`);
  return lines.length
    ? `\n• <b class="m-el-sub">📋 Product Information:</b>\n${lines.join('\n')}`
    : '';
};

// Description HTML auto banta hai: colors stock ke naam se khud aate hain
const buildDesc = (p, colors) => {
  const highlights = (p.highlights ?? DEFAULT_HIGHLIGHTS).map(boldLabel).join('\n\n');
  return `<div class="m-el-title">✨ ${p.name}✨</div>
<b class="m-el-sub">Product Overview:</b>
${p.overview ?? DEFAULT_OVERVIEW}
• <b class="m-el-sub">Product Highlights:</b> 
${highlights}${buildInfo(p)}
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

add({ id: 'PROD_01', name: 'Vertical Ribbed Tote Bag', price: 95, delivery: { min: 1, max: 3 }, category: 'handbags', oldPrice: 140, offer2: 187, offer3: 279, stock: { 'multi color': 10 }, sku: { 'multi color': 'VIRT-N-GF-ZAM' }, colorImages: { 'multi color': 'https://cdn.musfiras.com/bags/p-1-1.jpg' }, images: ['https://cdn.musfiras.com/bags/p-1-1.jpg', 'https://cdn.musfiras.com/bags/p-1-2.jpg', 'https://cdn.musfiras.com/bags/p-1-3.jpg'], placements: ['home-top', 'shop-all'], overview: 'A vertical ribbed tote handbag in a soft blush pink finish with long shoulder straps, built for everyday work, errands, and casual outings.', highlights: ['Ribbed Finish: Vertical texture in a blush pink tone for a clean, modern look.', 'Long Shoulder Straps: Dual straps made for comfortable everyday carrying.', 'Roomy Interior: Enough space for daily essentials, with inner pocket layout varying by batch.', 'Synthetic Leather: Structured yet flexible build suited for office, casual, and travel days.'], info: { Material: 'Synthetic Leather', Straps: 'Dual long shoulder straps', 'Suitable For': 'Work, errands, casual outings' }, why: 'A practical everyday tote that pairs clean styling with comfortable shoulder carry, with exact color, finish, and inner layout depending on batch availability.' });

add({ id: 'PROD_02', name: 'Royal Striped Tote Bag', price: 105, delivery: { min: 1, max: 3 }, category: 'handbags', oldPrice: 155, offer2: 208, offer3: 310, stock: { 'multi color': 10 }, sku: { 'multi color': 'RYSB-N-GF-ZAM' }, colorImages: { 'multi color': 'https://cdn.musfiras.com/bags/p-2-1.jpg' }, images: ['https://cdn.musfiras.com/bags/p-2-1.jpg', 'https://cdn.musfiras.com/bags/p-2-2.jpg', 'https://cdn.musfiras.com/bags/p-2-3.jpg'], placements: ['home-top', 'shop-all'], overview: 'A spacious tote handbag pairing a quilted upper panel with a textured body and chain-and-leather shoulder straps, suited for work, errands, and everyday carry.', highlights: ['Quilted & Textured Panels: Contrasting upper and lower panels for a clean, structured look.', 'Chain & Leather Straps: Dual shoulder straps combining metal chain detail with padded leather comfort.', 'Everyday Capacity: Roomy main compartment for daily essentials, with inner pocket layout varying by batch.', 'Synthetic Leather Build: Durable outer material designed for office, shopping, and casual outings.'], info: { Material: 'Synthetic Leather', Straps: 'Dual chain and leather shoulder straps', 'Suitable For': 'Work, errands, everyday carry' }, why: 'A structured everyday tote that balances polished styling with comfortable shoulder carry, with exact color, trim, and inner pocket layout depending on batch availability.' });

add({ id: 'PROD_03', name: 'Cortina Textured Tote Bag', price: 110, delivery: { min: 1, max: 3 }, category: 'handbags', oldPrice: 160, offer2: 215, offer3: 322, stock: { 'multi color': 10 }, sku: { 'multi color': 'CIWT-N-GF-ZAM' }, colorImages: { 'multi color': 'https://cdn.musfiras.com/bags/p-3-1.jpg' }, images: ['https://cdn.musfiras.com/bags/p-3-1.jpg', 'https://cdn.musfiras.com/bags/p-3-2.jpg', 'https://cdn.musfiras.com/bags/p-3-3.jpg'], placements: ['home-top', 'shop-all'], overview: 'An off-white tote handbag combining a textured fabric body with contrast trims and shoulder handles, suited for office, errands, and everyday outings.', highlights: ['Textured & Contrast Trim: Fabric exterior with smooth trim for a clean, everyday look.', 'Shoulder Handles: Built for comfortable daily carrying to work, shopping, or casual plans.', 'Practical Space: Roomy interior for daily essentials, with inner closure or pocket layout varying by batch.', 'Lightweight Build: Easy to carry through regular routines, with exact color and trim details subject to availability.'], info: { Material: 'Textured fabric body with smooth contrast trim', Handles: 'Shoulder handles', 'Suitable For': 'Office, errands, everyday outings' }, why: 'A clean, practical everyday tote for work and daily carry, with exact color, trim, and inner closure details depending on batch availability.' });

add({ id: 'PROD_04', name: 'Ridged Texture Shoulder Bag', price: 99, delivery: { min: 1, max: 3 }, category: 'handbags', oldPrice: 145, offer2: 195, offer3: 290, stock: { 'multi color': 10 }, sku: { 'multi color': 'RTXB-N-GF-ZAM' }, colorImages: { 'multi color': 'https://cdn.musfiras.com/bags/p-4-1.jpg' }, images: ['https://cdn.musfiras.com/bags/p-4-1.jpg', 'https://cdn.musfiras.com/bags/p-4-2.jpg', 'https://cdn.musfiras.com/bags/p-4-3.jpg'], placements: ['home-top', 'shop-all'], overview: 'A structured shoulder bag with a checkered ridged texture and double chain handles, suited for office, shopping, and everyday outings.', highlights: ['Checkered Ridged Texture: Structured outer look with front detail, varying slightly by batch.', 'Double Chain Handles: Built for shoulder carry across work, errands, and casual days.', 'Practical Interior: Roomy interior for daily essentials; top zip or inner pockets depend on variant.', 'Synthetic Leather Build: Clean finish for regular use, with exact color and trim subject to availability.'], info: { Material: 'Synthetic Leather', Handles: 'Double chain handles', 'Suitable For': 'Office, shopping, everyday outings' }, why: 'A practical shoulder bag that balances structured styling with everyday utility, with exact color, trim, and closure details depending on batch availability.' });

add({ id: 'PROD_05', name: 'Dainty Pearl Jewelry Set', price: 65, delivery: { min: 1, max: 3 }, category: 'jewellery', oldPrice: 95, offer2: 127, offer3: 187, stock: { 'multi color': 10 }, sku: { 'multi color': 'DPJS-N-GF-ZAM' }, colorImages: { 'multi color': 'https://cdn.musfiras.com/jewellery/p-5-1.jpg' }, images: ['https://cdn.musfiras.com/jewellery/p-5-1.jpg', 'https://cdn.musfiras.com/jewellery/p-5-2.jpeg', 'https://cdn.musfiras.com/jewellery/p-5-3.jpeg'], placements: ['home-top', 'shop-all'], overview: 'A four-piece jewelry set with a necklace, stud earrings, ring, and open-cuff bracelet in a gold-tone finish with clear faceted stones and a faux pearl.', highlights: ['Complete 4-Piece Set: Includes a necklace, a pair of stud earrings, a ring, and an open-cuff bracelet.', 'Pendant & Earrings: Necklace pendant features a clear stone sphere and faux pearl; stud earrings have a central clear stone with a smaller stone halo.', 'Ring & Cuff Bracelet: Ring features a prong-set round clear stone, paired with an open-cuff bracelet showing an oval clear stone.', 'Display & Everyday Use: Gold-tone metal with clear faceted stones, shown on a multi-piece pink velvet stand for daily wear, occasions, or gifting.'], info: { Includes: 'Necklace, stud earrings, ring, open-cuff bracelet (4 pieces)', Material: 'Gold-tone metal with clear faceted stones and a faux pearl', 'Suitable For': 'Daily wear, occasions, gifting' }, why: 'A coordinated four-piece accessory set in gold-tone metal with clear stones and a faux pearl, with exact finish appearance and fit depending on batch and wear.' });

add({ id: 'PROD_06', name: 'Elegant Sparkle Gold Jewelry Set', price: 68, delivery: { min: 1, max: 3 }, category: 'jewellery', oldPrice: 99, offer2: 133, offer3: 196, stock: { 'multi color': 10 }, sku: { 'multi color': 'ESGJ-N-GF-ZAM' }, colorImages: { 'multi color': 'https://cdn.musfiras.com/jewellery/p-6-1.jpg' }, images: ['https://cdn.musfiras.com/jewellery/p-6-1.jpg', 'https://cdn.musfiras.com/jewellery/p-6-2.jpeg', 'https://cdn.musfiras.com/jewellery/p-6-3.jpeg'], placements: ['home-top', 'shop-all'], overview: 'A coordinated four-piece jewelry set with a floral pendant necklace, stud earrings, cuff bracelet, and finger ring in gold-colored metal with clear cubic zirconia stones.', highlights: ['Complete 4-Piece Set: Includes a necklace, stud earrings, open-ended cuff bracelet, and finger ring.', 'Floral Pendant Necklace: Delicate gold-colored chain with an oval floral pendant set with round and marquise-cut clear cubic zirconia stones.', 'Studs, Cuff & Ring: Claw-set round stud earrings, an open cuff bracelet with a central round stone, and a matching round-stone finger ring.', 'Everyday & Occasion Wear: Gold-colored metal and clear cubic zirconia stones styled for daily routines, events, and gifting.'], info: { Includes: 'Necklace, stud earrings, open-ended cuff bracelet, finger ring (4 pieces)', Material: 'Gold-colored metal with clear cubic zirconia stones', 'Suitable For': 'Daily wear, events, gifting' }, why: 'A coordinated four-piece set pairing a floral cubic zirconia pendant with matching earrings, cuff, and ring, with exact finish appearance and fit depending on batch and wear.' });

add({ id: 'PROD_07', name: 'Little Sparkle Jewelry Set', price: 66, delivery: { min: 1, max: 3 }, category: 'jewellery', oldPrice: 95, offer2: 129, offer3: 190, stock: { 'multi color': 10 }, sku: { 'multi color': 'LSJS-N-GF-ZAM' }, colorImages: { 'multi color': 'https://cdn.musfiras.com/jewellery/p-7-1.jpg' }, images: ['https://cdn.musfiras.com/jewellery/p-7-1.jpg', 'https://cdn.musfiras.com/jewellery/p-7-2.jpeg', 'https://cdn.musfiras.com/jewellery/p-7-3.jpeg'], placements: ['home-top', 'shop-all'], overview: 'A four-piece jewelry set including a dual-pendant necklace, stud earrings, ring, and open-cuff bracelet in gold-tone metal accented with clear simulated stones.', highlights: ['Complete 4-Piece Ensemble: Includes a necklace, a pair of stud earrings, a ring, and an open-cuff bracelet.', 'Dual-Pendant Necklace: Delicate gold-tone chain featuring both a baguette-cut bar pendant and a pave-set heart pendant.', 'Matching Studs, Ring & Cuff: Round brilliant-cut clear stones set on the stud earrings, simple-band ring, and open-cuff bracelet.', 'Everyday & Gifting Style: Gold-tone finish designed for women and girls across daily wear, outings, and gifting.'], info: { Includes: 'Dual-pendant necklace, stud earrings, ring, open-cuff bracelet (4 pieces)', Material: 'Gold-tone metal with clear simulated stones', 'Suitable For': 'Daily wear, outings, gifting' }, why: 'A coordinated four-piece jewelry set combining a bar-and-heart necklace with matching studs, ring, and cuff, with exact finish appearance and fit depending on batch and wear.' });

add({ id: 'PROD_08', name: 'Butterfly Jewelry Set', price: 69, delivery: { min: 1, max: 3 }, category: 'jewellery', oldPrice: 99, offer2: 135, offer3: 199, stock: { 'multi color': 10 }, sku: { 'multi color': 'KBJS-N-GF-ZAM' }, colorImages: { 'multi color': 'https://cdn.musfiras.com/jewellery/p-8-1.jpg' }, images: ['https://cdn.musfiras.com/jewellery/p-8-1.jpg', 'https://cdn.musfiras.com/jewellery/p-8-2.jpeg', 'https://cdn.musfiras.com/jewellery/p-8-3.jpeg'], placements: ['home-top', 'shop-all'], overview: 'A four-piece fashion jewelry set featuring a butterfly pendant necklace, solitaire ring, open cuff bracelet, and stud earrings in polished gold-tone base metal with clear faceted stones.', highlights: ['Complete 4-Piece Set: Includes a butterfly pendant necklace, solitaire ring, open cuff bracelet, and a pair of stud earrings.', 'Detailed Butterfly Pendant: Necklace features a delicate gold-tone chain with a butterfly pendant set with baguette-cut and round-cut clear stones.', 'Varied Solitaire Cuts: Four-prong round solitaire ring, oval solitaire open cuff bracelet, and square or cushion-cut stud earrings.', 'Everyday & Gifting Use: Gold-tone base metal with clear cubic zirconia or crystal stones suited for daily wear, occasions, or gifting.'], info: { Includes: 'Butterfly pendant necklace, solitaire ring, open cuff bracelet, stud earrings (4 pieces)', Material: 'Polished gold-tone base metal with clear faceted stones', 'Suitable For': 'Daily wear, occasions, gifting' }, why: 'A coordinated four-piece butterfly and solitaire jewelry set in gold-tone base metal, with exact stone cut appearance, finish, and fit depending on batch and wear.' });



// -------- HOME-TOP SLIDE 1  |  heading: "New Arrivals"  |  placements: ['home-top-slide-1'] --------
//  (SLIDER: ye 4 products ab home par slider me aate hain. Grid me nahi, kyunki 'home-top' nahi likha.
//   Grid me bhi chahiye to placements me 'home-top' bhi add kar do.)



// -------- HOME-TOP SLIDE 2  |  heading: "Trending Now"  |  placements: ['home-top-slide-2'] --------
//  (is slide ke products yahan paste karo)

add({ id: 'PROD_09', name: 'LIGE Roulette Dial Watch', price: 95, delivery: { min: 1, max: 3 }, category: 'watches', oldPrice: 135, offer2: 185, offer3: 270, stock: { 'Black': 10 }, sku: { 'Black': 'LRDW-BLK-BLK-GF-ZAM' }, colorImages: { 'Black': 'https://cdn.musfiras.com/watches/p-9-1.jpg' }, images: ['https://cdn.musfiras.com/watches/p-9-1.jpg', 'https://cdn.musfiras.com/watches/p-9-2.jpg', 'https://cdn.musfiras.com/watches/p-9-3.jpg'], placements: ['shop-all', 'home-top slide 2'], overview: 'An analog quartz timepiece featuring a roulette-wheel inspired dial layout, a polished stainless steel case, and a black leather strap.', highlights: ['Roulette-Inspired Dial: Distinctive wheel-style dial design paired with clean analog hands and stylized hour markers.', 'Quartz Movement: Battery-powered quartz movement built for steady, everyday timekeeping.', 'Case & Strap Build: Polished stainless steel case matched with a black leather strap for a comfortable fit.', 'Versatile Styling: Suited for casual outings, parties, events, and smart-casual wear.'], info: { Movement: 'Analog quartz (battery-powered)', Case: 'Polished stainless steel', Strap: 'Black leather', 'Suitable For': 'Casual outings, parties, events, smart-casual wear' }, why: 'A roulette-dial analog quartz watch with a stainless steel case and black leather strap, with exact dial finish, strap feel, and fit depending on batch and wear.' });

add({ id: 'PROD_10', name: 'Classic Round Luxe Crystal Watch', price: 99, delivery: { min: 1, max: 3 }, category: 'watches', oldPrice: 139, offer2: 193, offer3: 282, stock: { 'Silver': 10, 'Golden': 10 }, sku: { 'Silver': 'CXCW-SLV-GF-ZAM', 'Golden': 'CXCW-GLD-GF-ZAM' }, colorImages: { 'Silver': 'https://cdn.musfiras.com/watches/p-10-2.jpg', 'Golden': 'https://cdn.musfiras.com/watches/p-10-3.jpg' }, images: ['https://cdn.musfiras.com/watches/p-10-1.jpg', 'https://cdn.musfiras.com/watches/p-10-2.jpg', 'https://cdn.musfiras.com/watches/p-10-3.jpg'], placements: ['shop-all', 'home-top slide 2'], overview: 'A women’s bracelet watch featuring a round numeric dial framed by a sunburst-style crystal bezel and a stone-studded metal strap, offered in Silver and Golden finishes.', highlights: ['Sunburst Crystal Bezel: Round dial with clear numeric markers encircled by a sunburst-style crystal-studded bezel.', 'Stone-Studded Bracelet Strap: Fully embellished metal bracelet strap designed for a coordinated jewelry-watch look.', 'Fold-Over Clasp & Two Finishes: Fitted with a fold-over clasp and available in Silver-tone and Golden-tone options.', 'Occasion & Event Styling: Lightweight bracelet build suited for weddings, parties, celebrations, and gifting.'], info: { Dial: 'Round numeric dial with sunburst-style crystal bezel', Strap: 'Stone-studded metal bracelet', Clasp: 'Fold-over clasp', 'Suitable For': 'Weddings, parties, celebrations, gifting' }, why: 'A crystal-embellished round women’s bracelet watch available in Silver and Golden finishes, with exact stone shine, tone, and wrist fit depending on batch and wear.' });

add({ id: 'PROD_11', name: 'Mini Travel Organizer Set', price: 59, delivery: { min: 1, max: 3 }, category: 'bags', oldPrice: 85, offer2: 114, offer3: 167, stock: { 'Multi-Colors': 10 }, sku: { 'Multi-Colors': 'MTOS-N-GF-ZAM' }, colorImages: { 'Multi-Colors': 'https://cdn.musfiras.com/bags/p-11-1.jpg' }, images: ['https://cdn.musfiras.com/bags/p-11-1.jpg', 'https://cdn.musfiras.com/bags/p-11-2.jpg', 'https://cdn.musfiras.com/bags/p-11-3.jpg', 'https://cdn.musfiras.com/bags/p-11-4.jpg', 'https://cdn.musfiras.com/bags/p-11-5.jpg'], placements: ['shop-all', 'home-top slide 2'], overview: 'A compact two-piece mini travel organizer pouch set with secure zipper closures, sized to keep jewelry, cosmetics, and small charging accessories neatly separated.', highlights: ['Two-Piece Compact Set: Includes two portable mini organizer cases designed for travel bags, handbags, or daily carry.', 'Exact Case Dimensions: Case 1 measures 11 cm x 7.5 cm x 3.5 cm; Case 2 measures 7.5 cm x 7.5 cm x 3 cm.', 'Secure Zipper Closure: Each case features a zip-around closure to help keep small essentials enclosed and easy to access.', 'Multi-Purpose Storage: Suited for organizing jewelry pieces, lipsticks or compact cosmetics, earbuds, and charging cables.'], info: { Includes: '2 mini organizer cases', Size: 'Case 1: 11 x 7.5 x 3.5 cm, Case 2: 7.5 x 7.5 x 3 cm', Closure: 'Zip-around zipper', 'Suitable For': 'Jewelry, lipsticks or compact cosmetics, earbuds, charging cables' }, why: 'A two-piece zippered mini organizer set in Multi-Colors for small daily and travel essentials, with exact shade assortment, interior finish, and capacity depending on batch.' });

add({ id: 'PROD_12', name: 'Portable Jewelry Organizer', price: 62, delivery: { min: 1, max: 3 }, category: 'bags', oldPrice: 89, offer2: 120, offer3: 176, stock: { 'Multi-Colors': 10 }, sku: { 'Multi-Colors': 'PJWO-N-GF-ZAM' }, colorImages: { 'Multi-Colors': 'https://cdn.musfiras.com/bags/p-12-1.jpg' }, images: ['https://cdn.musfiras.com/bags/p-12-1.jpg', 'https://cdn.musfiras.com/bags/p-12-2.jpg', 'https://cdn.musfiras.com/bags/p-12-3.jpg', 'https://cdn.musfiras.com/bags/p-12-4.jpg', 'https://cdn.musfiras.com/bags/p-12-5.jpg', 'https://cdn.musfiras.com/bags/p-12-6.jpg'], placements: ['shop-all', 'home-top slide 2'], overview: 'A compact cylindrical portable jewelry organizer featuring multi-layer rotating compartments, a snap button closure, and a soft fabric-textured exterior for travel and daily storage.', highlights: ['Multi-Layer Rotating Compartments: Stacked rotating sections keep rings, earrings, necklaces, and bracelets separated.', 'Compact Cylindrical Design: Foldable, travel-friendly form fits easily inside handbags, suitcases, or drawers.', 'Snap Button Closure: Secure snap fastening helps keep small accessories enclosed during transit.', 'Soft Fabric-Textured Exterior: Fabric-covered outer finish paired with structured inner storage trays.'], info: { Design: 'Compact cylindrical, multi-layer rotating compartments', Closure: 'Snap button', Exterior: 'Soft fabric-textured', 'Suitable For': 'Rings, earrings, necklaces, bracelets; travel and daily storage' }, why: 'A portable multi-layer cylindrical jewelry box in assorted Multi-Colors, with exact shade sent, dimensions, and compartment capacity depending on batch.' });

add({ id: 'PROD_13', name: 'RFID Leather-Look Passport & Card Holder', price: 49, delivery: { min: 1, max: 3 }, category: 'bags', oldPrice: 79, offer2: 89, offer3: 129, stock: { 'Multi-Colors': 10 }, sku: { 'Multi-Colors': 'LPCC-N-GF-ZAM' }, colorImages: { 'Multi-Colors': 'https://cdn.musfiras.com/bags/p-13-1.jpg' }, images: ['https://cdn.musfiras.com/bags/p-13-1.jpg', 'https://cdn.musfiras.com/bags/p-13-2.jpg', 'https://cdn.musfiras.com/bags/p-13-3.jpg', 'https://cdn.musfiras.com/bags/p-13-4.jpg', 'https://cdn.musfiras.com/bags/p-13-5.jpg'], placements: ['shop-all', 'home-top slide 2'], overview: 'Travel light and keep your essentials in one place with this compact passport and card holder featuring a soft leather-look finish, neat stitching, and an elastic closure.', highlights: ['RFID-Blocking Layer: Helps reduce unauthorized scanning of compatible contactless cards.', 'Dedicated Slot: Fits your passport alongside everyday travel IDs.', 'Card Organization: Multiple slots for bank, ID, and travel cards.', 'Elastic Strap: Keeps documents securely in place on the move.'], info: { Material: 'Soft leather-look finish with neat stitching', Features: 'RFID-blocking layer, passport slot, multiple card slots', Closure: 'Elastic strap', 'Suitable For': 'Travel, passport and everyday cards' }, why: 'A slim, practical travel organizer with clean stitching that keeps passports and compatible cards neat and easy to access.' });

add({ id: 'PROD_14', name: 'Hard Carry Game Bag', price: 79, delivery: { min: 1, max: 3 }, category: 'bags', oldPrice: 119, offer2: 149, offer3: 215, stock: { 'Black': 5, 'Red': 5, 'Blue': 5 }, sku: { 'Black': 'HDMB-BLK-GF-ZAM', 'Red': 'HDMB-RED-GF-ZAM', 'Blue': 'HDMB-BLU-GF-ZAM' }, colorImages: { 'Black': 'https://cdn.musfiras.com/bags/p-14-4.jpg', 'Red': 'https://cdn.musfiras.com/bags/p-14-3.jpg', 'Blue': 'https://cdn.musfiras.com/bags/p-14-1.jpg' }, images: ['https://cdn.musfiras.com/bags/p-14-1.jpg', 'https://cdn.musfiras.com/bags/p-14-2.jpg', 'https://cdn.musfiras.com/bags/p-14-3.jpg', 'https://cdn.musfiras.com/bags/p-14-4.jpg'], placements: ['shop-all', 'home-top slide 2'], overview: 'A protective, portable hard-shell carry bag designed for Nintendo Switch and Switch OLED consoles along with essential gaming accessories.', highlights: ['Hard Protective Shell: Rigid outer case helps guard your console against bumps and scratches.', 'Full Zippered Closure: Keeps the console and accessories securely enclosed during travel.', 'Portable Carry Strap: Built-in hand strap for comfortable, easy carrying.', 'Console Compatibility: Designed to fit Nintendo Switch and Switch OLED consoles.', 'Color Options: Available in Black, Red, and Blue.'], info: { Shell: 'Hard protective shell', Closure: 'Full zipper', Carry: 'Built-in hand strap', Compatibility: 'Nintendo Switch and Switch OLED' }, why: 'A sturdy, travel-ready storage case that keeps your Switch or Switch OLED neatly protected wherever you play.' });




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
//
//  info: { Material: '...', Closure: '...' } = description me "Product Information" section.
//    Product Name aur Category khud aate hain. Jo row likhi ho wahi dikhti hai.
//    Sirf wahi likho jo pakka pata ho. SIZE jab Zambeel ya kahin se confirm ho jaye to bas ek row add karo:
//       Size: '20 x 8 x 17 cm (approx)'
//    info na likho to ye section nahi dikhta.
//  highlights: har line 'Title: detail' format me likho. ':' se pehle wala hissa khud bold ho jata hai.
//
//  Text me apostrophe (') na likho, ya \' likho. Har field ke baad comma.
// ============================================================================






// add({ id: 'PROD_34', name: 'Product Name', price: 50, delivery: { min: 2, max: 4 }, category: 'handbags', oldPrice: 100, offer2: 95, offer3: 140, stock: { 'Classic Black': 5, 'Warm Beige': 5, 'Blush Pink': 3 }, sku: { 'Classic Black': 'ABCD-BLK-GF-ZAM', 'Warm Beige': 'ABCD-BGE-GF-ZAM', 'Blush Pink': 'ABCD-PNK-GF-ZAM' }, colorImages: { 'Classic Black': '/black.jpeg', 'Warm Beige': '/beige.jpeg', 'Blush Pink': '/pink.jpeg' }, images: ['/main.jpeg', '/img2.jpeg', '/img3.jpeg', '/img4.jpeg'], placements: ['bags'], overview: 'Short overview text', highlights: ['Title: detail one.', 'Title: detail two.'], info: { Material: 'Material name', Closure: 'Zip', 'Suitable For': 'Daily use' /* , Size: '20 x 8 x 17 cm (approx)' */ }, why: 'Why customers should buy it' });







export const priceTable = () => {
  const out = {};
  products.forEach((p) => {
    const od = offerDetails(p);
    out[p.name] = { price: p.price, offer2: od ? od.o2 : 0, offer3: od ? od.o3 : 0 };
  });
  return out;
};