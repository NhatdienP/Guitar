'use client';

/* Same slider as "Đàn mới về" on the home page: pages of 4 cards, ‹ › buttons and dots. */
import { useState } from 'react';
import Link from 'next/link';
import Card from '@/components/Card';
import type { Product } from '@/lib/data';

const chev = (d: string, size: number, sw: string) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);
const PREV = 'M15 18l-6-6 6-6';
const NEXT = 'M9 18l6-6-6-6';
const TAG = { padding: '7px 14px', border: '1px solid #e2d8c7', borderRadius: '999px', fontFamily: "'Barlow Condensed', sans-serif", fontSize: '14px', fontWeight: 600, letterSpacing: '0.12em', color: '#6b6157' } as const;

export default function RelatedRow({ items, tag, title, mob = false }: { items: Product[]; tag?: string; title: string; mob?: boolean }) {
  const [page, setPage] = useState(0);
  const n = Math.max(1, Math.ceil(items.length / 4));
  const go = (i: number) => setPage(Math.max(0, Math.min(n - 1, i)));
  const pages = [...Array(n).keys()].map((i) => items.slice(i * 4, i * 4 + 4));
  const many = n > 1;

  const track = (
    <div style={{ overflow: 'hidden' }}>
      <div style={{ display: 'flex', transition: `transform ${mob ? '.5s' : '.55s'} cubic-bezier(.2,.7,.2,1)`, transform: `translateX(-${page * 100}%)` }}>
        {pages.map((pg, i) => (
          <div
            key={i}
            className={mob ? undefined : 'jg-4'}
            style={
              mob
                ? { flex: '0 0 100%', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', columnGap: '12px', rowGap: '24px' }
                : { flex: '0 0 100%', display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '24px', boxSizing: 'border-box' }
            }
            aria-hidden={i !== page}
          >
            {pg.map((it) => (
              <Card key={it.id} item={it} compact={mob} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
  const dots = (
    <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: mob ? 0 : '32px' }}>
      {pages.map((_, i) => (
        <button
          key={i}
          type="button"
          onClick={() => go(i)}
          aria-label={'Trang ' + (i + 1)}
          style={{ width: i === page ? (mob ? '24px' : '28px') : '8px', height: '8px', borderRadius: '999px', border: 0, padding: 0, cursor: 'pointer', background: i === page ? '#b0471a' : '#d4c8b4', transition: 'all .3s' }}
        />
      ))}
    </div>
  );

  if (mob) {
    const arrow = (d: string, dis: boolean, f: () => void, label: string) => (
      <button className="jg-arrow" type="button" onClick={f} disabled={dis} aria-label={label} style={{ width: '44px', height: '44px', borderRadius: '999px', border: '1px solid #e2d8c7', background: '#fff', color: '#1c1714', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {chev(d, 16, '2.4')}
      </button>
    );
    return (
      <>
        {tag && <span style={{ ...TAG, alignSelf: 'flex-start' }}>{tag}</span>}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '12px', margin: tag ? '0 0 12px' : '0 0 4px' }}>
          <h2 style={{ margin: 0, fontSize: '24px', lineHeight: 1.12, fontWeight: 700, letterSpacing: '-0.03em' }}>{title}</h2>
          <Link href="/san-pham" className="jg-more" style={{ flex: 'none', color: '#1c1714', fontWeight: 600, fontSize: '14px', textDecoration: 'underline', textUnderlineOffset: '4px', textDecorationThickness: '1.5px' }}>Xem tất cả</Link>
        </div>
        <div style={{ position: 'relative' }}>
          {track}
          {many && (
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '24px' }}>
              {arrow(PREV, page === 0, () => go(page - 1), 'Xem đàn trước')}
              {dots}
              {arrow(NEXT, page >= n - 1, () => go(page + 1), 'Xem đàn tiếp theo')}
            </div>
          )}
        </div>
      </>
    );
  }

  const arrow = (d: string, side: 'left' | 'right', dis: boolean, f: () => void, label: string) => (
    <button className="jg-arrow" type="button" onClick={f} disabled={dis} aria-label={label} style={{ position: 'absolute', [side]: 0, top: '38%', width: '46px', height: '46px', borderRadius: '999px', border: '1px solid #e2d8c7', background: '#fff', color: '#1c1714', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2 }}>
      {chev(d, 18, '2.2')}
    </button>
  );
  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '24px', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '18px' }}>
          {tag && <span style={TAG}>{tag}</span>}
          <h2 style={{ margin: 0, fontSize: '33px', lineHeight: 1.1, fontWeight: 700, letterSpacing: '-0.03em' }}>{title}</h2>
        </div>
        <Link href="/san-pham" className="jg-more" style={{ marginRight: '60px', paddingBottom: '4px', color: '#1c1714', fontWeight: 600, fontSize: '15px', textDecoration: 'underline', textUnderlineOffset: '5px', textDecorationThickness: '1.5px' }}>Xem tất cả</Link>
      </div>
      <div style={{ position: 'relative', padding: '0 60px' }}>
        {many && arrow(PREV, 'left', page === 0, () => go(page - 1), 'Xem đàn trước')}
        {many && arrow(NEXT, 'right', page >= n - 1, () => go(page + 1), 'Xem đàn tiếp theo')}
        {track}
        {many && dots}
      </div>
    </>
  );
}
