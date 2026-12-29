import type { Metadata, Viewport } from 'next';
import './globals.css';
import './prototype.css';
import ZaloBridge from '@/components/ZaloBridge';

export const metadata: Metadata = {
  metadataBase: new URL('https://jguitar.vn'),
  title: { default: 'J.guitar – Đàn Guitar Nhật Bãi Tuyển Chọn', template: '%s · J.guitar' },
  description:
    'Shop guitar nội địa Nhật tại Sài Gòn từ 2020. Đàn acoustic, classic tuyển chọn, setup miễn phí, bảo hành 12 tháng, thanh toán khi nhận hàng.',
};

export const viewport: Viewport = {
  themeColor: '#fbf8f2',
  // Let the page reach under the phone's bottom bar / home indicator, so the bottom navigation
  // (padded by env(safe-area-inset-bottom)) colours that strip too.
  viewportFit: 'cover',
};

// Cluega website pixel (staging), as given by Cluega: loads pixel.js and sends the page view.
const CLUEGA_PIXEL = `!function(w,d){var c=w.cluega=w.cluega||[];if(c.load)return;["load","page","track","identify"].forEach(function(m){c[m]=function(){c.push([m].concat([].slice.call(arguments)))}});var s=d.createElement("script");s.async=true;s.src="https://cdp-stg-dsp.cluega.com/api/v1/public/pixel/pixel.js";d.head.appendChild(s)}(window,document);
cluega.load("CL663LGLALBN5RX5BHY7V7D65VHF");
cluega.page();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Be+Vietnam+Pro:wght@400;500;600;700;800&family=Barlow+Condensed:wght@500;600;700&display=swap"
        />
        <script dangerouslySetInnerHTML={{ __html: CLUEGA_PIXEL }} />
      </head>
      <body>
        {children}
        <ZaloBridge />
      </body>
    </html>
  );
}
