/* Photo card on the Liên hệ page: the shop's guitar wall with a short invitation (contact details are in the cards beside it). */
export default function VisitCard({ mob = false }: { mob?: boolean }) {
  return (
    <div className={'jg-visit' + (mob ? ' jg-visit-m' : '')}>
      <img src="/images/shop-tuong-dan.jpg" alt="Tường đàn trong shop J.guitar" />
      <span className="jg-visit-shade" aria-hidden="true" />
      <div className="jg-visit-body">
        <span className="jg-visit-bar" aria-hidden="true" />
        <p className="jg-d">
          <span className="jg-visit-l1">Ghé cửa hàng, trải nghiệm</span>
          <br />
          và tìm cây đàn mang <em>chất âm của riêng bạn.</em>
        </p>
      </div>
    </div>
  );
}
