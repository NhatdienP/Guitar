'use client';

import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';

/**
 * Select field whose list opens right below the field (the browser's own menu on macOS
 * covers the field instead). Looks like a `.jg-in` input; empty value shows `placeholder`.
 */
export default function Dropdown({
  value, options, onChange, placeholder = 'Chọn…', labelledBy,
}: { value: string; options: string[]; onChange: (v: string) => void; placeholder?: string; labelledBy?: string }) {
  const [open, setOpen] = useState(false);
  const [hi, setHi] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', close);
    return () => document.removeEventListener('pointerdown', close);
  }, [open]);

  const show = () => {
    setHi(Math.max(0, options.indexOf(value)));
    setOpen(true);
  };
  const pick = (v: string) => {
    onChange(v);
    setOpen(false);
    btn.current?.focus();
  };

  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!open) return show();
      const d = e.key === 'ArrowDown' ? 1 : -1;
      setHi((h) => (h + d + options.length) % options.length);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (open) pick(options[hi]);
      else show();
    } else if (e.key === 'Escape' && open) {
      e.preventDefault();
      setOpen(false);
    } else if (e.key === 'Tab') {
      setOpen(false);
    }
  };

  return (
    <div ref={box} className="jg-dd">
      <button
        ref={btn}
        type="button"
        className={'jg-in jg-dd-btn' + (value ? '' : ' jg-empty') + (open ? ' open' : '')}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={id}
        aria-labelledby={labelledBy}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKey}
      >
        {value || placeholder}
      </button>
      {open && (
        <ul id={id} role="listbox" className="jg-dd-list" aria-labelledby={labelledBy}>
          {options.map((o, i) => (
            <li
              key={o}
              role="option"
              aria-selected={o === value}
              className={(i === hi ? 'hi' : '') + (o === value ? ' on' : '')}
              onPointerEnter={() => setHi(i)}
              onClick={() => pick(o)}
            >
              {o}
              {o === value && (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
