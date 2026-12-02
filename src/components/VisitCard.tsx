/* "Ghé thử đàn" photo card on the Liên hệ page: shop photo, opening hours, address, directions. */
const MAP = 'https://maps.app.goo.gl/7j8eoVuhq3MCX4qh8';

const Pin = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);
const Check = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);
const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

export default function VisitCard({ mob = false }: { mob?: boolean }) {
  return (
    <div className={'jg-visit' + (mob ? ' jg-visit-m' : '')}>
      <img src="/images/shop-tuong-dan.jpg" alt="Tường đàn trong shop J.guitar" />
      <span className="jg-visit-shade" aria-hidden="true" />
      <span className="jg-visit-open">
        <i aria-hidden="true" />
        Mở cửa mỗi ngày · 9:00 – 21:00
      </span>
      <div className="jg-visit-body">
        <strong className="jg-d">
          Ghé thử đàn,
          <br />
          miễn phí và không ép mua.
        </strong>
        <ul>
          <li>
            <Check />
            Thử bao nhiêu cây tuỳ thích
          </li>
          <li>
            <Check />
            Setup đàn theo tay bạn tại chỗ
          </li>
        </ul>
        <div className="jg-visit-foot">
          <span className="jg-visit-addr">
            <Pin />
            720/98/10E Lạc Long Quân, P. Tân Hòa
          </span>
          <a className="jg-btn" href={MAP} target="_blank" rel="noopener">
            Chỉ đường
            <Arrow />
          </a>
        </div>
      </div>
    </div>
  );
}
