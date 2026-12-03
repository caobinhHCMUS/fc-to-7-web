import Link from "next/link";
import { getPlayers } from "@/lib/data";
import { requireAdmin } from "@/lib/auth/admin";

export default async function AdminDashboardPage() {
  const { supabase } = await requireAdmin();
  const [players, albums, photos, squad] = await Promise.all([
    supabase.from("players").select("id, position", { count: "exact" }),
    supabase.from("gallery_albums").select("id", { count: "exact", head: true }),
    supabase.from("gallery_photos").select("id", { count: "exact", head: true }),
    getPlayers(),
  ]);
  if (players.error) throw new Error(`Could not load player dashboard: ${players.error.message}`);
  if (albums.error) throw new Error(`Could not load album dashboard: ${albums.error.message}`);
  if (photos.error) throw new Error(`Could not load photo dashboard: ${photos.error.message}`);
  const countByPosition = ["Goalkeeper", "Defender", "Midfielder", "Forward"].map((position) => ({
    position,
    count: (players.data ?? []).filter((player) => player.position === position).length,
  }));
  return (
    <>
      <h1>Club overview</h1>
      <p className="admin-subtitle">A quick look at your club website.</p>
      <div className="metric-grid">
        <div className="admin-card metric-card"><span>First team players</span><strong>{players.count ?? 0}</strong></div>
        <div className="admin-card metric-card"><span>Photo albums</span><strong>{albums.count ?? 0}</strong></div>
        <div className="admin-card metric-card"><span>Gallery photographs</span><strong>{photos.count ?? 0}</strong></div>
        <div className="admin-card metric-card"><span>Featured players</span><strong>{squad.filter((player) => player.is_featured).length}</strong></div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 14 }}>
        <section className="admin-card">
          <h2 style={{ margin: "0 0 15px", fontSize: 15 }}>Squad by position</h2>
          {countByPosition.map(({ position, count }) => <div key={position} style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderTop: "1px solid #eee", fontSize: 12 }}><span>{position}</span><strong>{count}</strong></div>)}
        </section>
        <section className="admin-card">
          <h2 style={{ margin: "0 0 8px", fontSize: 15 }}>Quick actions</h2>
          <p style={{ color: "#777", fontSize: 12, lineHeight: 1.6 }}>Keep your club website up to date.</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 9, marginTop: 18 }}>
            <Link href="/admin/players/new" className="red-button" style={{ minHeight: 39 }}>Add a player</Link>
            <Link href="/admin/gallery" className="outline-button" style={{ minHeight: 39, borderColor: "#ccc", color: "#333" }}>Manage gallery</Link>
          </div>
        </section>
      </div>
    </>
  );
}
