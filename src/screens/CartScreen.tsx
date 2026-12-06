'use client';

/* eslint-disable @next/next/no-img-element */
import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type ChangeEvent, type FormEvent } from 'react';
import Dropdown from '@/components/Dropdown';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MHeader from '@/components/MHeader';
import MFooter from '@/components/MFooter';
import MBottomNavCart from '@/components/MBottomNavCart';
import { QtyStepper } from '@/components/CartBits';
import { cart, useCart } from '@/lib/cart';
import { fmt, maxQty, type Product } from '@/lib/data';

type Form = { name: string; phone: string; ship: string; addr: string; note: string };
type Row = { p: Product; qty: number; max: number };
type Done = { name: string; phone: string; rows: Row[]; total: number };

const SHIP = ['Giao tận nơi', 'Nhận tại shop'];
const BLANK: Form = { name: '', phone: '', ship: '', addr: '', note: '' };
const noop = () => () => {};

/** Cart page: change quantities, remove guitars, then send one order (COD, no online payment). */
function useCheckout(products: Product[], onDone: (d: Done) => void) {
  const lines = useCart();
  const byId = useMemo(() => new Map(products.map((p) => [p.id, p])), [products]);
  const rows: Row[] = lines.flatMap((l) => {
    const p = byId.get(l.id);
    if (!p) return [];
    const max = maxQty(p);
    return [{ p, qty: max > 0 ? Math.min(l.qty, max) : l.qty, max }];
  });
  const soldOut = rows.filter((r) => r.max === 0);

  // Stock went down since the guitar was added: bring the saved quantity down to what is left.
  useEffect(() => {
    lines.forEach((l) => {
      const p = byId.get(l.id);
      const max = p ? maxQty(p) : 0;
      if (p && max > 0 && l.qty > max) cart.setQty(l.id, max, max);
    });
  }, [lines, byId]);
  const total = rows.reduce((s, r) => s + r.p.price * r.qty, 0);
  const count = rows.reduce((s, r) => s + r.qty, 0);

  const [f, setF] = useState<Form>(BLANK);
  const [err, setErr] = useState('');
  const [sending, setSending] = useState(false);
  const hp = useRef<HTMLInputElement>(null); // honeypot: bots fill it, people never see it
  const set = (k: keyof Form) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setF((prev) => ({ ...prev, [k]: e.target.value }));
    setErr('');
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (sending || !rows.length) return;
    const phone = f.phone.replace(/\s/g, '');
    const needAddr = f.ship && f.ship !== 'Nhận tại shop';
    const problem = soldOut.length
      ? `${soldOut.map((r) => r.p.title).join(', ')} đã hết hàng, vui lòng xoá khỏi giỏ trước khi đặt.`
      : !f.name.trim()
      ? 'Vui lòng nhập họ và tên.'
      : !/^0\d{9}$/.test(phone)
        ? 'Số điện thoại cần đủ 10 số, bắt đầu bằng 0.'
        : !f.ship
          ? 'Vui lòng chọn hình thức nhận.'
          : needAddr && !f.addr.trim()
            ? 'Vui lòng nhập địa chỉ nhận hàng.'
            : '';
    if (problem) return setErr(problem);
    setSending(true);
    setErr('');
    try {
      const res = await fetch('/api/dat-hang', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...f,
          phone,
          items: rows.map((r) => ({ id: r.p.id, qty: r.qty })),
          website: hp.current?.value || '',
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) throw new Error(data.error || 'Gửi đơn chưa được.');
      onDone({ name: f.name.trim(), phone, rows, total });
      cart.clear();
      setF(BLANK);
    } catch (error) {
      setErr(
        (error instanceof Error && error.message !== 'Failed to fetch' ? error.message : 'Mất kết nối.') +
          ' Vui lòng thử lại hoặc gọi 0834 777 123 / nhắn Zalo để đặt nhanh.',
      );
    } finally {
      setSending(false);
    }
  };

  const setShip = (v: string) => {
    setF((prev) => ({ ...prev, ship: v }));
    setErr('');
  };

  return { rows, soldOut, total, count, f, set, setShip, err, sending, submit, hp, needAddr: f.ship !== 'Nhận tại shop' };
}

type VM = ReturnType<typeof useCheckout>;

function Items({ vm, mob }: { vm: VM; mob: boolean }) {
  return (
    <ul className="jg-cart-list">
      {vm.rows.map(({ p, qty, max }) => (
        <li key={p.id} className={'jg-cart-row' + (max === 0 ? ' jg-cart-out' : '')}>
          <Link href={`/san-pham/${p.id}`} className="jg-cart-img">
            <img src={p.img} alt={p.title} />
          </Link>
          <div className="jg-cart-info">
            <Link href={`/san-pham/${p.id}`} className="jg-cart-title">
              {p.title}
            </Link>
            <span className="jg-cart-meta">
              {p.type} · {p.brand} · {p.priceText}
            </span>
            {max === 0 ? (
              <span className="jg-stock jg-stock-out">Đã hết hàng</span>
            ) : (
              p.stock != null && p.stock <= 3 && <span className="jg-stock">Còn {p.stock} cây</span>
            )}
            <div className="jg-cart-act">
              {max > 0 && <QtyStepper value={qty} onChange={(n) => cart.setQty(p.id, n, max)} size="sm" max={max} />}
              <button type="button" className="jg-cart-rm" onClick={() => cart.remove(p.id)}>
                Xoá
              </button>
            </div>
          </div>
          {!mob && <strong className="jg-cart-sum">{fmt(p.price * qty)}</strong>}
          {mob && <strong className="jg-cart-sum jg-cart-sum-m">{fmt(p.price * qty)}</strong>}
        </li>
      ))}
    </ul>
  );
}

function Checkout({ vm }: { vm: VM }) {
  const { f, set } = vm;
  return (
    <form className="jg-cart-form" onSubmit={vm.submit} noValidate>
      <div className="jg-cart-total">
        <span>
          Tạm tính ({vm.count} sản phẩm)
        </span>
        <strong>{fmt(vm.total)}</strong>
      </div>
      <p className="jg-cart-note">Phí giao hàng (nếu có) shop báo khi gọi xác nhận. Bạn chưa cần thanh toán gì.</p>
      <label className="jg-lb">
        Họ và tên *
        <input className="jg-in" value={f.name} onChange={set('name')} placeholder="Nguyễn Văn A" autoComplete="name" />
      </label>
      <label className="jg-lb">
        Số điện thoại *
        <input className="jg-in" type="tel" value={f.phone} onChange={set('phone')} placeholder="09xx xxx xxx" autoComplete="tel" />
      </label>
      <div className="jg-lb">
        <span id="jg-ship-lb">Hình thức nhận *</span>
        <Dropdown labelledBy="jg-ship-lb" value={f.ship} options={SHIP} onChange={vm.setShip} />
      </div>
      {vm.needAddr && (
        <label className="jg-lb">
          Địa chỉ nhận hàng *
          <input className="jg-in" value={f.addr} onChange={set('addr')} placeholder="Số nhà, đường, phường, tỉnh/thành" autoComplete="street-address" />
        </label>
      )}
      <label className="jg-lb">
        Ghi chú
        <textarea className="jg-in" value={f.note} onChange={set('note')} placeholder="Thời gian giao, yêu cầu setup…" style={{ height: '84px', resize: 'vertical' }} />
      </label>
      {vm.err && (
        <p role="alert" className="jg-cart-err">
          {vm.err}
        </p>
      )}
      <input ref={vm.hp} type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', opacity: 0 }} />
      <button type="submit" className="jg-cart-submit" disabled={vm.sending} aria-busy={vm.sending}>
        {vm.sending ? 'Đang gửi đơn…' : `Đặt hàng · ${fmt(vm.total)}`}
      </button>
      <span className="jg-cart-small">Shop gọi xác nhận · Trả tiền khi nhận hàng</span>
    </form>
  );
}

function Empty() {
  return (
    <div className="jg-cart-empty">
      <strong>Giỏ hàng đang trống.</strong>
      <span>Chọn một cây đàn bạn thích rồi bấm “Thêm vào giỏ”.</span>
      <Link href="/san-pham" className="jg-cart-cta">
        Xem các mẫu đàn
      </Link>
    </div>
  );
}

function Thanks({ d, again }: { d: Done; again: () => void }) {
  return (
    <div className="jg-cart-done" role="status">
      <span className="jg-cart-tick" aria-hidden="true">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#1e7a3c" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 6 9 17l-5-5" />
        </svg>
      </span>
      <strong>Cảm ơn {d.name}! Shop đã nhận đơn.</strong>
      <span>
        Shop sẽ gọi số {d.phone} để xác nhận{' '}
        {d.rows.map((r) => `${r.p.title}${r.qty > 1 ? ` × ${r.qty}` : ''}`).join(', ')} · tổng {fmt(d.total)}.
      </span>
      <Link href="/san-pham" className="jg-cart-cta" onClick={again}>
        Tiếp tục xem đàn
      </Link>
    </div>
  );
}

function Body({ products, mob }: { products: Product[]; mob: boolean }) {
  const [done, setDone] = useState<Done | null>(null);
  const vm = useCheckout(products, setDone);
  const ready = useSyncExternalStore(noop, () => true, () => false);

  // Forget guitars that were removed from the Sheet.
  useEffect(() => {
    if (ready) cart.keepOnly(new Set(products.map((p) => p.id)));
  }, [ready, products]);

  return (
    <section className={`jg-cart ${mob ? 'jg-cart-m' : 'jg-cart-w'}`}>
      <h1 className="jg-cart-h1">Giỏ hàng{ready && vm.count > 0 && !done ? <span> · {vm.count} sản phẩm</span> : null}</h1>
      {!ready ? null : done ? (
        <Thanks d={done} again={() => setDone(null)} />
      ) : vm.rows.length === 0 ? (
        <Empty />
      ) : (
        <div className="jg-cart-grid">
          <div>
            <Items vm={vm} mob={mob} />
            <Link href="/san-pham" className="jg-cart-more">
              ← Chọn thêm đàn
            </Link>
          </div>
          <Checkout vm={vm} />
        </div>
      )}
    </section>
  );
}

export default function CartScreen({ products }: { products: Product[] }) {
  return (
    <>
      <div className="v-web">
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#f4eee3', color: '#1c1714', fontFamily: "'Be Vietnam Pro', sans-serif" }}>
          <div style={{ position: 'sticky', top: 0, zIndex: 60 }}>
            <Header active="cart" />
          </div>
          <Body products={products} mob={false} />
          <div style={{ flex: '1 0 auto', background: '#2a1e18' }}>
            <Footer />
          </div>
        </div>
      </div>
      <div className="v-mob">
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#f4eee3', color: '#1c1714', fontFamily: "'Be Vietnam Pro', sans-serif" }}>
          <div style={{ position: 'sticky', top: 0, zIndex: 60 }}>
            <MHeader />
          </div>
          <Body products={products} mob />
          <div style={{ flex: '1 0 auto', background: '#2a1e18' }}>
            <MFooter />
          </div>
          <MBottomNavCart />
        </div>
      </div>
    </>
  );
}
