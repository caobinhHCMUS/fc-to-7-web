import type { Metadata } from "next";
import Image from "next/image";
import { SquadBrowser } from "@/components/players/squad-browser";
import { getPlayers } from "@/lib/data";

export const metadata: Metadata = { title: "The Squad", description: "Meet the Football Club first team squad." };

export default async function SquadPage() {
  const players = await getPlayers();
  return (
    <>
      <section className="page-hero">
        <Image src="https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=1800&q=80" alt="" fill sizes="100vw" priority />
        <div className="page-wrap page-hero-content"><span className="eyebrow">Every player. One team.</span><h1 className="display">The squad</h1><p>Different stories, one shirt. Get to know the players who give everything for the badge.</p></div>
      </section>
      <section className="page-wrap squad-section">
        <div className="section-heading"><div><span className="eyebrow">First team · {players.length} players</span><h2 className="display">Meet the team</h2></div></div>
        <SquadBrowser players={players} />
      </section>
    </>
  );
}
