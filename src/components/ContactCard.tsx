/* Liên hệ info card. Cards with a link get an arrow badge, an orange action line and a hover lift,
   so people can tell they can be tapped; the opening-hours card is plain info. */
import type { ReactNode } from 'react';

export type ContactItem = {
  icon: 'pin' | 'phone' | 'chat' | 'clock';
  k: string;
  v: string;
  sub: string;
  cta?: string;
  href?: string;
  target?: string;
  oneLine?: boolean;
};

const ICONS: Record<ContactItem['icon'], ReactNode> = {
  pin: (
    <>
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />,
  chat: <path d="M21 12a8.5 8.5 0 0 1-12.4 7.5L3 21l1.6-5A8.5 8.5 0 1 1 21 12z" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
};

const Icon = ({ name, size }: { name: ContactItem['icon']; size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {ICONS[name]}
  </svg>
);
const Arrow = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

export default function ContactCard({ c, mob = false }: { c: ContactItem; mob?: boolean }) {
  const inner = (
    <>
      <span className="jg-cc-top">
        <span className="jg-cc-ic">
          <Icon name={c.icon} size={mob ? 18 : 20} />
        </span>
        {c.href && (
          <span className="jg-cc-go" aria-hidden="true">
            <Arrow size={mob ? 14 : 16} />
          </span>
        )}
      </span>
      <span className="jg-cc-txt">
        <span className="jg-cc-k">{c.k}</span>
        <strong className={'jg-d' + (c.oneLine && !mob ? ' jg-cc-one' : '')}>{c.v}</strong>
        <span className="jg-cc-sub">{c.sub}</span>
      </span>
      {c.cta && <span className="jg-cc-cta">{c.cta} →</span>}
    </>
  );
  const cls = 'jg-cc' + (mob ? ' jg-cc-m' : '');
  return c.href ? (
    <a className={cls + ' jg-cc-link'} href={c.href} target={c.target} rel="noopener">
      {inner}
    </a>
  ) : (
    <div className={cls + ' jg-cc-info'}>{inner}</div>
  );
}
