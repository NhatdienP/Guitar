/* Mobile bottom navigation for pages without their own (e.g. /gio-hang). */
import Link from 'next/link';

export default function MBottomNavCart() {
  return (
<>
<div aria-hidden="true" style={{ height: "calc(65px + env(safe-area-inset-bottom))" }} />
<nav aria-label="Thanh điều hướng dưới" style={{ position: "fixed", left: "0", right: "0", bottom: "0", zIndex: "60", display: "flex", justifyContent: "space-between", padding: "0 20px calc(8px + env(safe-area-inset-bottom))", transition: "transform .3s ease", background: "#fbf8f2", borderTop: "1px solid #e2d8c7", boxShadow: "0 -8px 24px rgba(28,23,20,0.06)" }}>
<Link href="/" style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", gap: "3px", padding: "9px 0 7px", color: "#6b6157", textDecoration: "none", fontSize: "11.5px", fontWeight: "600" }}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z" /></svg>Trang chủ</Link>
<Link href="/san-pham" style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", gap: "3px", padding: "9px 0 7px", color: "#6b6157", textDecoration: "none", fontSize: "11.5px", fontWeight: "600" }}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M13.5 10.5 20 4" /><path d="M18.5 2.5l3 3" /><path d="M10.6 9.2a4 4 0 0 0-5.3.6 3.3 3.3 0 0 0-.2 4.4 3.3 3.3 0 0 0-1.6 1.1 3.6 3.6 0 0 0 5.1 5.1 3.3 3.3 0 0 0 1.1-1.6 3.3 3.3 0 0 0 4.4-.2 4 4 0 0 0 .6-5.3z" /><circle cx="9.6" cy="14.4" r="1.4" /></svg>Sản phẩm</Link>
<Link href="/gioi-thieu" style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", gap: "3px", padding: "9px 0 7px", color: "#6b6157", textDecoration: "none", fontSize: "11.5px", fontWeight: "600" }}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>Giới thiệu</Link>
<Link href="/lien-he" style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", gap: "3px", padding: "9px 0 7px", color: "#6b6157", textDecoration: "none", fontSize: "11.5px", fontWeight: "600" }}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12a8.5 8.5 0 0 1-12.4 7.5L3 21l1.6-5A8.5 8.5 0 1 1 21 12z" /></svg>Liên hệ</Link>
</nav>
</>
  );
}
