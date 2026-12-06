import 'server-only';
import { fmt, products as fallbackProducts, type Product } from '@/lib/data';

/**
 * Products come from the Google Sheet (tab "SanPham") via the Apps Script web app in
 * google-sheet/Code.gs. Pages are regenerated at most every REVALIDATE seconds (ISR).
 *
 * - SHEET_API_URL not set  → built-in demo data (src/lib/data.ts).
 * - Sheet unreachable at build time → built-in data, so the build never breaks.
 * - Sheet unreachable later → we throw, and Next.js keeps serving the last good pages.
 */
export const REVALIDATE = 60;

const SPEC_COLS = ['dang_dan', 'mat_dan', 'lung_hong', 'can_dan', 'pickup_eq', 'hoan_thien'];
const SPEC_LABELS = ['Dáng đàn', 'Mặt đàn', 'Lưng và hông', 'Cần đàn', 'Pickup / EQ', 'Hoàn thiện'];
const TYPES = ['Acoustic', 'Classic', 'Phụ kiện'] as const;
const PLACEHOLDER = '/images/placeholder.svg';

type Row = Record<string, unknown>;

const str = (v: unknown) => (v == null ? '' : String(v)).trim();

export function slugify(s: string) {
  return s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** "4.300.000", "4,300,000đ", 4300000 → 4300000 */
function parsePrice(v: unknown) {
  if (typeof v === 'number') return Math.round(v);
  const n = Number(str(v).replace(/[^\d]/g, ''));
  return Number.isFinite(n) ? n : NaN;
}

function parseType(v: unknown): Product['type'] {
  const s = str(v).toLowerCase();
  return TYPES.find((t) => t.toLowerCase() === s) || (s.includes('kiện') ? 'Phụ kiện' : s.startsWith('c') ? 'Classic' : 'Acoustic');
}

/** Accepts /images/..., full https URLs, and Google Drive share links. Returns '' if unusable. */
export function imageUrl(v: unknown) {
  const s = str(v);
  if (!s) return '';
  const drive = s.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=)([\w-]{20,})/);
  if (drive) return `https://lh3.googleusercontent.com/d/${drive[1]}=w1600`;
  if (s.startsWith('/') || /^https?:\/\//.test(s)) return s;
  return '';
}

/**
 * The "anh" cell may hold several links separated by commas (also | or new lines).
 * We only split where the next part starts a new link, so commas inside a URL
 * (e.g. image-CDN params like w_400,h_300) are kept.
 */
export function imageList(v: unknown) {
  const list = str(v)
    .split(/\s*[,|\n]\s*(?=https?:\/\/|\/)/)
    .map(imageUrl)
    .filter(Boolean);
  const unique = [...new Set(list)];
  return unique.length ? unique : [PLACEHOLDER];
}

/** Video link from the "video" column: any http(s) URL, else '' (button hidden). */
export function videoUrl(v: unknown) {
  const s = str(v);
  return /^https?:\/\/\S+$/i.test(s) ? s : '';
}

/** "Mới về" column: a positive number = position on the home page slider; empty = not shown there. */
function featuredPos(v: unknown) {
  const n = typeof v === 'number' ? v : Number(str(v).replace(',', '.'));
  return Number.isFinite(n) && n > 0 ? n : null;
}

/** "11", "11%", 0.11 (a cell formatted as %) → 11. Anything outside 0–99 → 0. */
function parsePercent(v: unknown) {
  if (v === '' || v == null) return 0;
  let n = typeof v === 'number' ? v : Number(str(v).replace('%', '').replace(',', '.').trim());
  if (!Number.isFinite(n) || n <= 0) return 0;
  if (n < 1) n *= 100; // 0.11 = 11%
  return n < 100 ? Math.round(n * 10) / 10 : 0;
}

/**
 * Sale price: "khuyen_mai" (%) wins and is computed here (rounded to 10.000đ, same as the Sheet
 * formula); otherwise a lower number typed straight into "gia_moi" is used.
 */
export function salePrice(price: number, pctCell: unknown, newCell: unknown) {
  const pct = parsePercent(pctCell);
  if (pct > 0) {
    const now = Math.round((price * (1 - pct / 100)) / 10000) * 10000;
    if (now > 0 && now < price) return { price: now, oldPrice: price, discount: Math.round(pct) };
  }
  const typed = str(newCell) ? parsePrice(newCell) : NaN;
  if (Number.isFinite(typed) && typed > 0 && typed < price)
    return { price: typed, oldPrice: price, discount: Math.round((1 - typed / price) * 100) };
  return { price, oldPrice: null, discount: 0 };
}

const hidden = (v: unknown) => v === false || /^(false|0|no|không|an|ẩn)$/i.test(str(v));

/**
 * Column headers may be the technical names (ten, gia, anh…) or readable Vietnamese ones
 * (Tên đàn, Giá, Ảnh sản phẩm…), in any order. Both map to the same keys.
 */
const HEADER_ALIASES: Record<string, string> = {
  ten_dan: 'ten',
  ten_san_pham: 'ten',
  thuong_hieu: 'hang',
  gia_ban: 'gia',
  anh_san_pham: 'anh',
  hinh_anh: 'anh',
  link_youtube: 'video',
  link_video: 'video',
  video_test: 'video',
  lung_va_hong: 'lung_hong',
  dan_moi_ve: 'moi_ve',
  thu_tu_moi_ve: 'moi_ve',
  trang_chu: 'moi_ve',
  giam_gia: 'khuyen_mai',
  khuyen_mai_phan_tram: 'khuyen_mai',
  phan_tram_khuyen_mai: 'khuyen_mai',
  km: 'khuyen_mai',
  gia_khuyen_mai: 'gia_moi',
  gia_sau_giam: 'gia_moi',
  gia_sau_khuyen_mai: 'gia_moi',
  ton: 'ton_kho',
  kho: 'ton_kho',
  so_luong: 'ton_kho',
  so_luong_ton: 'ton_kho',
  so_luong_ton_kho: 'ton_kho',
  con_lai: 'ton_kho',
};

/** Stock: empty → null (not tracked); "2", 2, "2 cây" → 2; negative → 0. */
function parseStock(v: unknown): number | null {
  const s = str(v);
  if (!s) return null;
  const n = parseInt(s.replace(/[^\d-]/g, ''), 10);
  return Number.isFinite(n) ? Math.max(0, n) : null;
}

function normalizeRow(r: Row): Row {
  const out: Row = {};
  for (const [k, v] of Object.entries(r)) {
    const key = slugify(k).replace(/-/g, '_');
    const name = HEADER_ALIASES[key] || key;
    if (!(name in out) || str(out[name]) === '') out[name] = v;
  }
  return out;
}

export function rowsToProducts(rows: Row[]): Product[] {
  const seen = new Set<string>();
  const out: Product[] = [];
  for (const raw of rows) {
    const r = normalizeRow(raw);
    const title = str(r.ten);
    const price = parsePrice(r.gia);
    if (!title || !Number.isFinite(price) || hidden(r.hien_thi)) continue;
    let id = slugify(str(r.id) || title) || `dan-${out.length + 1}`;
    while (seen.has(id)) id += '-2';
    seen.add(id);
    const imgs = imageList(r.anh);
    const sale = salePrice(price, r.khuyen_mai, r.gia_moi);
    out.push({
      id,
      title,
      brand: str(r.hang) || 'Khác',
      type: parseType(r.loai),
      price: sale.price,
      priceText: fmt(sale.price),
      oldPrice: sale.oldPrice,
      oldPriceText: sale.oldPrice ? fmt(sale.oldPrice) : '',
      discount: sale.discount,
      short: str(r.mo_ta_ngan),
      desc: str(r.mo_ta),
      img: imgs[0],
      imgs,
      video: videoUrl(r.video),
      featured: featuredPos(r.moi_ve),
      stock: parseStock(r.ton_kho),
      specs: SPEC_COLS.map((c, i) => ({ k: SPEC_LABELS[i], v: str(r[c]) })).filter((s) => s.v),
      points: str(r.diem_noi_bat)
        .split('|')
        .map((s) => s.trim())
        .filter(Boolean),
      rank: out.length,
    });
  }
  return out;
}

export async function getProducts(): Promise<Product[]> {
  const url = process.env.SHEET_API_URL;
  if (!url) return fallbackProducts;
  try {
    const res = await fetch(url, { next: { revalidate: REVALIDATE, tags: ['products'] } });
    if (!res.ok) throw new Error(`Sheet API HTTP ${res.status}`);
    const data = (await res.json()) as { ok?: boolean; products?: Row[]; error?: string };
    if (!data.ok || !Array.isArray(data.products)) throw new Error(`Sheet API: ${data.error || 'bad response'}`);
    return rowsToProducts(data.products);
  } catch (err) {
    if (process.env.NEXT_PHASE === 'phase-production-build') {
      console.error('[products] Không đọc được Google Sheet lúc build, dùng dữ liệu có sẵn:', err);
      return fallbackProducts;
    }
    throw err;
  }
}

/** Brands for the filter, most common first. */
export function brandsOf(list: Product[]) {
  const n = new Map<string, number>();
  for (const p of list) n.set(p.brand, (n.get(p.brand) || 0) + 1);
  return [...n.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'vi')).map(([b]) => b);
}
