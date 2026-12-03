import Link from "next/link";
import { deletePlayerAction } from "@/features/admin/actions";
import { requireAdmin } from "@/lib/auth/admin";
import { ConfirmDeleteButton } from "@/components/admin/confirm-delete-button";
import { positionLabel } from "@/lib/utils";

const statusMessages: Record<string, string> = {
  "player-saved": "Đã lưu thông tin cầu thủ.",
  "player-deleted": "Đã xóa cầu thủ.",
};

export default async function AdminPlayersPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams;
  const { supabase } = await requireAdmin();
  const { data: players, error } = await supabase.from("players").select("id, full_name, shirt_number, position, is_featured").order("shirt_number");
  if (error) throw new Error(`Không thể tải danh sách cầu thủ: ${error.message}`);
  return (
    <>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 15, alignItems: "center" }}><h1>Cầu thủ</h1><Link href="/admin/players/new" className="red-button">Thêm cầu thủ</Link></div>
      <p className="admin-subtitle">Quản lý hồ sơ, thông tin và số áo của các cầu thủ đội một.</p>
      {status && statusMessages[status] && <p className="form-success" role="status">{statusMessages[status]}</p>}
      <div className="admin-card" style={{ overflowX: "auto" }}>
        {players?.length ? <table className="admin-table"><thead><tr><th>Số áo</th><th>Họ tên</th><th>Vị trí</th><th>Nổi bật</th><th>Thao tác</th></tr></thead><tbody>
          {players.map((player) => <tr key={player.id}><td>{String(player.shirt_number).padStart(2, "0")}</td><td>{player.full_name}</td><td>{positionLabel(player.position)}</td><td>{player.is_featured ? "Có" : "—"}</td><td style={{ display: "flex", gap: 12 }}><Link href={`/admin/players/${player.id}/edit`} style={{ color: "#333", fontWeight: 700 }}>Chỉnh sửa</Link><form action={deletePlayerAction}><input type="hidden" name="player_id" value={player.id} /><ConfirmDeleteButton className="admin-action">Xóa</ConfirmDeleteButton></form></td></tr>)}
        </tbody></table> : <div className="empty-state">Chưa có cầu thủ. Hãy thêm hồ sơ đầu tiên cho đội hình.</div>}
      </div>
    </>
  );
}
