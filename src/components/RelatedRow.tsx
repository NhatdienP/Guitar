'use client';

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import Card from '@/components/Card';
import type { Product } from '@/lib/data';

const Arrow = ({ dir }: { dir: 'prev' | 'next' }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={dir === 'prev' ? 'M15 18l-6-6 6-6' : 'M9 18l6-6-6-6'} />
  </svg>
);

/**
 * "Có thể bạn cũng thích": a horizontal row of cards that scrolls sideways
 * (swipe / trackpad, or the ‹ › buttons next to `action`).
 */
export default function RelatedRow({ items, head, action, compact = false }: { items: Product[]; head: ReactNode; action?: ReactNode; compact?: boolean }) {
  const track = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: true });

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft <= 2, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2 });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [update, items.length]);

  const step = (d: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const w = card ? card.offsetWidth + gap : el.clientWidth;
    // Move by the cards that fit on screen, at least one.
    const n = Math.max(1, Math.floor((el.clientWidth + gap) / w));
    el.scrollBy({ left: d * n * w, behavior: 'smooth' });
  };

  const scrolls = !(edge.start && edge.end);

  return (
    <>
      <div className="jg-rel-head">
        {head}
        <div className="jg-rel-tools">
          {scrolls && (
            <div className="jg-rel-btns">
              <button type="button" onClick={() => step(-1)} disabled={edge.start} aria-label="Xem đàn trước">
                <Arrow dir="prev" />
              </button>
              <button type="button" onClick={() => step(1)} disabled={edge.end} aria-label="Xem đàn tiếp theo">
                <Arrow dir="next" />
              </button>
            </div>
          )}
          {action}
        </div>
      </div>
      <div ref={track} className={'jg-rel-track' + (compact ? ' jg-rel-sm' : '')} onScroll={update}>
        {items.map((it) => (
          <div key={it.id} className="jg-rel-item">
            <Card item={it} compact={compact} />
          </div>
        ))}
      </div>
    </>
  );
}
