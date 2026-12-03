import Link from "next/link";
import { getPlayers } from "@/lib/data";
import { requireAdmin } from "@/lib/auth/admin";
import { positionLabel } from "@/lib/utils";
import type { Position } from "@/types/database";

export default async function AdminDashboardPage() {
  const { supabase } = await requireAdmin();
  const [players, albums, photos, squad] = await Promise.all([
    supabase.from("players").select("id, position", { count: "exact" }),
    supabase.from("gallery_albums").select("id", { count: "exact", head: true }),
    supabase.from("gallery_photos").select("id", { count: "exact", head: true }),
    getPlayers(),
  ]);
  if (players.error) throw new Error(`Không thể tải tổng quan cầu thủ: ${players.error.message}`);
  if (albums.error) throw new Error(`Không thể tải tổng quan album: ${albums.error.message}`);
  if (photos.error) throw new Error(`Không thể tải tổng quan ảnh: ${photos.error.message}`);
  const positions: Position[] = ["Goalkeeper", "Defender", "Midfielder", "Forward"];
  const countByPosition = positions.map((position) => ({
    position,
    count: (players.data ?? []).filter((player) => player.position === position).length,
  }));
  return (
    <>
      <h1>Tổng quan CLB</h1>
      <p className="admin-subtitle">Tình hình nội dung trên website câu lạc bộ.</p>
      <div className="metric-grid">
        <div className="admin-card metric-card"><span>Cầu thủ đội một</span><strong>{players.count ?? 0}</strong></div>
        <div className="admin-card metric-card"><span>Album ảnh</span><strong>{albums.count ?? 0}</strong></div>
        <div className="admin-card metric-card"><span>Ảnh trong thư viện</span><strong>{photos.count ?? 0}</strong></div>
        <div className="admin-card metric-card"><span>Cầu thủ nổi bật</span><strong>{squad.filter((player) => player.is_featured).length}</strong></div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 14 }}>
        <section className="admin-card">
          <h2 style={{ margin: "0 0 15px", fontSize: 15 }}>Đội hình theo vị trí</h2>
          {countByPosition.map(({ position, count }) => <div key={position} style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderTop: "1px solid #eee", fontSize: 12 }}><span>{positionLabel(position)}</span><strong>{count}</strong></div>)}
        </section>
        <section className="admin-card">
          <h2 style={{ margin: "0 0 8px", fontSize: 15 }}>Thao tác nhanh</h2>
          <p style={{ color: "#777", fontSize: 12, lineHeight: 1.6 }}>Cập nhật nội dung website câu lạc bộ.</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 9, marginTop: 18 }}>
            <Link href="/admin/players/new" className="red-button" style={{ minHeight: 39 }}>Thêm cầu thủ</Link>
            <Link href="/admin/gallery" className="outline-button" style={{ minHeight: 39, borderColor: "#ccc", color: "#333" }}>Quản lý ảnh</Link>
          </div>
        </section>
      </div>
    </>
  );
}
