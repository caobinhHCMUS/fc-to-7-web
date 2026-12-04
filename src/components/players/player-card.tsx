import Image from "next/image";
import Link from "next/link";
import type { Player } from "@/types/database";
import { positionLabel } from "@/lib/utils";

export function PlayerCard({ player }: { player: Player }) {
  const image = player.avatar_url || "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=700&q=85";
  const displayName = player.nickname?.trim() || player.full_name;
  const [first, ...rest] = displayName.split(" ");
  return (
    <Link className="player-card" href={`/players/${player.slug}`} aria-label={`Xem hồ sơ cầu thủ ${player.full_name}`}>
      <div className="player-card-image">
        <Image src={image} alt={`Ảnh cầu thủ ${player.full_name}`} fill sizes="(max-width: 650px) 48vw, (max-width: 900px) 48vw, 25vw" />
      </div>
      <span className="player-card-number">{String(player.shirt_number).padStart(2, "0")}</span>
      <div className="player-card-info">
        <small>{positionLabel(player.position)}{player.is_featured ? " · Nổi bật" : ""}</small>
        <h3>{first}{rest.length > 0 && <> <span>{rest.join(" ")}</span></>}</h3>
      </div>
    </Link>
  );
}
