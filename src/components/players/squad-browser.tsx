"use client";

import { Search, ArrowDownWideNarrow } from "lucide-react";
import { useMemo, useState } from "react";
import { PlayerCard } from "@/components/players/player-card";
import type { Player, Position } from "@/types/database";

const filters = ["All", "Goalkeeper", "Defender", "Midfielder", "Forward"] as const;

export function SquadBrowser({ players }: { players: Player[] }) {
  const [position, setPosition] = useState<(typeof filters)[number]>("All");
  const [query, setQuery] = useState("");
  const [ascending, setAscending] = useState(true);
  const shown = useMemo(() => players
    .filter((player) => position === "All" || player.position === (position as Position))
    .filter((player) => `${player.full_name} ${player.nickname ?? ""}`.toLowerCase().includes(query.toLowerCase().trim()))
    .sort((a, b) => ascending ? a.shirt_number - b.shirt_number : b.shirt_number - a.shirt_number),
  [players, position, query, ascending]);

  return (
    <>
      <div className="squad-controls">
        <label style={{ position: "relative" }}>
          <Search size={16} style={{ position: "absolute", left: 13, top: 14, color: "#999" }} />
          <input className="control-input" style={{ paddingLeft: 39 }} type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find a player" aria-label="Search players by name" />
        </label>
        <div className="filter-group" role="group" aria-label="Filter by position">
          {filters.map((filter) => (
            <button type="button" key={filter} onClick={() => setPosition(filter)} className={`filter-button${position === filter ? " active" : ""}`} aria-pressed={position === filter}>
              {filter === "Goalkeeper" ? "Keeper" : filter}
            </button>
          ))}
          <button type="button" className="filter-button" onClick={() => setAscending(!ascending)} aria-label={`Sort shirt numbers ${ascending ? "descending" : "ascending"}`}>
            <ArrowDownWideNarrow size={14} /> No. {ascending ? "↑" : "↓"}
          </button>
        </div>
      </div>
      {shown.length ? (
        <div className="squad-page-grid">{shown.map((player) => <PlayerCard player={player} key={player.id} />)}</div>
      ) : (
        <div className="empty-state">No players match that search. Try another name or position.</div>
      )}
    </>
  );
}
