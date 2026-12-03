import { notFound } from "next/navigation";
import { PlayerForm } from "../../player-form";
import { requireAdmin } from "@/lib/auth/admin";

type Props = { params: Promise<{ id: string }> };

export default async function EditPlayerPage({ params }: Props) {
  const { id } = await params;
  const { supabase } = await requireAdmin();
  const { data: player, error } = await supabase.from("players").select("*").eq("id", id).maybeSingle();
  if (error) throw new Error(`Could not load player: ${error.message}`);
  if (!player) notFound();
  const { data: stats, error: statsError } = await supabase.from("player_statistics").select("*").eq("player_id", id).maybeSingle();
  if (statsError) throw new Error(`Could not load player statistics: ${statsError.message}`);
  return <><h1>Edit player</h1><p className="admin-subtitle">Update {player.full_name}&apos;s profile and squad information.</p><div className="admin-card"><PlayerForm player={player} stats={stats} /></div></>;
}
