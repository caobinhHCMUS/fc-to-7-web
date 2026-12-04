import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getPlayers } from "@/lib/data";
import { formatDate, positionLabel, preferredFootLabel } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getPlayers()).map((player) => ({ slug: player.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const player = (await getPlayers()).find((item) => item.slug === slug);
  if (!player) return { title: "Không tìm thấy cầu thủ" };
  return {
    title: `${player.full_name} · ${positionLabel(player.position)}`,
    description: player.biography || `Hồ sơ cầu thủ ${player.full_name}, số áo ${player.shirt_number} của FC Tổ 7.`,
    openGraph: { title: `${player.full_name} | FC Tổ 7`, description: player.biography || `Hồ sơ cầu thủ ${player.full_name} tại FC Tổ 7.`, images: player.avatar_url ? [player.avatar_url] : [] },
  };
}

export default async function PlayerPage({ params }: Props) {
  const { slug } = await params;
  const player = (await getPlayers()).find((item) => item.slug === slug);
  if (!player) notFound();
  const stats = player.player_statistics;
  const image = player.avatar_url || "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=1600&q=90";
  const nickname = player.nickname?.trim();
  const [firstName, ...nameRest] = player.full_name.split(" ");
  return (
    <>
      <section className="profile-hero">
        <Image src={image} alt={`Ảnh cầu thủ ${player.full_name}`} fill priority sizes="100vw" />
        <div className="page-wrap profile-content">
        <Link href="/squad" className="text-link" style={{ marginBottom: 15 }}><ArrowLeft size={14} /> Quay lại đội hình</Link>
        <div><span className="eyebrow">{positionLabel(player.position)} · Đội một</span><h1 className="display">{firstName}<br /><span className="nickname">{nameRest.join(" ")}</span></h1>{nickname && <p style={{ position: "relative", margin: "15px 0 0", color: "#ddd", fontSize: 13 }}>Biệt danh · {nickname}</p>}</div>
          <div className="profile-number">{String(player.shirt_number).padStart(2, "0")}</div>
          <div className="profile-facts">
          <div><small>Số áo</small><strong>{String(player.shirt_number).padStart(2, "0")}</strong></div>
          <div><small>Vị trí</small><strong>{positionLabel(player.position)}</strong></div>
          <div><small>Ngày sinh</small><strong>{formatDate(player.date_of_birth)}</strong></div>
          {player.height_cm && <div><small>Chiều cao</small><strong>{player.height_cm} cm</strong></div>}
          {player.preferred_foot && <div><small>Chân thuận</small><strong>{preferredFootLabel(player.preferred_foot)}</strong></div>}
          </div>
        </div>
      </section>
      <section className="page-wrap profile-details">
        <div><span className="eyebrow">Câu chuyện phía sau số áo</span><h2 className="display">Chân dung<br />cầu thủ.</h2></div>
        <div><p>{player.biography || `${player.full_name} là thành viên đội một FC Tổ 7. Hồ sơ sẽ được CLB cập nhật trong thời gian tới.`}</p>
          {player.achievements && <div style={{ marginTop: 32 }}><span className="eyebrow">Thành tích</span><p style={{ whiteSpace: "pre-line" }}>{player.achievements}</p></div>}
          {stats && (stats.matches_played !== null || stats.goals !== null || stats.assists !== null || stats.clean_sheets !== null) && (
            <div className="profile-stats">
              {stats.matches_played !== null && <div><strong>{stats.matches_played}</strong><span>Số trận ra sân</span></div>}
              {stats.goals !== null && <div><strong>{stats.goals}</strong><span>Bàn thắng</span></div>}
              {stats.assists !== null && <div><strong>{stats.assists}</strong><span>Kiến tạo</span></div>}
              {stats.clean_sheets !== null && <div><strong>{stats.clean_sheets}</strong><span>Trận giữ sạch lưới</span></div>}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
