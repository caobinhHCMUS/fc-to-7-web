import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Trophy } from "lucide-react";
import { getPlayers } from "@/lib/data";

export const metadata: Metadata = {
  title: "Achievements",
  description: "Published player achievements and milestones from Football Club.",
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
          <span className="eyebrow">Moments worth remembering</span>
          <h1 className="display">Achievements</h1>
          <p>Recognizing the milestones and accomplishments shared by our players.</p>
        </div>
      </section>
      <section className="page-wrap editorial-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Player milestones · {achievements.length}</span>
            <h2 className="display">Earned together</h2>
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
                  {player.full_name} · No. {String(player.shirt_number).padStart(2, "0")}
                  <ArrowUpRight size={14} />
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state">No achievements have been published by the club yet.</div>
        )}
      </section>
    </>
  );
}
