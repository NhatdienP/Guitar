/* Photo card on the Liên hệ page: the shop's guitar wall with a short invitation (contact details are in the cards beside it). */
export default function VisitCard({ mob = false }: { mob?: boolean }) {
  return (
    <div className={'jg-visit' + (mob ? ' jg-visit-m' : '')}>
      <img src="/images/shop-tuong-dan.jpg" alt="Tường đàn trong shop J.guitar" />
      <span className="jg-visit-shade" aria-hidden="true" />
      <div className="jg-visit-body">
        <strong className="jg-d">Cứ đến, cứ đàn thử.</strong>
        <p>Đàn treo sẵn trên tường, cứ lấy xuống chơi thoải mái. Ưng cây nào, kỹ thuật viên setup theo tay bạn ngay tại chỗ.</p>
      </div>
    </div>
  );
}
