'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MAX_QTY, useCartCount } from '@/lib/cart';

const BagIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M2.5 4h2.2l2.4 10.3a1 1 0 0 0 1 .7h9.2a1 1 0 0 0 1-.7L20.5 7.5H6" />
    <circle cx="9.5" cy="19" r="1.5" />
    <circle cx="16.5" cy="19" r="1.5" />
  </svg>
);

/** "− 1 +" quantity control. */
export function QtyStepper({ value, onChange, size = 'md' }: { value: number; onChange: (n: number) => void; size?: 'md' | 'sm' }) {
  return (
    <div className={`jg-qty jg-qty-${size}`} role="group" aria-label="Số lượng">
      <button type="button" onClick={() => onChange(value - 1)} disabled={value <= 1} aria-label="Bớt 1">
        −
      </button>
      <span aria-live="polite">{value}</span>
      <button type="button" onClick={() => onChange(value + 1)} disabled={value >= MAX_QTY} aria-label="Thêm 1">
        +
      </button>
    </div>
  );
}

/** Cart button in the desktop header, with the number of items. */
export function CartButton() {
  const n = useCartCount();
  return (
    <Link href="/gio-hang" className="jg-cartbtn" aria-label={n ? `Giỏ hàng, ${n} sản phẩm` : 'Giỏ hàng'}>
      <BagIcon size={26} />
      {n > 0 && <span className="jg-cartbadge">{n > 99 ? '99+' : n}</span>}
    </Link>
  );
}

/** "Giỏ hàng" tab in the mobile bottom navigation. */
export function CartNavLink() {
  const n = useCartCount();
  const on = usePathname() === '/gio-hang';
  return (
    <Link href="/gio-hang" className={'jg-cartnav' + (on ? ' on' : '')} aria-current={on ? 'page' : undefined}>
      {on && <span className="jg-cartnav-bar" aria-hidden="true" />}
      <span style={{ position: 'relative', display: 'flex' }}>
        <BagIcon size={22} />
        {n > 0 && <span className="jg-cartbadge">{n > 99 ? '99+' : n}</span>}
      </span>
      Giỏ hàng
    </Link>
  );
}
