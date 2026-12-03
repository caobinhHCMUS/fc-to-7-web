import Link from "next/link";
import { Camera, Users } from "lucide-react";
import Image from "next/image";
import type { ClubSettings } from "@/types/database";

export function Footer({ settings }: { settings: ClubSettings }) {
  return (
    <footer className="club-footer">
      <div className="page-wrap footer-main">
        <div>
          <Link className="club-logo" href="/">
            {settings.club_logo ? <Image src={settings.club_logo} alt="" width={36} height={39} style={{ objectFit: "contain" }} /> : <span className="crest small">FC</span>}
            <span className="club-wordmark">{settings.club_name}<span>ĐAM MÊ · ĐỒNG ĐỘI · BỨT PHÁ</span></span>
          </Link>
          <p className="footer-blurb">Không chỉ là một đội bóng. Đây là nơi chúng ta gắn kết, cùng tin tưởng và cháy hết mình vì trái bóng.</p>
        </div>
        <div className="footer-col">
          <strong>Khám phá</strong>
          <Link href="/squad">Đội hình</Link>
          <Link href="/achievements">Thành tích</Link>
          <Link href="/gallery">Thư viện ảnh</Link>
          <Link href="/about">Câu chuyện CLB</Link>
        </div>
        <div className="footer-col">
          <strong>Liên hệ</strong>
          <p>Gặp nhau trên sân, kết nối ngoài sân</p>
          <a href="mailto:hello@footballclub.example">hello@footballclub.example</a>
        </div>
        <div className="footer-col">
          <strong>Theo dõi CLB</strong>
          {settings.instagram_url && <a href={settings.instagram_url} target="_blank" rel="noreferrer"><Camera size={14} /> Instagram</a>}
          {settings.facebook_url && <a href={settings.facebook_url} target="_blank" rel="noreferrer"><Users size={14} /> Facebook</a>}
        </div>
      </div>
      <div className="page-wrap footer-bottom">
        <span>© {new Date().getFullYear()} FC Tổ 7. Tất cả vì màu cờ sắc áo.</span>
        <span>Bóng đá vui hơn khi có đồng đội.</span>
      </div>
    </footer>
  );
}
