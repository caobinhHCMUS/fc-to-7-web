import Image from "next/image";
import Link from "next/link";
import type { Player } from "@/types/database";

export function PlayerCard({ player }: { player: Player }) {
  const image = player.avatar_url || "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=700&q=85";
  const [first, ...rest] = player.full_name.split(" ");
  return (
    <Link className="player-card" href={`/players/${player.slug}`} aria-label={`View ${player.full_name} player profile`}>
      <div className="player-card-image">
        <Image src={image} alt={`Portrait of ${player.full_name}`} fill sizes="(max-width: 650px) 48vw, (max-width: 900px) 48vw, 25vw" />
      </div>
      <span className="player-card-number">{String(player.shirt_number).padStart(2, "0")}</span>
      <div className="player-card-info">
        <small>{player.position}{player.is_featured ? " · Featured" : ""}</small>
        <h3>{first} <span>{rest.join(" ")}</span></h3>
      </div>
    </Link>
  );
}
