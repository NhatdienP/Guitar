/* Auto-generated from the J.guitar prototype (Footer.dc.html). */
/* eslint-disable @next/next/no-img-element */
import { Fragment } from 'react';
import Link from 'next/link';
import SocialLinks from '@/components/SocialLinks';

export default function FooterView({ vm }: { vm: any }) {
  return (
<>
<footer style={{ background: "#2a1e18", color: "#f4eee3", fontFamily: "'Be Vietnam Pro', sans-serif", padding: "64px 24px 32px" }}>
<div style={{ maxWidth: "1280px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "48px" }}>
<div className="jg-fg" style={{ display: "grid", gridTemplateColumns: "minmax(0, 2fr) repeat(2, minmax(0, 1fr))", gap: "40px", alignItems: "start" }}>
<div className="jg-fb" style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "360px" }}>
<Link href="/" aria-label="J.guitar – Trang chủ" style={{ alignSelf: "flex-start", display: "block" }}><img src="/images/5cac1cd4a07fc3a45c150383698de507.png" alt="J.guitar – Chuyên guitar nội địa Nhật" style={{ width: "168px", height: "auto", display: "block" }} /></Link>
<p className="jg-d" style={{ margin: "0", fontSize: "22px", lineHeight: "1.3", fontWeight: "700", letterSpacing: "-0.02em" }}>Tìm cây đàn của bạn, chúng tôi lo phần còn lại.</p>
<SocialLinks />
</div>
<nav aria-label="Cửa hàng" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
<h3 className="jg-fh">Cửa hàng</h3>
<Link className="jg-fl" href="/">Trang chủ</Link>
<Link className="jg-fl" href="/san-pham">Sản phẩm</Link>
<Link className="jg-fl" href="/gioi-thieu">Giới thiệu</Link>
<Link className="jg-fl" href="/lien-he">Liên hệ</Link>
</nav>
<div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
<h3 className="jg-fh">Shop</h3>
<a href="https://maps.app.goo.gl/7j8eoVuhq3MCX4qh8" target="_blank" rel="noopener" className="jg-fl" style={{ display: "flex", alignItems: "flex-start", gap: "10px", color: "#c2b2a1", fontSize: "15px", lineHeight: "1.45", textDecoration: "none" }}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#e08a5a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none", marginTop: "2px" }}><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg><span>720/98/10E Lạc Long Quân, Phường Tân Hòa, TP. Hồ Chí Minh</span></a>
<span style={{ display: "flex", alignItems: "flex-start", gap: "10px", color: "#c2b2a1", fontSize: "15px", lineHeight: "1.45", textDecoration: "none" }}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#e08a5a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none", marginTop: "2px" }}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg><span>9:00 – 21:00, Thứ 2 – Chủ Nhật</span></span>
<a className="jg-fl" href="tel:0834777123" style={{ display: "flex", alignItems: "flex-start", gap: "10px", fontSize: "15px", lineHeight: "1.45", color: "#f4eee3", fontWeight: "600", textDecoration: "none" }}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#e08a5a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none", marginTop: "2px" }}><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" /></svg><span>0834 777 123</span></a>
</div>
</div>
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px", paddingTop: "24px", borderTop: "1px solid #4a3a30", color: "#a8988a", fontSize: "13px" }}>
<span>© 2026 J.Guitar. Bảo lưu mọi quyền.</span>
<span>Thanh toán khi nhận hàng · Giao toàn quốc · Ảnh: Pexels</span>
</div>
</div>
</footer>
</>
  );
}
