/* Auto-generated from the J.guitar prototype (ChiTiet.dc.html). */
/* eslint-disable @next/next/no-img-element */
import { Fragment } from 'react';
import Gallery from '@/components/Gallery';
import Link from 'next/link';
import RelatedRow from '@/components/RelatedRow';
import Footer from '@/components/Footer';
import Header from '@/components/Header';

export default function ChiTietView({ vm }: { vm: any }) {
  return (
<>
<div id="top" style={{ fontFamily: "'Be Vietnam Pro', sans-serif", color: "#1c1714", background: "#f4eee3", minWidth: "0", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
<div style={{ display: "block", position: "sticky", top: "0", zIndex: "60" }}><Header go={vm.go} active="sp" /></div>
<section style={{ padding: "16px 24px 96px" }}>
<div style={{ maxWidth: "1280px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "24px" }}>
<nav aria-label="Breadcrumb" style={{ fontSize: "13px", color: "#74695d" }}><Link href="/" style={{ color: "#74695d", textDecoration: "none" }}>Trang chủ</Link> / <Link href="/san-pham" style={{ color: "#74695d", textDecoration: "none" }}>Sản phẩm</Link> / <span style={{ color: "#1c1714" }}>{vm.p.title}</span></nav>
<div className="jg-2col" style={{ display: "grid", gridTemplateColumns: "minmax(0, 0.9fr) minmax(0, 1fr)", gap: "56px", alignItems: "start" }}>
<Gallery images={vm.p.imgs} title={vm.p.title} variant="web" radius={24} />
<div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "16px", paddingTop: "4px" }}>
<span style={{ padding: "6px 14px", borderRadius: "999px", background: "#fbe9dd", color: "#8a3612", fontFamily: "'Barlow Condensed', sans-serif", fontSize: "14px", fontWeight: "600", letterSpacing: "0.1em" }}>{vm.typeUp}</span>
<h1 style={{ margin: "0", fontSize: "40px", lineHeight: "1.05", fontWeight: "800", letterSpacing: "-0.035em" }}>{vm.p.title}</h1>
<div style={{ display: "flex", alignItems: "baseline", flexWrap: "wrap", gap: "14px" }}>
<span style={{ fontSize: "27px", fontWeight: "800", color: "#b0471a", letterSpacing: "-0.03em" }}>{vm.p.priceText}</span>
{vm.p.oldPrice ? (<>
<s className="jg-price-old" style={{ fontSize: "18px" }}>{vm.p.oldPriceText}</s>
<span className="jg-sale-pill">-{vm.p.discount}%</span>
</>) : null}
</div>
<p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#6b6157" }}>{vm.p.short}</p>
{(vm.hasPoints) && (<>
<ul style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", gap: "8px 22px", flexWrap: "wrap" }}>
{(vm.p.points || []).map((pt: any, _i1: number) => (<Fragment key={_i1}>
<li style={{ display: "flex", alignItems: "center", gap: "7px", fontSize: "14px", fontWeight: "500", color: "#4a4038" }}><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none", color: "#b0471a" }}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{pt}</li>
</Fragment>))}
</ul>
</>)}
<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", width: "100%" }}>
<button type="button" className="jg-btn" onClick={vm.addToCart} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", padding: "14px", border: "0", borderRadius: "999px", background: "#b0471a", color: "#fff", font: "inherit", fontWeight: "600", fontSize: "15px", textAlign: "center", cursor: "pointer", boxShadow: "0 10px 24px rgba(176,71,26,0.3)" }}><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2.5 4h2.2l2.4 10.3a1 1 0 0 0 1 .7h9.2a1 1 0 0 0 1-.7L20.5 7.5H6" /><circle cx="9.5" cy="19" r="1.5" /><circle cx="16.5" cy="19" r="1.5" /></svg>Thêm vào giỏ</button>
<a className="jg-btn" href="https://zalo.me/0834777123" data-zalo-ask={vm.p.title} target="_blank" rel="noopener" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", padding: "13px", borderRadius: "999px", background: "#fbf8f2", border: "1px solid #e2d8c7", color: "#1c1714", fontWeight: "600", fontSize: "15px", textAlign: "center", textDecoration: "none" }}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12a8.5 8.5 0 0 1-12.4 7.5L3 21l1.6-5A8.5 8.5 0 1 1 21 12z" /></svg>Hỏi qua Zalo</a>
{vm.hasVideo && (
<a className="jg-btn" href={vm.yt} target="_blank" rel="noopener" style={{ gridColumn: "1 / -1", display: "flex", alignItems: "center", justifyContent: "center", gap: "12px", width: "100%", boxSizing: "border-box", padding: "9px 18px", borderRadius: "999px", background: "#1c1714", color: "#fff", fontWeight: "600", fontSize: "15px", textDecoration: "none", boxShadow: "0 10px 24px rgba(28,23,20,0.22)" }}>
<span style={{ width: "32px", height: "32px", borderRadius: "999px", background: "#ff0033", display: "flex", alignItems: "center", justifyContent: "center" }} aria-hidden="true"><svg width="12" height="12" viewBox="0 0 24 24" fill="#fff"><path d="M6 4l14 8-14 8z" /></svg></span>Xem video</a>
)}
</div>
<div style={{ display: "flex", alignItems: "center", gap: "14px", marginTop: "4px" }}>
<span style={{ fontSize: "14px", fontWeight: "600", color: "#6b6157" }}>Số lượng</span>
{vm.qtyEl}
</div>
<span style={{ fontSize: "13px", color: "#74695d" }}>Không cần thanh toán online · Shop gọi xác nhận đơn hàng</span>
<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px 24px", width: "100%", boxSizing: "border-box", padding: "18px 20px", background: "#fbf8f2", border: "1px solid #e2d8c7", borderRadius: "18px", marginTop: "4px" }}>
{(vm.trust || []).map((t: any, _i2: number) => (<Fragment key={_i2}>
<div style={{ display: "flex", gap: "12px" }}>
<span style={{ flex: "none", width: "30px", height: "30px", borderRadius: "999px", background: "#fbe9dd", display: "flex", alignItems: "center", justifyContent: "center" }} aria-hidden="true"><svg width="12" height="12" viewBox="0 0 24 24" fill="#b0471a"><path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z" /></svg></span>
<span style={{ display: "flex", flexDirection: "column", gap: "2px" }}><strong style={{ fontSize: "14px" }}>{t.t}</strong><span style={{ fontSize: "13px", color: "#6b6157" }}>{t.d}</span></span>
</div>
</Fragment>))}
</div>
</div>
</div>
</div>
</section>
<section style={{ padding: "72px 24px", background: "#fbf8f2" }}>
<div className="jg-2col" style={{ maxWidth: "1280px", margin: "0 auto", display: "grid", gridTemplateColumns: "minmax(0, 1.2fr) minmax(0, 1fr)", gap: "52px" }}>
<div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "20px" }}>
<h2 style={{ margin: "0", fontSize: "30px", lineHeight: "1.1", fontWeight: "700", letterSpacing: "-0.03em" }}>Âm thanh & cảm giác chơi</h2>
<p style={{ margin: "0", fontSize: "16px", lineHeight: "1.75", color: "#4a4038" }}>{vm.p.desc}</p>
</div>
<div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
<span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "14px", fontWeight: "600", letterSpacing: "0.12em", color: "#6b6157" }}>THÔNG SỐ KỸ THUẬT</span>
{(vm.hasSpecs) && (<>
<dl style={{ margin: "0", display: "flex", flexDirection: "column", borderTop: "1px solid #e2d8c7" }}>
{(vm.p.specs || []).map((s: any, _i3: number) => (<Fragment key={_i3}>
<div style={{ display: "flex", justifyContent: "space-between", gap: "16px", padding: "16px 0", borderBottom: "1px solid #e2d8c7" }}>
<dt style={{ color: "#6b6157", fontSize: "15px" }}>{s.k}</dt><dd style={{ margin: "0", fontWeight: "600", fontSize: "15px", textAlign: "right" }}>{s.v}</dd>
</div>
</Fragment>))}
</dl>
</>)}
{(vm.noSpecs) && (<>
<p style={{ margin: "0", color: "#6b6157", fontSize: "15px" }}>Nhắn Zalo để nhận bảng thông số chi tiết của cây đàn này.</p>
</>)}
</div>
</div>
</section>
<section style={{ padding: "72px 24px 88px" }}>
<div style={{ maxWidth: "1280px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "40px" }}>
<RelatedRow items={vm.related || []}
head={<div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "18px" }}>
<h2 style={{ margin: "0", fontSize: "33px", lineHeight: "1.1", fontWeight: "700", letterSpacing: "-0.03em" }}>Có thể bạn cũng thích.</h2>
</div>}
action={<Link className="jg-btn" href="/san-pham" style={{ padding: "13px 23px", borderRadius: "999px", background: "#fbf8f2", border: "1px solid #e2d8c7", color: "#1c1714", fontWeight: "600", fontSize: "15px", textDecoration: "none" }}>Xem tất cả</Link>} />
</div>
</section>
<div style={{ display: "block", flex: "1 0 auto", background: "#2a1e18" }}><Footer go={vm.go} /></div>
</div>
</>
  );
}
