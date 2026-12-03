import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getPlayers } from "@/lib/data";
import { formatDate } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getPlayers()).map((player) => ({ slug: player.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const player = (await getPlayers()).find((item) => item.slug === slug);
  if (!player) return { title: "Player not found" };
  return {
    title: `${player.full_name} · ${player.position}`,
    description: player.biography || `Meet ${player.full_name}, number ${player.shirt_number} for Football Club.`,
    openGraph: { title: `${player.full_name} | Football Club`, description: player.biography || `Football Club player profile for ${player.full_name}.`, images: player.avatar_url ? [player.avatar_url] : [] },
  };
}

export default async function PlayerPage({ params }: Props) {
  const { slug } = await params;
  const player = (await getPlayers()).find((item) => item.slug === slug);
  if (!player) notFound();
  const stats = player.player_statistics;
  const image = player.avatar_url || "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=1600&q=90";
  return (
    <>
      <section className="profile-hero">
        <Image src={image} alt={`Portrait of ${player.full_name}`} fill priority sizes="100vw" />
        <div className="page-wrap profile-content">
          <Link href="/squad" className="text-link" style={{ marginBottom: 15 }}><ArrowLeft size={14} /> Back to squad</Link>
          <div><span className="eyebrow">{player.position} · First team</span><h1 className="display">{player.full_name.split(" ")[0]}<br /><span className="nickname">{player.full_name.split(" ").slice(1).join(" ")}</span></h1>{player.nickname && <p style={{ position: "relative", margin: "15px 0 0", color: "#ddd", fontSize: 13 }}>Nickname · {player.nickname}</p>}</div>
          <div className="profile-number">{String(player.shirt_number).padStart(2, "0")}</div>
          <div className="profile-facts">
            <div><small>Squad number</small><strong>{String(player.shirt_number).padStart(2, "0")}</strong></div>
            <div><small>Position</small><strong>{player.position}</strong></div>
            <div><small>Date of birth</small><strong>{formatDate(player.date_of_birth)}</strong></div>
            {player.height_cm && <div><small>Height</small><strong>{player.height_cm} cm</strong></div>}
            {player.preferred_foot && <div><small>Preferred foot</small><strong>{player.preferred_foot}</strong></div>}
          </div>
        </div>
      </section>
      <section className="page-wrap profile-details">
        <div><span className="eyebrow">The person behind the number</span><h2 className="display">In their<br />own words.</h2></div>
        <div><p>{player.biography || `${player.full_name} is part of the Football Club first team. Player profile information will be updated by the club.`}</p>
          {player.achievements && <div style={{ marginTop: 32 }}><span className="eyebrow">Club achievements</span><p style={{ whiteSpace: "pre-line" }}>{player.achievements}</p></div>}
          {stats && (stats.matches_played !== null || stats.goals !== null || stats.assists !== null || stats.clean_sheets !== null) && (
            <div className="profile-stats">
              {stats.matches_played !== null && <div><strong>{stats.matches_played}</strong><span>Appearances</span></div>}
              {stats.goals !== null && <div><strong>{stats.goals}</strong><span>Goals</span></div>}
              {stats.assists !== null && <div><strong>{stats.assists}</strong><span>Assists</span></div>}
              {stats.clean_sheets !== null && <div><strong>{stats.clean_sheets}</strong><span>Clean sheets</span></div>}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
