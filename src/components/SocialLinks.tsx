/* eslint-disable @next/next/no-img-element */
/* Facebook / Zalo / YouTube logos in the footer, each opening that page in a new tab. */
import { ZALO } from '@/lib/data';

export const FACEBOOK = 'https://www.facebook.com/share/1Cs6nktREK/';
export const YOUTUBE = 'https://www.youtube.com/@ShopJ-guitar';

const ITEMS = [
  { name: 'Facebook', href: FACEBOOK, src: '/images/social/facebook.svg' },
  { name: 'Zalo', href: ZALO, src: '/images/social/zalo.svg' },
  { name: 'YouTube', href: YOUTUBE, src: '/images/social/youtube.png' },
];

export default function SocialLinks() {
  return (
    <div className="jg-social">
      {ITEMS.map((it) => (
        <a key={it.name} href={it.href} target="_blank" rel="noopener" aria-label={it.name} title={it.name}>
          <img src={it.src} alt="" />
        </a>
      ))}
    </div>
  );
}
