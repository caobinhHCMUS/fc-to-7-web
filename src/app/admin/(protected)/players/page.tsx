import Link from "next/link";
import { deletePlayerAction } from "@/features/admin/actions";
import { requireAdmin } from "@/lib/auth/admin";

export default async function AdminPlayersPage() {
  const { supabase } = await requireAdmin();
  const { data: players, error } = await supabase.from("players").select("id, full_name, shirt_number, position, is_featured").order("shirt_number");
  if (error) throw new Error(`Could not load players: ${error.message}`);
  return (
    <>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 15, alignItems: "center" }}><h1>Players</h1><Link href="/admin/players/new" className="red-button">Add player</Link></div>
      <p className="admin-subtitle">Manage first team profiles, player details, and squad numbers.</p>
      <div className="admin-card" style={{ overflowX: "auto" }}>
        {players?.length ? <table className="admin-table"><thead><tr><th>No.</th><th>Name</th><th>Position</th><th>Featured</th><th>Actions</th></tr></thead><tbody>
          {players.map((player) => <tr key={player.id}><td>{String(player.shirt_number).padStart(2, "0")}</td><td>{player.full_name}</td><td>{player.position}</td><td>{player.is_featured ? "Yes" : "—"}</td><td style={{ display: "flex", gap: 12 }}><Link href={`/admin/players/${player.id}/edit`} style={{ color: "#333", fontWeight: 700 }}>Edit</Link><form action={deletePlayerAction}><input type="hidden" name="player_id" value={player.id} /><button className="admin-action" type="submit">Delete</button></form></td></tr>)}
        </tbody></table> : <div className="empty-state">No players yet. Add your first squad profile.</div>}
      </div>
    </>
  );
}
