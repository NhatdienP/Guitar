/* Facebook / Zalo / YouTube icons in the footer. An empty link shows the icon without making it clickable. */
import type { ReactNode } from 'react';
import { ZALO } from '@/lib/data';

export const FACEBOOK = 'https://www.facebook.com/share/1Cs6nktREK/';
export const YOUTUBE = 'https://www.youtube.com/@ShopJ-guitar';

const ITEMS: { name: string; href: string; icon: ReactNode }[] = [
  {
    name: 'Facebook',
    href: FACEBOOK,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H8v3h2.5V21h3z" />
      </svg>
    ),
  },
  {
    name: 'Zalo',
    href: ZALO,
    icon: <span style={{ fontSize: '11.5px', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1 }}>Zalo</span>,
  },
  {
    name: 'YouTube',
    href: YOUTUBE,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3L10 15z" />
      </svg>
    ),
  },
];

export default function SocialLinks() {
  return (
    <div className="jg-social">
      {ITEMS.map((it) =>
        it.href ? (
          <a key={it.name} href={it.href} target="_blank" rel="noopener" aria-label={it.name} title={it.name}>
            {it.icon}
          </a>
        ) : (
          <span key={it.name} aria-label={it.name + ' (sắp có)'} title={it.name + ' (sắp có)'}>
            {it.icon}
          </span>
        ),
      )}
    </div>
  );
}
