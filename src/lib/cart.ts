'use client';

import { useSyncExternalStore } from 'react';

/**
 * Shopping cart, kept in the visitor's browser (localStorage), shared by every tab of the site.
 * Only product ids and quantities are stored; titles and prices always come from the Sheet.
 */
export type CartLine = { id: string; qty: number };

export const MAX_QTY = 10;
const KEY = 'jg-cart';
const EMPTY: CartLine[] = [];

let lines: CartLine[] | null = null;
const listeners = new Set<() => void>();

const clamp = (n: number) => Math.max(1, Math.min(MAX_QTY, Math.floor(n) || 1));

function read(): CartLine[] {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '[]');
    if (!Array.isArray(raw)) return [];
    return raw
      .filter((l) => l && typeof l.id === 'string' && l.id)
      .map((l) => ({ id: l.id as string, qty: clamp(Number(l.qty)) }));
  } catch {
    return [];
  }
}

function get(): CartLine[] {
  if (lines === null) lines = typeof window === 'undefined' ? EMPTY : read();
  return lines;
}

function save(next: CartLine[]) {
  lines = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {}
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  // Keep tabs in sync.
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY) return;
    lines = read();
    cb();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener('storage', onStorage);
  };
}

export const cart = {
  add(id: string, qty = 1) {
    const cur = get();
    const found = cur.find((l) => l.id === id);
    save(found ? cur.map((l) => (l.id === id ? { id, qty: clamp(l.qty + qty) } : l)) : [...cur, { id, qty: clamp(qty) }]);
  },
  setQty(id: string, qty: number) {
    save(get().map((l) => (l.id === id ? { id, qty: clamp(qty) } : l)));
  },
  remove(id: string) {
    save(get().filter((l) => l.id !== id));
  },
  /** Drop ids that are no longer in the Sheet. */
  keepOnly(ids: Set<string>) {
    const cur = get();
    if (cur.some((l) => !ids.has(l.id))) save(cur.filter((l) => ids.has(l.id)));
  },
  clear() {
    save([]);
  },
};

/** Cart lines; empty during server render and the first client render (no hydration mismatch). */
export function useCart(): CartLine[] {
  return useSyncExternalStore(subscribe, get, () => EMPTY);
}

export function useCartCount(): number {
  return useCart().reduce((n, l) => n + l.qty, 0);
}
