import { NextResponse } from 'next/server';
import { fmt, maxQty } from '@/lib/data';
import { getProducts } from '@/lib/products';

/**
 * POST /api/dat-hang — cart checkout → Google Sheet (tab "DonHang").
 * Body: name, phone, ship, addr, note, items: [{ id, qty }]. Titles and prices are looked up
 * here from the Sheet, never trusted from the browser.
 * The Apps Script URL and secret stay on the server (env SHEET_API_URL, SHEET_SECRET).
 */
export const dynamic = 'force-dynamic';

const FAIL = 'Hệ thống đặt hàng đang gián đoạn.';
const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Dữ liệu không hợp lệ.' }, { status: 400 });
  }

  // Honeypot: real visitors never see this field; pretend success so bots don't retry.
  if (str(body.website, 200)) return NextResponse.json({ ok: true });

  const wanted = Array.isArray(body.items) ? (body.items as unknown[]).slice(0, 30) : [];
  const items: { id: string; title: string; type: string; price: number; priceText: string; qty: number }[] = [];
  if (wanted.length) {
    const byId = new Map((await getProducts().catch(() => [])).map((p) => [p.id, p]));
    for (const w of wanted) {
      const it = (w || {}) as { id?: unknown; qty?: unknown };
      const p = typeof it.id === 'string' ? byId.get(it.id) : undefined;
      if (!p) continue;
      const max = maxQty(p);
      if (max === 0) {
        return NextResponse.json({ ok: false, error: `${p.title} vừa hết hàng, vui lòng xoá khỏi giỏ.` }, { status: 409 });
      }
      const qty = Math.max(1, Math.min(max, Math.floor(Number(it.qty)) || 1));
      if (!items.some((x) => x.id === p.id)) items.push({ id: p.id, title: p.title, type: p.type, price: p.price, priceText: p.priceText, qty });
    }
  }
  const total = items.reduce((n, it) => n + it.price * it.qty, 0);
  const count = items.reduce((n, it) => n + it.qty, 0);
  // One guitar keeps the old "Loại · Tên – Giá" text (so an older Apps Script still formats the email);
  // several guitars become one line each.
  const guitar =
    items.length === 1
      ? `${items[0].type} · ${items[0].title} – ${items[0].priceText}`
      : items.map((it) => `${it.title} × ${it.qty} – ${fmt(it.price * it.qty)}`).join('\n') + (items.length ? `\nTổng: ${fmt(total)}` : '');

  const order = {
    name: str(body.name, 120),
    phone: str(body.phone, 20).replace(/\s/g, ''),
    guitar: items.length ? guitar.slice(0, 2000) : str(body.guitar, 200),
    productId: items.length ? items.map((it) => it.id).join(', ').slice(0, 1000) : str(body.productId, 120),
    qty: items.length ? String(count) : str(body.qty, 10) || '1',
    ship: str(body.ship, 60),
    addr: str(body.addr, 300),
    note: str(body.note, 1000),
    items: items.map((it) => ({ ...it, lineText: fmt(it.price * it.qty) })),
    total,
    totalText: fmt(total),
  };
  if (!order.name) return NextResponse.json({ ok: false, error: 'Vui lòng nhập họ và tên.' }, { status: 400 });
  if (!/^0\d{9}$/.test(order.phone))
    return NextResponse.json({ ok: false, error: 'Số điện thoại cần đủ 10 số, bắt đầu bằng 0.' }, { status: 400 });
  if (!order.guitar)
    return NextResponse.json({ ok: false, error: 'Giỏ hàng trống hoặc cây đàn không còn bán. Vui lòng tải lại trang.' }, { status: 400 });
  if (!order.ship) return NextResponse.json({ ok: false, error: 'Vui lòng chọn hình thức nhận.' }, { status: 400 });

  const url = process.env.SHEET_API_URL;
  const secret = process.env.SHEET_SECRET;
  if (!url || !secret) {
    console.error('[dat-hang] Thiếu SHEET_API_URL hoặc SHEET_SECRET');
    return NextResponse.json({ ok: false, error: FAIL }, { status: 503 });
  }

  try {
    const res = await fetch(url, {
      method: 'POST',
      // text/plain avoids a CORS preflight on Apps Script; the script parses the JSON itself.
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ secret, order }),
      cache: 'no-store',
      signal: AbortSignal.timeout(15000),
    });
    const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
    if (!res.ok || !data?.ok) throw new Error(`Sheet API: HTTP ${res.status} ${data?.error || ''}`);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[dat-hang]', err);
    return NextResponse.json({ ok: false, error: FAIL }, { status: 502 });
  }
}
