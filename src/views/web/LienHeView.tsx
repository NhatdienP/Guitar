/* Auto-generated from the J.guitar prototype (LienHe.dc.html). */
/* eslint-disable @next/next/no-img-element */
import { Fragment } from 'react';
import ContactCard from '@/components/ContactCard';
import VisitCard from '@/components/VisitCard';
import Footer from '@/components/Footer';
import Header from '@/components/Header';

export default function LienHeView({ vm }: { vm: any }) {
  return (
<>
<div style={{ fontFamily: "'Be Vietnam Pro', sans-serif", color: "#1c1714", background: "#f4eee3", minWidth: "0", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
<div style={{ display: "block", position: "sticky", top: "0", zIndex: "60" }}><Header go={vm.go} active="lh" /></div>
<section style={{ padding: "16px 24px 0" }}>
<div style={{ maxWidth: "1280px", margin: "0 auto", position: "relative", minHeight: "460px", borderRadius: "32px", overflow: "hidden", display: "flex", alignItems: "flex-end", padding: "48px", boxSizing: "border-box", backgroundColor: "#2a1e18" }}>
<img src="/images/shop-goc-dan.jpg" alt="Shop J.guitar" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
<span style={{ position: "absolute", inset: "0", background: "linear-gradient(rgba(28,23,20,0.15) 10%, rgba(28,23,20,0.9) 100%)" }}></span>
<div style={{ position: "relative", display: "flex", flexDirection: "column", gap: "20px", color: "#fff", maxWidth: "860px" }}>
<span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "14px", fontWeight: "600", letterSpacing: "0.14em", opacity: "0.85" }}>LIÊN HỆ</span>
<h1 className="jg-h1" style={{ margin: "0", fontSize: "43px", lineHeight: "1.06", fontWeight: "800", letterSpacing: "-0.035em" }}>Ghé shop hoặc nhắn cho chúng tôi.</h1>
<p style={{ margin: "0", maxWidth: "620px", fontSize: "16px", lineHeight: "1.65", opacity: "0.88" }}>Bạn có thể thử bao nhiêu cây tuỳ thích, kỹ thuật viên sẽ setup đàn theo tay bạn ngay tại chỗ.</p>
</div>
</div>
</section>
<section style={{ padding: "72px 24px 48px" }}>
<div style={{ maxWidth: "860px", margin: "0 auto", textAlign: "center", display: "flex", flexDirection: "column", gap: "16px" }}>
<h2 style={{ margin: "0", fontSize: "29px", lineHeight: "1.15", fontWeight: "700", letterSpacing: "-0.04em" }}>Ghé chơi với tụi mình nhé</h2>
<p style={{ margin: "0", fontSize: "16px", lineHeight: "1.7", color: "#6b6157" }}>Mới tập hay chơi lâu năm đều được.<br />Cứ ghé shop hoặc nhắn tin, tụi mình luôn sẵn lòng cùng bạn tìm cây đàn ưng ý.</p>
</div>
</section>
<section style={{ padding: "0 24px 88px" }}>
<div className="jg-2col" style={{ maxWidth: "1280px", margin: "0 auto", display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", gap: "20px" }}>
<div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "16px" }}>
{(vm.cards || []).map((c: any, _i1: number) => (<Fragment key={_i1}>
<ContactCard c={c} />
</Fragment>))}
</div>
<VisitCard />
</div>
</section>
<div style={{ display: "block", flex: "1 0 auto", background: "#2a1e18" }}><Footer go={vm.go} /></div>
</div>
</>
  );
}
