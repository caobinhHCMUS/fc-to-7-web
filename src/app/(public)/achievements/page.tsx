import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Trophy } from "lucide-react";
import { getPlayers } from "@/lib/data";

export const metadata: Metadata = {
  title: "Thành tích",
  description: "Những dấu mốc và thành tích đã được FC Tổ 7 ghi nhận.",
};

export default async function AchievementsPage() {
  const players = await getPlayers();
  const achievements = players.flatMap((player) =>
    (player.achievements ?? "")
      .split(/\r?\n/)
      .map((achievement) => achievement.trim())
      .filter(Boolean)
      .map((achievement) => ({ player, achievement })),
  );

  return (
    <>
      <section className="page-hero">
        <Image
          src="https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1800&q=80"
          alt=""
          fill
          sizes="100vw"
          priority
        />
        <div className="page-wrap page-hero-content">
          <span className="eyebrow">Những dấu mốc đáng nhớ</span>
          <h1 className="display">Thành tích</h1>
          <p>Ghi nhận những cột mốc và dấu ấn đáng tự hào của các thành viên FC Tổ 7.</p>
        </div>
      </section>
      <section className="page-wrap editorial-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Dấu mốc cầu thủ · {achievements.length}</span>
            <h2 className="display">Nỗ lực được ghi nhận</h2>
          </div>
        </div>
        {achievements.length ? (
          <div className="values-grid">
            {achievements.map(({ player, achievement }, index) => (
              <article className="value-card" key={`${player.id}-${index}`}>
                <Trophy aria-hidden="true" size={20} color="var(--red)" />
                <p style={{ margin: "15px 0 20px", color: "var(--paper)", fontSize: 15, lineHeight: 1.6 }}>
                  {achievement}
                </p>
                <Link className="text-link" href={`/players/${player.slug}`}>
                  {player.full_name} · Số áo {String(player.shirt_number).padStart(2, "0")}
                  <ArrowUpRight size={14} />
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state">CLB chưa cập nhật thành tích nào. Hãy quay lại để xem những dấu mốc mới nhất nhé.</div>
        )}
      </section>
    </>
  );
}
