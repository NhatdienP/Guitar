/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import type { Product } from '@/lib/data';

type Props = { item: Product; compact?: boolean; onPick?: unknown };

/** Product card: 3:4 photo, type tag, title, short description, price. */
export default function Card({ item, compact = false }: Props) {
  const c = compact;
  return (
    <Link
      className="jg-card"
      href={`/san-pham/${item.id}`}
      style={{ display: 'flex', flexDirection: 'column', gap: 12, textDecoration: 'none', color: '#1c1714', fontFamily: "'Be Vietnam Pro', sans-serif", minWidth: 0 }}
    >
      <div style={{ position: 'relative', aspectRatio: '3 / 4', borderRadius: 20, overflow: 'hidden', background: '#e9dfcf' }}>
        <img src={item.img} alt={item.title} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
        <span
          style={{
            position: 'absolute', top: 14, left: 14, padding: '6px 12px', borderRadius: 999, background: 'rgba(251,248,242,0.92)',
            fontFamily: "'Barlow Condensed', sans-serif", fontSize: c ? 11 : 12, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase',
          }}
        >
          {item.type}
        </span>
        {item.discount > 0 && (
          <span className="jg-sale-tag" style={{ fontSize: c ? 12 : 13 }}>
            -{item.discount}%
          </span>
        )}
        {item.stock === 0 && <span className="jg-card-out">Hết hàng</span>}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4, padding: '0 4px' }}>
        <div style={{ fontFamily: "'Bricolage Grotesque', 'Be Vietnam Pro', sans-serif", fontSize: c ? 14 : 16, fontWeight: 600, letterSpacing: '-0.01em', lineHeight: 1.25 }}>
          {item.title}
        </div>
        <div title={item.short} style={{ fontSize: c ? 12 : 13, color: '#6b6157', lineHeight: 1.45, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', minWidth: 0 }}>{item.short}</div>
        {item.oldPrice ? (
          <div className="jg-price jg-price-card" style={{ marginTop: 2 }}>
            <span className="jg-price-now" style={{ fontSize: c ? 14 : 15 }}>{item.priceText}</span>
            <s className="jg-price-old" style={{ fontSize: c ? 12 : 13 }}>{item.oldPriceText}</s>
          </div>
        ) : (
          <div style={{ fontSize: c ? 14 : 15, fontWeight: 800, marginTop: 2, color: '#b0471a', fontVariantNumeric: 'tabular-nums' }}>{item.priceText}</div>
        )}
      </div>
    </Link>
  );
}
