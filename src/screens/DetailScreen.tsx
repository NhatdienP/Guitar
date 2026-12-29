'use client';

import { useEffect, useState, type MouseEvent } from 'react';
import Link from 'next/link';
import ChiTietView from '@/views/web/ChiTietView';
import MChiTietView from '@/views/mob/MChiTietView';
import { QtyStepper } from '@/components/CartBits';
import { cart } from '@/lib/cart';
import { flyToCart } from '@/lib/flyToCart';
import { track } from '@/lib/pixel';
import { maxQty, type Product } from '@/lib/data';

const TRUST = [
  { t: 'Giao toàn quốc', d: 'Kiểm tra trước khi nhận' },
  { t: 'Trả tiền khi nhận', d: 'COD hoặc tại shop' },
  { t: 'Setup miễn phí', d: 'Chỉnh action, thay dây' },
  { t: 'Bảo hành 12 tháng', d: '1 đổi 1 trong 7 ngày' },
];

/** Product page: quantity and "Thêm vào giỏ" (checkout happens on /gio-hang). */
function useDetail(p: Product, products: Product[], onAdded: (n: number) => void) {
  const [qty, setQty] = useState(1);
  const max = maxQty(p);
  const soldOut = max === 0;
  const clampQty = (n: number) => setQty(Math.max(1, Math.min(max, n)));

  return {
    yes: true,
    p,
    typeUp: p.type.toUpperCase(),
    hasPoints: p.points.length > 0,
    hasSpecs: p.specs.length > 0,
    noSpecs: p.specs.length === 0,
    yt: p.video,
    hasVideo: !!p.video,
    trust: TRUST,
    soldOut,
    addLabel: soldOut ? 'Hết hàng' : 'Thêm vào giỏ',
    qtyEl: soldOut ? (
      <span className="jg-stock jg-stock-out">Tạm hết hàng · nhắn Zalo để được báo khi có lại</span>
    ) : (
      <span className="jg-stock-row">
        <QtyStepper value={Math.min(qty, max)} onChange={clampQty} max={max} />
        {p.stock != null && <span className="jg-stock">Còn {p.stock} cây</span>}
      </span>
    ),
    // The guitar photo flies from the button into the cart icon; the count goes up when it lands.
    addToCart: (e: MouseEvent<HTMLElement>) => {
      if (soldOut) return;
      const n = Math.min(qty, max);
      flyToCart(e.currentTarget, p.img).then(() => {
        const put = cart.add(p.id, n, max);
        if (put > 0) track('AddToCart', p.price * put);
        onAdded(n);
      });
    },
    // Same type first, then the rest of the shop, so the row has enough guitars to scroll.
    related: [...products.filter((x) => x.id !== p.id && x.type === p.type), ...products.filter((x) => x.id !== p.id && x.type !== p.type)].slice(0, 12),
  };
}

export default function DetailScreen({ product, products }: { product: Product; products: Product[] }) {
  const [added, setAdded] = useState<{ n: number; key: number } | null>(null);
  const onAdded = (n: number) => setAdded({ n, key: Date.now() });
  useEffect(() => {
    if (!added) return;
    const t = window.setTimeout(() => setAdded(null), 4000);
    return () => window.clearTimeout(t);
  }, [added]);

  const web = useDetail(product, products, onAdded);
  const mob = useDetail(product, products, onAdded);
  return (
    <>
      <div className="v-web">
        <ChiTietView vm={web} />
      </div>
      <div className="v-mob">
        <MChiTietView vm={mob} />
      </div>
      {added && (
        <div key={added.key} className="jg-zl-toast jg-cart-toast" role="status">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 6 9 17l-5-5" />
          </svg>
          Đã thêm {added.n > 1 ? `${added.n} cây ` : ''}vào giỏ hàng.
          <Link href="/gio-hang">Xem giỏ hàng →</Link>
        </div>
      )}
    </>
  );
}
