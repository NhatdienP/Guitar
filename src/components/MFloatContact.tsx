'use client';

import { useEffect, useRef, useState, type PointerEvent as RPointerEvent } from 'react';
import { createPortal } from 'react-dom';

/**
 * Phones: round hotline + Zalo buttons stacked in a column, floating over the page
 * (bottom-right at first). The visitor can drag them anywhere; on release they stick to the
 * nearest left/right edge, stay above the bottom navigation and below the header.
 * The spot is remembered in this browser.
 */
const SIZE = 52; // button diameter
const GAP = 10;
const EDGE = 12; // distance from the screen edge
const H = SIZE * 2 + GAP; // height of the column
const KEY = 'jg-float-contact';

type Pos = { side: 'left' | 'right'; y: number }; // y = top of the column, in px

function limits() {
  const nav = document.querySelector<HTMLElement>('.v-mob nav[aria-label="Thanh điều hướng dưới"]');
  const navTop = nav && nav.offsetParent !== null ? nav.getBoundingClientRect().top : window.innerHeight;
  const hdr = document.querySelector<HTMLElement>('.v-mob .jg-mh');
  const hdrBottom = hdr && hdr.offsetParent !== null ? Math.max(0, hdr.getBoundingClientRect().bottom) : 0;
  const min = hdrBottom + EDGE;
  const max = Math.max(min, Math.min(window.innerHeight, navTop) - H - EDGE);
  return { min, max };
}

const clampY = (y: number) => {
  const { min, max } = limits();
  return Math.min(max, Math.max(min, y));
};

export default function MFloatContact() {
  const [mounted, setMounted] = useState(false);
  const [pos, setPos] = useState<Pos | null>(null);
  const [drag, setDrag] = useState<{ x: number; y: number } | null>(null);
  const start = useRef<{ px: number; py: number; x: number; y: number; moved: boolean } | null>(null);
  const moved = useRef(false);
  const box = useRef<HTMLDivElement>(null);

  // First position: saved spot, or bottom-right just above the bottom navigation.
  useEffect(() => {
    setMounted(true);
    let saved: Pos | null = null;
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (raw && (raw.side === 'left' || raw.side === 'right') && typeof raw.y === 'number') saved = raw;
    } catch {}
    const place = () => setPos((p) => {
      const base = p ?? saved ?? { side: 'right' as const, y: Infinity };
      return { side: base.side, y: clampY(base.y) };
    });
    place();
    // Re-check after layout settles and when the screen size changes (rotation, URL bar).
    const t = window.setTimeout(place, 400);
    window.addEventListener('resize', place);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('resize', place);
    };
  }, []);

  const down = (e: RPointerEvent<HTMLDivElement>) => {
    if (!pos || !box.current) return;
    const r = box.current.getBoundingClientRect();
    start.current = { px: e.clientX, py: e.clientY, x: r.left, y: r.top, moved: false };
    moved.current = false;
    box.current.setPointerCapture(e.pointerId);
  };

  const move = (e: RPointerEvent<HTMLDivElement>) => {
    const s = start.current;
    if (!s) return;
    const dx = e.clientX - s.px;
    const dy = e.clientY - s.py;
    if (!s.moved && Math.hypot(dx, dy) < 6) return;
    s.moved = true;
    moved.current = true;
    const x = Math.min(window.innerWidth - SIZE - EDGE, Math.max(EDGE, s.x + dx));
    setDrag({ x, y: clampY(s.y + dy) });
  };

  const up = () => {
    const s = start.current;
    start.current = null;
    if (!s || !s.moved || !drag) {
      setDrag(null);
      return;
    }
    const next: Pos = { side: drag.x + SIZE / 2 < window.innerWidth / 2 ? 'left' : 'right', y: drag.y };
    setPos(next);
    setDrag(null);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {}
  };

  if (!mounted || !pos) return null;

  const style: React.CSSProperties = drag
    ? { left: drag.x, top: drag.y, transition: 'none' }
    : {
        top: pos.y,
        left: pos.side === 'left' ? EDGE : `calc(100% - ${SIZE + EDGE}px)`,
        transition: 'left .25s ease, top .25s ease',
      };

  return createPortal(
    <div
      ref={box}
      className="jg-fc"
      style={style}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      // A drag must not also open the link under the finger.
      onClickCapture={(e) => {
        if (moved.current) {
          e.preventDefault();
          e.stopPropagation();
          moved.current = false;
        }
      }}
    >
      <a href="tel:0834777123" aria-label="Gọi hotline 0834 777 123" className="jg-fc-btn jg-fc-call" draggable={false}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" /></svg>
      </a>
      <a href="https://zalo.me/0834777123" target="_blank" rel="noopener" aria-label="Chat Zalo" className="jg-fc-btn jg-fc-zalo" draggable={false}>
        Zalo
      </a>
    </div>,
    document.body,
  );
}
