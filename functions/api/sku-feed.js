// Chhupa hua SKU feed (Cloudflare Pages Function). URL: /api/sku-feed
// Sirf worker ko jawab deta hai: request mein sahi X-Feed-Key header ho to hi. Warna 404.
// products.js ka raasta apne folder ke hisaab se theek karein (neeche wali import line).
import { products, priceTable } from '../../src/data/products.js';

const HEAD = {
  'Cache-Control': 'no-store, private',
  'X-Robots-Tag': 'noindex, nofollow',
};

function safeEqual(a, b) {
  a = String(a == null ? '' : a);
  b = String(b == null ? '' : b);
  if (!b) return false;
  let diff = a.length ^ b.length;
  const n = Math.max(a.length, b.length);
  for (let i = 0; i < n; i++) diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return diff === 0;
}

const notFound = () => new Response('Not found', { status: 404, headers: HEAD });

export async function onRequest({ request, env }) {
  if (request.method !== 'GET') return notFound();
  const key = request.headers.get('X-Feed-Key') || '';
  if (!env.SKU_FEED_KEY || !safeEqual(key, env.SKU_FEED_KEY)) return notFound();

  // { "Product Naam": { "Color": "SKU" } }
  const out = {};
  products.forEach((p) => {
    const m = p.skuMap;
    if (m && Object.keys(m).length) out[p.name] = m;
  });
  out.__prices = priceTable();
  return new Response(JSON.stringify(out), {
    status: 200,
    headers: { ...HEAD, 'Content-Type': 'application/json; charset=utf-8' },
  });
}