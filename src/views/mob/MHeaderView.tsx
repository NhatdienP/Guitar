/* Mobile header, styled like the desktop header (src/views/web/HeaderView.tsx), in one row:
   logo, search, cart. Hotline and Zalo float in the corner instead (src/components/MFloatContact.tsx).
   On the full-screen search page: back arrow + search, with the "TÌM" button. */
/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import { CartButton } from '@/components/CartBits';

export default function MHeaderView({ vm }: { vm: any }) {
  return (
<>
<header ref={vm.hdrRef} className={vm.page ? "jg-mh open" : "jg-mh"} style={{ fontFamily: "'Be Vietnam Pro', sans-serif", color: "#1c1714", background: vm.page ? "#fbf8f2" : "rgba(251,248,242,0.92)", backdropFilter: "blur(16px)", WebkitBackdropFilter: "blur(16px)", borderBottom: "1px solid #e2d8c7" }}>
<div style={{ display: "flex", alignItems: "center", gap: "10px", height: "60px", padding: vm.page ? "0 16px 0 8px" : "0 18px 0 16px" }}>
{vm.page ? (
<button type="button" onClick={vm.back} aria-label="Quay lại" style={{ flex: "none", width: "34px", height: "34px", padding: "0", border: "0", background: "transparent", color: "#1c1714", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6" /></svg></button>
) : (
<Link href="/" style={{ flex: "none", display: "flex" }} aria-label="J.guitar – Trang chủ"><img src="/images/909bedfa70b24da56b5d544e96543808.png" alt="J.guitar – Chuyên guitar nội địa Nhật" style={{ height: "32px", width: "auto", display: "block" }} /></Link>
)}
<form onSubmit={vm.submit} role="search" style={{ flex: "1", minWidth: "0", display: "flex", alignItems: "center", gap: "8px", height: "40px", boxSizing: "border-box", padding: vm.page ? "0 6px 0 12px" : "0 12px", background: "#fff", border: "1px solid #e2d8c7", borderRadius: "12px" }}>
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6b6157" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none" }}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
<input type="search" aria-label="Tìm model, thương hiệu" value={vm.q} onChange={vm.typeQ} onFocus={vm.focus} enterKeyHint="search" autoComplete="off" placeholder="Tìm model, hãng…" style={{ flex: "1", minWidth: "0", border: "0", outline: "none", background: "transparent", font: "inherit", fontSize: "16px", color: "#1c1714" }} />
{vm.page && (
<button type="submit" style={{ flex: "none", padding: "3px 7px", border: "1px solid #e2d8c7", borderRadius: "6px", background: "transparent", fontFamily: "'Barlow Condensed', sans-serif", fontSize: "13px", fontWeight: "600", letterSpacing: "0.08em", color: "#6b6157", cursor: "pointer" }}>TÌM</button>
)}
</form>
{!vm.page && <CartButton />}
</div>
</header>
</>
  );
}
