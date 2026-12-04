import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { PlayerCard } from "@/components/players/player-card";
import { getAlbums, getClubSettings, getFeaturedPlayer, getPlayers, getPhotos } from "@/lib/data";
import { positionLabel, preferredFootLabel } from "@/lib/utils";

const heroImage = "https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=2200&q=90";

export default async function HomePage() {
  const [players, featured, albums, photos, settings] = await Promise.all([getPlayers(), getFeaturedPlayer(), getAlbums(), getPhotos(), getClubSettings()]);
  const heroPlayer = featured ?? players[0];
  const featuredDisplayName = heroPlayer?.nickname?.trim() || heroPlayer?.full_name || "";
  const [featuredFirstName, ...featuredNameRest] = featuredDisplayName.split(" ");
  return (
    <>
      <section className="hero">
        <div className="hero-image"><Image src={heroImage} alt="Sân bóng trước giờ lăn bóng" fill priority sizes="100vw" /></div>
        <div className="page-wrap hero-content">
          <div className="hero-kicker">Một đội bóng. Một cộng đồng. Chung một đam mê.</div>
          <h1 className="display">Chung đam<br />mê <span>bóng đá.</span></h1>
          <p className="hero-copy">Đội bóng được tạo nên từ những con người sát cánh bên nhau. Ra sân bằng nhiệt huyết, niềm tự hào và tất cả những gì mình có.</p>
          <div className="hero-actions">
            <Link href="/squad" className="red-button">Khám phá đội hình <ArrowUpRight size={15} /></Link>
            <Link href="/about" className="outline-button">Câu chuyện CLB <ArrowDownRight size={15} /></Link>
          </div>
        </div>
        <div className="hero-caption">Mỗi trận đấu bắt đầu từ tinh thần đồng đội</div>
      </section>
      <div className="ticker" aria-label="Thông điệp của câu lạc bộ">
        <div className="ticker-inner"><span>Hết mình vì màu áo <b>✳</b></span><span>Gắn kết qua từng trận đấu <b>✳</b></span><span>Bóng đá vui hơn khi có đồng đội <b>✳</b></span><span>Hết mình vì màu áo <b>✳</b></span></div>
      </div>
      <section className="page-wrap home-intro">
        <div><span className="eyebrow">Đây là đội bóng của chúng ta</span><h2 className="display">Không chỉ<br />là 90 phút.<br /><em>Là anh em.</em></h2></div>
        <div className="intro-copy">
          <p>{settings.club_description || "Chúng ta trở lại vì những buổi sáng sớm, những chuyến đi chung và khoảnh khắc ghi bàn phút cuối. Bóng đá là cuộc chơi, còn tình đồng đội là lý do để gắn bó."}</p>
          <p>Mỗi cầu thủ, mỗi cổ động viên, mỗi tiếng reo bên đường biên đều góp phần làm nên FC Tổ 7.</p>
          <Link href="/about" className="text-link">Tìm hiểu về CLB <ArrowUpRight size={15} /></Link>
        </div>
      </section>
      {heroPlayer && (
        <section className="page-wrap">
          <div className="feature-player">
            <div className="feature-player-photo"><Image src={heroPlayer.avatar_url || heroImage} alt={`Cầu thủ nổi bật ${heroPlayer.full_name}`} fill sizes="(max-width: 650px) 100vw, 65vw" /></div>
            <div className="feature-player-copy">
              <span className="eyebrow">Cầu thủ nổi bật · Số áo {String(heroPlayer.shirt_number).padStart(2, "0")}</span>
              <h2 className="display">{featuredFirstName}{featuredNameRest.length > 0 && <><br />{featuredNameRest.join(" ")}</>}</h2>
              <p>{heroPlayer.biography || "Gặp gỡ một cầu thủ luôn thi đấu hết mình vì màu áo."}</p>
              <div className="player-meta">
                <div><small>Vị trí</small><strong>{positionLabel(heroPlayer.position)}</strong></div>
                <div><small>Số áo</small><strong>{String(heroPlayer.shirt_number).padStart(2, "0")}</strong></div>
                {heroPlayer.preferred_foot && <div><small>Chân thuận</small><strong>{preferredFootLabel(heroPlayer.preferred_foot)}</strong></div>}
              </div>
              <Link href={`/players/${heroPlayer.slug}`} className="text-link">Xem hồ sơ cầu thủ <ArrowUpRight size={15} /></Link>
            </div>
          </div>
        </section>
      )}
      <section className="page-wrap squad-section">
        <div className="section-heading"><div><span className="eyebrow">Những người sát cánh cùng màu áo</span><h2 className="display">Đội hình</h2></div><Link href="/squad" className="text-link">Xem toàn đội hình <ArrowUpRight size={15} /></Link></div>
        <div className="squad-grid">{players.slice(0, 4).map((player) => <PlayerCard key={player.id} player={player} />)}</div>
      </section>
      <section className="page-wrap gallery-section">
        <div className="section-heading"><div><span className="eyebrow">Những khoảnh khắc còn mãi</span><h2 className="display">Bên đường biên</h2></div><Link href="/gallery" className="text-link">Xem thư viện ảnh <ArrowUpRight size={15} /></Link></div>
        <div className="gallery-grid">
          {(photos.length ? photos.slice(0, 4) : albums).map((item, index) => (
            <Link className="gallery-tile image-card" href="/gallery" key={item.id}>
              <Image src={"image_url" in item ? item.image_url : item.cover_image || heroImage} alt={"caption" in item ? item.caption || "Club photograph" : item.title} fill sizes="(max-width: 650px) 50vw, 35vw" />
              <span className="tile-label"><span>{"caption" in item ? "Khoảnh khắc CLB" : "Album"}</span>{"caption" in item ? item.caption || "Cùng nhau ra sân" : item.title}</span>
              <span className="photo-count">0{index + 1} / 04</span>
            </Link>
          ))}
        </div>
      </section>
      <section className="page-wrap editorial-section">
        <div className="history-banner">
          <Image src="https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1400&q=85" alt="Trận bóng dưới ánh đèn sân" fill sizes="(max-width: 650px) 100vw, 80vw" />
          <div className="history-copy"><span className="eyebrow">Câu chuyện vẫn đang tiếp diễn</span><h2 className="display">Chương tiếp<br />theo là của ta.</h2><p>Gắn bó với cộng đồng, chung tình yêu bóng đá. Dù phía trước là gì, chúng ta vẫn sát cánh bên nhau.</p><Link className="outline-button" href="/about">Tìm hiểu câu chuyện CLB <ArrowUpRight size={15} /></Link></div>
        </div>
      </section>
    </>
  );
}
