/* Auto-generated from the J.guitar prototype (MFooter.dc.html). */
/* eslint-disable @next/next/no-img-element */
import { Fragment } from 'react';
import Link from 'next/link';
import SocialLinks from '@/components/SocialLinks';

export default function MFooterView({ vm }: { vm: any }) {
  return (
<>
<footer style={{ background: "#2a1e18", color: "#f4eee3", fontFamily: "'Be Vietnam Pro', sans-serif", padding: "52px 20px 32px", display: "flex", flexDirection: "column", gap: "32px" }}>
<Link href="/" aria-label="J.guitar – Trang chủ" style={{ alignSelf: "flex-start", display: "block" }}><img src="/images/5cac1cd4a07fc3a45c150383698de507.png" alt="J.guitar" style={{ width: "160px", height: "auto", display: "block" }} /></Link>
<h2 style={{ margin: "0", fontSize: "23px", lineHeight: "1.22", fontWeight: "700", letterSpacing: "-0.03em" }}>Tìm cây đàn của bạn, chúng tôi lo phần còn lại.</h2>
<SocialLinks />
<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "28px 16px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
<strong style={{ fontSize: "15px", color: "#fff" }}>Cửa hàng</strong>
<Link href="/" style={{ color: "#c2b2a1", textDecoration: "none", fontSize: "15px" }}>Trang chủ</Link>
<Link href="/san-pham" style={{ color: "#c2b2a1", textDecoration: "none", fontSize: "15px" }}>Sản phẩm</Link>
<Link href="/gioi-thieu" style={{ color: "#c2b2a1", textDecoration: "none", fontSize: "15px" }}>Giới thiệu</Link>
<Link href="/lien-he" style={{ color: "#c2b2a1", textDecoration: "none", fontSize: "15px" }}>Liên hệ</Link>
</div>
<div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
<strong style={{ fontSize: "15px", color: "#fff" }}>Shop</strong>
<a href="https://maps.app.goo.gl/7j8eoVuhq3MCX4qh8" target="_blank" rel="noopener" style={{ display: "flex", alignItems: "flex-start", gap: "10px", color: "#c2b2a1", fontSize: "15px", lineHeight: "1.45", textDecoration: "none" }}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#e08a5a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none", marginTop: "2px" }}><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg><span>720/98/10E Lạc Long Quân, Phường Tân Hòa, TP. Hồ Chí Minh</span></a>
<span style={{ display: "flex", alignItems: "flex-start", gap: "10px", color: "#c2b2a1", fontSize: "15px", lineHeight: "1.45", textDecoration: "none" }}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#e08a5a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none", marginTop: "2px" }}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg><span>9:00 – 21:00, Thứ 2 – Chủ Nhật</span></span>
<a href="tel:0834777123" style={{ display: "flex", alignItems: "flex-start", gap: "10px", color: "#c2b2a1", fontSize: "15px", lineHeight: "1.45", textDecoration: "none" }}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#e08a5a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none", marginTop: "2px" }}><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" /></svg><span>0834 777 123</span></a>
</div>
</div>
<div style={{ paddingTop: "22px", borderTop: "1px solid #4a3a30", color: "#a8988a", fontSize: "12px", lineHeight: "1.6", display: "flex", flexDirection: "column", gap: "6px" }}>
<span>© 2026 J.Guitar. Bảo lưu mọi quyền.</span>
<span>Thanh toán khi nhận hàng · Giao toàn quốc · Ảnh: Pexels</span>
</div>
</footer>
</>
  );
}
