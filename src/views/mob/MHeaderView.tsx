/* Mobile header, styled like the desktop header (src/views/web/HeaderView.tsx), in two rows:
   row 1 = logo, hotline, Zalo, cart; row 2 = search. On the full-screen search page only the
   search row stays, with a back arrow in front. */
/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import { CartButton } from '@/components/CartBits';

export default function MHeaderView({ vm }: { vm: any }) {
  return (
<>
<header ref={vm.hdrRef} className={vm.page ? "jg-mh open" : "jg-mh"} style={{ fontFamily: "'Be Vietnam Pro', sans-serif", color: "#1c1714", background: vm.page ? "#fbf8f2" : "rgba(251,248,242,0.92)", backdropFilter: "blur(16px)", WebkitBackdropFilter: "blur(16px)", borderBottom: "1px solid #e2d8c7" }}>
{!vm.page && (
<div style={{ display: "flex", alignItems: "center", gap: "8px", height: "58px", padding: "0 16px" }}>
<Link href="/" style={{ flex: "none", display: "flex", marginRight: "auto" }} aria-label="J.guitar – Trang chủ"><img src="/images/909bedfa70b24da56b5d544e96543808.png" alt="J.guitar – Chuyên guitar nội địa Nhật" style={{ height: "34px", width: "auto", display: "block" }} /></Link>
<a href="tel:0834777123" aria-label="Gọi hotline 0834 777 123" style={{ flex: "none", width: "38px", height: "38px", borderRadius: "999px", background: "#fbe9dd", display: "flex", alignItems: "center", justifyContent: "center" }}>
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#b0471a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" /></svg></a>
<a href="https://zalo.me/0834777123" target="_blank" rel="noopener" aria-label="Chat Zalo" style={{ flex: "none", display: "flex", alignItems: "center", gap: "6px", height: "38px", padding: "0 13px", boxSizing: "border-box", background: "#0068ff", borderRadius: "12px", color: "#fff", fontWeight: "700", fontSize: "14px", textDecoration: "none" }}>
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12a8.5 8.5 0 0 1-12.4 7.5L3 21l1.6-5A8.5 8.5 0 1 1 21 12z" /></svg>
Zalo</a>
<CartButton />
</div>
)}
<div style={{ display: "flex", alignItems: "center", gap: "6px", padding: vm.page ? "10px 16px 10px 8px" : "0 16px 12px" }}>
{vm.page && (
<button type="button" onClick={vm.back} aria-label="Quay lại" style={{ flex: "none", width: "34px", height: "34px", padding: "0", border: "0", background: "transparent", color: "#1c1714", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6" /></svg></button>
)}
<form onSubmit={vm.submit} role="search" style={{ flex: "1", minWidth: "0", display: "flex", alignItems: "center", gap: "10px", height: "42px", boxSizing: "border-box", padding: "0 6px 0 14px", background: "#f4eee3", border: "1px solid #e2d8c7", borderRadius: "12px" }}>
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6b6157" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
<input type="search" aria-label="Tìm model, thương hiệu" value={vm.q} onChange={vm.typeQ} onFocus={vm.focus} enterKeyHint="search" autoComplete="off" placeholder="Tìm model, thương hiệu…" style={{ flex: "1", minWidth: "0", border: "0", outline: "none", background: "transparent", font: "inherit", fontSize: "16px", color: "#1c1714" }} />
<button type="submit" style={{ flex: "none", padding: "3px 7px", border: "1px solid #e2d8c7", borderRadius: "6px", background: "transparent", fontFamily: "'Barlow Condensed', sans-serif", fontSize: "13px", fontWeight: "600", letterSpacing: "0.08em", color: "#6b6157", cursor: "pointer" }}>TÌM</button>
</form>
</div>
</header>
</>
  );
}
