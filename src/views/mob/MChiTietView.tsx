/* Auto-generated from the J.guitar prototype (MChiTiet.dc.html). */
/* eslint-disable @next/next/no-img-element */
import { Fragment } from 'react';
import Gallery from '@/components/Gallery';
import Link from 'next/link';
import { CartNavLink } from '@/components/CartBits';
import Card from '@/components/Card';
import MFooter from '@/components/MFooter';
import MHeader from '@/components/MHeader';

export default function MChiTietView({ vm }: { vm: any }) {
  return (
<>
<div id="m-top" style={{ width: "100%", fontFamily: "'Be Vietnam Pro', sans-serif", color: "#1c1714", background: "#f4eee3", position: "relative", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
<div style={{ display: "block", position: "sticky", top: "0", zIndex: "60" }}><MHeader go={vm.go} /></div>
<section style={{ padding: "4px 16px 48px", display: "flex", flexDirection: "column", gap: "16px" }}>
<nav aria-label="Breadcrumb" style={{ fontSize: "12px", color: "#74695d" }}><Link href="/" style={{ color: "#74695d", textDecoration: "none" }}>Trang chủ</Link> / <Link href="/san-pham" style={{ color: "#74695d", textDecoration: "none" }}>Sản phẩm</Link></nav>
<Gallery images={vm.p.imgs} title={vm.p.title} variant="mob" radius={20} />
<span style={{ alignSelf: "flex-start", padding: "6px 12px", borderRadius: "999px", background: "#fbe9dd", color: "#8a3612", fontFamily: "'Barlow Condensed', sans-serif", fontSize: "13px", fontWeight: "600", letterSpacing: "0.1em", marginTop: "6px" }}>{vm.typeUp}</span>
<h1 style={{ margin: "0", fontSize: "27px", lineHeight: "1.08", fontWeight: "800", letterSpacing: "-0.035em" }}>{vm.p.title}</h1>
<div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
<span style={{ fontSize: "23px", fontWeight: "800", color: "#b0471a", letterSpacing: "-0.03em" }}>{vm.p.priceText}</span>
<span style={{ padding: "4px 10px", borderRadius: "999px", background: "#e5f3e8", color: "#1e7a3c", fontSize: "12px", fontWeight: "600" }}>● Còn hàng</span>
</div>
<p style={{ margin: "0", fontSize: "16px", lineHeight: "1.55", color: "#6b6157" }}>{vm.p.short}</p>
{(vm.hasPoints) && (<>
<div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
{(vm.p.points || []).map((pt: any, _i1: number) => (<Fragment key={_i1}>
<span style={{ padding: "7px 12px", borderRadius: "999px", background: "#fbf8f2", border: "1px solid #e2d8c7", fontSize: "12px", fontWeight: "600" }}>{pt}</span>
</Fragment>))}
</div>
</>)}
<div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
<span style={{ fontSize: "14px", fontWeight: "600", color: "#6b6157" }}>Số lượng</span>
{vm.qtyEl}
</div>
<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
<button type="button" onClick={vm.addToCart} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "6px", padding: "13px 8px", borderRadius: "999px", background: "#fff", border: "1.5px solid #b0471a", color: "#b0471a", font: "inherit", fontWeight: "700", fontSize: "15px" }}><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 7h12l-1 13H7L6 7z" /><path d="M9 7V6a3 3 0 0 1 6 0v1" /></svg>Thêm vào giỏ</button>
<button type="button" onClick={vm.buyNow} style={{ padding: "14px 8px", border: "0", borderRadius: "999px", background: "#b0471a", color: "#fff", font: "inherit", fontWeight: "700", fontSize: "15px" }}>Mua ngay</button>
</div>
<a href="https://zalo.me/0834777123" data-zalo-ask={vm.p.title} target="_blank" rel="noopener" style={{ padding: "13px", borderRadius: "999px", background: "#fbf8f2", border: "1px solid #e2d8c7", color: "#1c1714", fontWeight: "700", fontSize: "16px", textAlign: "center", textDecoration: "none" }}>Hỏi qua Zalo</a>
{vm.hasVideo && (
<a href={vm.yt} target="_blank" rel="noopener" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "12px", padding: "8px 14px", borderRadius: "999px", background: "#1c1714", color: "#fff", fontWeight: "700", fontSize: "15px", textDecoration: "none", boxShadow: "0 8px 20px rgba(28,23,20,0.2)" }}>
<span style={{ width: "32px", height: "32px", borderRadius: "999px", background: "#ff0033", display: "flex", alignItems: "center", justifyContent: "center" }} aria-hidden="true"><svg width="12" height="12" viewBox="0 0 24 24" fill="#fff"><path d="M6 4l14 8-14 8z" /></svg></span>Xem video test âm thanh</a>
)}
<span style={{ fontSize: "12px", color: "#74695d", textAlign: "center" }}>Không cần thanh toán online · Shop gọi xác nhận trong 15 phút</span>
<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px 12px", padding: "18px", background: "#fbf8f2", border: "1px solid #e2d8c7", borderRadius: "20px" }}>
{(vm.trust || []).map((t: any, _i2: number) => (<Fragment key={_i2}>
<div style={{ display: "flex", gap: "8px" }}>
<span style={{ flex: "none", width: "24px", height: "24px", borderRadius: "999px", background: "#fbe9dd", display: "flex", alignItems: "center", justifyContent: "center" }} aria-hidden="true"><svg width="10" height="10" viewBox="0 0 24 24" fill="#b0471a"><path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z" /></svg></span>
<span style={{ display: "flex", flexDirection: "column", gap: "1px" }}><strong style={{ fontSize: "13px" }}>{t.t}</strong><span style={{ fontSize: "12px", color: "#6b6157" }}>{t.d}</span></span>
</div>
</Fragment>))}
</div>
</section>
<section style={{ padding: "48px 16px", background: "#fbf8f2", display: "flex", flexDirection: "column", gap: "14px" }}>
<span style={{ alignSelf: "flex-start", padding: "7px 14px", border: "1px solid #e2d8c7", borderRadius: "999px", fontFamily: "'Barlow Condensed', sans-serif", fontSize: "13px", fontWeight: "600", letterSpacing: "0.12em", color: "#6b6157" }}>VỀ CÂY ĐÀN NÀY</span>
<h2 style={{ margin: "0", fontSize: "23px", lineHeight: "1.15", fontWeight: "700", letterSpacing: "-0.04em" }}>Âm thanh & cảm giác chơi</h2>
<p style={{ margin: "0", fontSize: "16px", lineHeight: "1.7", color: "#4a4038" }}>{vm.p.desc}</p>
<span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "14px", fontWeight: "600", letterSpacing: "0.12em", color: "#6b6157", marginTop: "14px" }}>THÔNG SỐ KỸ THUẬT</span>
{(vm.hasSpecs) && (<>
<dl style={{ margin: "0", display: "flex", flexDirection: "column", borderTop: "1px solid #e2d8c7" }}>
{(vm.p.specs || []).map((s: any, _i3: number) => (<Fragment key={_i3}>
<div style={{ display: "flex", justifyContent: "space-between", gap: "12px", padding: "13px 0", borderBottom: "1px solid #e2d8c7" }}>
<dt style={{ color: "#6b6157", fontSize: "14px" }}>{s.k}</dt><dd style={{ margin: "0", fontWeight: "600", fontSize: "14px", textAlign: "right" }}>{s.v}</dd>
</div>
</Fragment>))}
</dl>
</>)}
{(vm.noSpecs) && (<>
<p style={{ margin: "0", color: "#6b6157", fontSize: "14px" }}>Nhắn Zalo để nhận bảng thông số chi tiết của cây đàn này.</p>
</>)}
</section>
<section style={{ padding: "0 16px 48px", display: "flex", flexDirection: "column", gap: "14px" }}>
<span style={{ alignSelf: "flex-start", padding: "7px 14px", border: "1px solid #e2d8c7", borderRadius: "999px", fontFamily: "'Barlow Condensed', sans-serif", fontSize: "13px", fontWeight: "600", letterSpacing: "0.12em", color: "#6b6157" }}>GỢI Ý CHO BẠN</span>
<h2 style={{ margin: "0 0 8px", fontSize: "25px", lineHeight: "1.12", fontWeight: "700", letterSpacing: "-0.03em" }}>Có thể bạn cũng thích.</h2>
<div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", columnGap: "12px", rowGap: "24px" }}>
{(vm.related || []).map((it: any, _i5: number) => (<Fragment key={_i5}>
<Card item={it} compact={vm.yes} onPick={vm.pickP} />
</Fragment>))}
</div>
<Link href="/san-pham" style={{ padding: "14px", borderRadius: "999px", background: "#fbf8f2", border: "1px solid #e2d8c7", color: "#1c1714", fontWeight: "600", fontSize: "15px", textAlign: "center", textDecoration: "none", marginTop: "8px" }}>Xem tất cả</Link>
</section>
<div style={{ display: "block", flex: "1 0 auto", background: "#2a1e18" }}><MFooter go={vm.go} /></div>
<nav aria-label="Thanh điều hướng dưới" style={{ position: "sticky", bottom: "0", zIndex: "60", display: "grid", gridTemplateColumns: "repeat(5, minmax(0, 1fr))", padding: "0 8px 8px", background: "rgba(251,248,242,0.97)", backdropFilter: "blur(14px)", borderTop: "1px solid #e2d8c7", boxShadow: "0 -8px 24px rgba(28,23,20,0.06)" }}>
<Link href="/" style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", gap: "3px", padding: "9px 0 7px", color: "#6b6157", textDecoration: "none", fontSize: "11.5px", fontWeight: "600" }}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z" /></svg>Trang chủ</Link>
<Link href="/san-pham" aria-current="page" style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", gap: "3px", padding: "9px 0 7px", color: "#b0471a", textDecoration: "none", fontSize: "11.5px", fontWeight: "700" }}><span aria-hidden="true" style={{ position: "absolute", top: "0", left: "50%", width: "28px", height: "3px", marginLeft: "-14px", borderRadius: "0 0 3px 3px", background: "#b0471a" }}></span><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M13.5 10.5 20 4" /><path d="M18.5 2.5l3 3" /><path d="M10.6 9.2a4 4 0 0 0-5.3.6 3.3 3.3 0 0 0-.2 4.4 3.3 3.3 0 0 0-1.6 1.1 3.6 3.6 0 0 0 5.1 5.1 3.3 3.3 0 0 0 1.1-1.6 3.3 3.3 0 0 0 4.4-.2 4 4 0 0 0 .6-5.3z" /><circle cx="9.6" cy="14.4" r="1.4" /></svg>Sản phẩm</Link>
<Link href="/gioi-thieu" style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", gap: "3px", padding: "9px 0 7px", color: "#6b6157", textDecoration: "none", fontSize: "11.5px", fontWeight: "600" }}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 9.5 4.6 4h14.8L21 9.5" /><path d="M4 9.5V20h16V9.5" /><path d="M3 9.5h18" /><path d="M9.5 20v-5.5h5V20" /></svg>Giới thiệu</Link>
<Link href="/lien-he" style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", gap: "3px", padding: "9px 0 7px", color: "#6b6157", textDecoration: "none", fontSize: "11.5px", fontWeight: "600" }}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12a8.5 8.5 0 0 1-12.4 7.5L3 21l1.6-5A8.5 8.5 0 1 1 21 12z" /></svg>Liên hệ</Link>
<CartNavLink />
</nav>
</div>
</>
  );
}
