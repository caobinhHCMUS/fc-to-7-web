import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = { title: "Giới thiệu", description: "Tìm hiểu câu chuyện, con người và giá trị làm nên FC Tổ 7." };

const values = [
  ["Đồng đội", "CLB được tạo nên từ tất cả chúng ta. Cùng quan tâm, hỗ trợ nhau cả trên sân lẫn ngoài đời."],
  ["Bản lĩnh", "Dám chơi, dám cống hiến và luôn tin tưởng đồng đội, kể cả khi trận đấu trở nên khó khăn."],
  ["Tôn trọng", "Tôn trọng cuộc chơi, đối thủ, cộng đồng và tất cả những ai khoác lên mình màu áo CLB."],
];

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <Image src="https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1800&q=80" alt="" fill sizes="100vw" priority />
        <div className="page-wrap page-hero-content"><span className="eyebrow">Hơn cả một đội bóng</span><h1 className="display">Giới thiệu</h1><p>Gắn bó với cộng đồng, kết nối bằng tình yêu bóng đá.</p></div>
      </section>
      <section className="page-wrap about-grid">
        <div><span className="eyebrow">Sân chơi cho mọi người</span><h2 className="display">Bóng đá<br />kết nối<br />chúng ta.</h2></div>
        <div>
          <p>FC Tổ 7 là một đội bóng phong trào với niềm tin giản dị: bóng đá hay nhất khi ai cũng có chỗ trong đội. Chúng ta ra sân vì niềm vui, tình anh em và những khoảnh khắc còn được nhắc lại sau tiếng còi mãn cuộc.</p>
          <p>Câu chuyện của CLB được viết tiếp bởi cầu thủ, cổ động viên, gia đình, anh em hậu cần và những người luôn có mặt vì nhau. Tự hào về nơi mình bắt đầu, chúng ta cùng hướng đến những chặng đường mới.</p>
          <p>Dù ở trên sân hay bên ngoài đường biên, bạn luôn là một phần của đội bóng.</p>
          <Link className="text-link" href="/squad">Gặp gỡ anh em trong đội <ArrowUpRight size={15} /></Link>
        </div>
      </section>
      <section className="page-wrap">
        <div className="history-banner">
          <Image src="https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=1400&q=85" alt="Football team standing together" fill sizes="(max-width: 650px) 100vw, 80vw" />
          <div className="history-copy"><span className="eyebrow">Bản sắc FC Tổ 7</span><h2 className="display">Chung màu áo.<br />Chung tiếng nói.</h2><p>Sắc đen tượng trưng cho bản lĩnh. Sắc trắng là những cơ hội phía trước. Sắc đỏ là ngọn lửa đam mê luôn cháy trong mỗi người.</p></div>
        </div>
      </section>
      <section className="page-wrap" style={{ paddingTop: 75 }}>
        <div className="section-heading"><div><span className="eyebrow">Điều chúng ta cùng tin</span><h2 className="display">Giá trị CLB</h2></div></div>
        <div className="values-grid">{values.map(([title, description]) => <article className="value-card" key={title}><h3>{title}</h3><p>{description}</p></article>)}</div>
      </section>
      <section className="page-wrap" style={{ paddingBottom: 80 }}>
        <div className="section-heading"><div><span className="eyebrow">Kết nối cùng CLB</span><h2 className="display">Hẹn gặp trên sân</h2></div></div>
        <p style={{ maxWidth: 520, color: "#aaa", lineHeight: 1.8 }}>Liên hệ với chúng tôi để trao đổi về CLB, hoạt động cộng đồng hoặc đơn giản là cùng nói chuyện bóng đá.</p>
        <div className="hero-actions" style={{ marginTop: 24 }}><a href="mailto:hello@footballclub.example" className="red-button">hello@footballclub.example <ArrowUpRight size={15} /></a><a href="https://instagram.com" className="outline-button" target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={15} /></a></div>
      </section>
    </>
  );
}
