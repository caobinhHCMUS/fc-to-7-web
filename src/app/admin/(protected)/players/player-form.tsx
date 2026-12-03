import Link from "next/link";
import { savePlayerAction } from "@/features/admin/actions";
import type { Player, PlayerStatistics } from "@/types/database";

export function PlayerForm({ player, stats }: { player?: Player; stats?: PlayerStatistics | null }) {
  return (
    <form className="admin-form" action={savePlayerAction}>
      {player && <><input type="hidden" name="player_id" value={player.id} /><input type="hidden" name="existing_avatar" value={player.avatar_url || ""} /></>}
      <label>Full name<input name="full_name" required minLength={2} maxLength={100} defaultValue={player?.full_name} /></label>
      <label>Nickname<input name="nickname" maxLength={80} defaultValue={player?.nickname || ""} /></label>
      <label>Shirt number<input type="number" name="shirt_number" min={0} max={99} required defaultValue={player?.shirt_number} /></label>
      <label>Position<select name="position" required defaultValue={player?.position || "Forward"}><option>Goalkeeper</option><option>Defender</option><option>Midfielder</option><option>Forward</option></select></label>
      <label>Date of birth<input type="date" name="date_of_birth" defaultValue={player?.date_of_birth || ""} /></label>
      <label>Height (cm)<input type="number" name="height_cm" min={100} max={250} defaultValue={player?.height_cm || ""} /></label>
      <label>Preferred foot<select name="preferred_foot" defaultValue={player?.preferred_foot || ""}><option value="">Not specified</option><option>Right</option><option>Left</option><option>Both</option></select></label>
      <label>Player portrait<input type="file" name="avatar" accept="image/jpeg,image/png,image/webp,image/avif" /></label>
      <label className="full">Biography<textarea name="biography" maxLength={3000} defaultValue={player?.biography || ""} /></label>
      <label className="full">Achievements<textarea name="achievements" maxLength={1500} defaultValue={player?.achievements || ""} placeholder="Add verified player or club achievements, one per line." /></label>
      <label className="full" style={{ display: "flex", alignItems: "center", gap: 9 }}><input type="checkbox" name="is_featured" defaultChecked={player?.is_featured} style={{ width: 16, minHeight: 16 }} /> Feature this player on the homepage</label>
      <div className="full"><h2 style={{ margin: "5px 0", fontSize: 15 }}>Statistics</h2><p style={{ margin: "0 0 12px", color: "#777", fontSize: 11 }}>Only enter verified club statistics. Leave blank when unavailable.</p></div>
      <label>Matches played<input type="number" name="matches_played" min={0} defaultValue={stats?.matches_played ?? ""} /></label>
      <label>Goals<input type="number" name="goals" min={0} defaultValue={stats?.goals ?? ""} /></label>
      <label>Assists<input type="number" name="assists" min={0} defaultValue={stats?.assists ?? ""} /></label>
      <label>Clean sheets<input type="number" name="clean_sheets" min={0} defaultValue={stats?.clean_sheets ?? ""} /></label>
      <div className="full" style={{ display: "flex", gap: 12, alignItems: "center" }}><button type="submit" className="red-button">Save player</button><Link href="/admin/players" style={{ color: "#777", fontSize: 12 }}>Cancel</Link></div>
    </form>
  );
}
