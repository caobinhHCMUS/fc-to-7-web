"use client";

import { useActionState, useRef, useState } from "react";
import Link from "next/link";
import { savePlayerAction } from "@/features/admin/actions";
import { compressImage } from "@/lib/compressImage";
import type { Player, PlayerStatistics } from "@/types/database";

type PlayerFormValues = {
  full_name: string;
  nickname: string;
  shirt_number: string;
  position: string;
  date_of_birth: string;
  height_cm: string;
  preferred_foot: string;
  biography: string;
  achievements: string;
  is_featured: boolean;
  matches_played: string;
  goals: string;
  assists: string;
  clean_sheets: string;
};

const initialActionState = { error: null as string | null };

export function PlayerForm({ player, stats }: { player?: Player; stats?: PlayerStatistics | null }) {
  const selectedAvatar = useRef<File | null>(null);
  const avatarCompressionRun = useRef(0);
  const [compressingAvatar, setCompressingAvatar] = useState(false);
  const [avatarError, setAvatarError] = useState<string | null>(null);
  const [state, formAction, pending] = useActionState(async (previousState: { error: string | null }, formData: FormData) => {
    if (selectedAvatar.current) formData.set("avatar", selectedAvatar.current, selectedAvatar.current.name);
    return savePlayerAction(previousState, formData);
  }, initialActionState);
  const [values, setValues] = useState<PlayerFormValues>({
    full_name: player?.full_name || "",
    nickname: player?.nickname || "",
    shirt_number: player ? String(player.shirt_number) : "",
    position: player?.position || "Forward",
    date_of_birth: player?.date_of_birth || "",
    height_cm: player?.height_cm ? String(player.height_cm) : "",
    preferred_foot: player?.preferred_foot || "",
    biography: player?.biography || "",
    achievements: player?.achievements || "",
    is_featured: player?.is_featured || false,
    matches_played: stats?.matches_played == null ? "" : String(stats.matches_played),
    goals: stats?.goals == null ? "" : String(stats.goals),
    assists: stats?.assists == null ? "" : String(stats.assists),
    clean_sheets: stats?.clean_sheets == null ? "" : String(stats.clean_sheets),
  });

  function update<K extends keyof PlayerFormValues>(key: K, value: PlayerFormValues[K]) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  async function compressAvatar(file: File | null, input: HTMLInputElement) {
    const run = avatarCompressionRun.current + 1;
    avatarCompressionRun.current = run;
    selectedAvatar.current = null;
    setAvatarError(null);
    if (!file) {
      setCompressingAvatar(false);
      return;
    }

    setCompressingAvatar(true);
    try {
      const compressed = await compressImage(file);
      if (avatarCompressionRun.current === run) selectedAvatar.current = compressed;
    } catch (error) {
      if (avatarCompressionRun.current === run) {
        input.value = "";
        setAvatarError(error instanceof Error ? error.message : "Không thể nén ảnh đã chọn.");
      }
    } finally {
      if (avatarCompressionRun.current === run) setCompressingAvatar(false);
    }
  }

  return (
    <form className="admin-form" action={formAction}>
      {player && <><input type="hidden" name="player_id" value={player.id} /><input type="hidden" name="existing_avatar" value={player.avatar_url || ""} /></>}
      {state.error && <p className="form-error full" role="alert">{state.error}</p>}
      {avatarError && <p className="form-error full" role="alert">{avatarError}</p>}
      <label>Họ và tên<input name="full_name" required minLength={2} maxLength={100} value={values.full_name} onChange={(event) => update("full_name", event.target.value)} /></label>
      <label>Biệt danh<input name="nickname" maxLength={80} value={values.nickname} onChange={(event) => update("nickname", event.target.value)} /></label>
      <label>Số áo<input type="number" name="shirt_number" min={0} max={99} required value={values.shirt_number} onChange={(event) => update("shirt_number", event.target.value)} /></label>
      <label>Vị trí<select name="position" required value={values.position} onChange={(event) => update("position", event.target.value)}><option value="Goalkeeper">Thủ môn</option><option value="Defender">Hậu vệ</option><option value="Midfielder">Tiền vệ</option><option value="Forward">Tiền đạo</option></select></label>
      <label>Ngày sinh<input type="date" name="date_of_birth" value={values.date_of_birth} onChange={(event) => update("date_of_birth", event.target.value)} /></label>
      <label>Chiều cao (cm)<input type="number" name="height_cm" min={100} max={250} value={values.height_cm} onChange={(event) => update("height_cm", event.target.value)} /></label>
      <label>Chân thuận<select name="preferred_foot" value={values.preferred_foot} onChange={(event) => update("preferred_foot", event.target.value)}><option value="">Chưa cập nhật</option><option value="Right">Chân phải</option><option value="Left">Chân trái</option><option value="Both">Hai chân</option></select></label>
      <label>Ảnh cầu thủ<input type="file" name="avatar" accept="image/jpeg,image/png,image/webp,image/avif" onChange={(event) => { void compressAvatar(event.currentTarget.files?.[0] || null, event.currentTarget); }} /><span style={{ color: "#777", fontSize: 10, fontWeight: 400 }}>Ảnh JPG, PNG, WebP hoặc AVIF; sẽ tự động nén xuống dưới 800 KB. Không chọn ảnh để giữ ảnh hiện tại.</span></label>
      <label className="full">Giới thiệu<textarea name="biography" maxLength={3000} value={values.biography} onChange={(event) => update("biography", event.target.value)} /></label>
      <label className="full">Thành tích<textarea name="achievements" maxLength={1500} value={values.achievements} onChange={(event) => update("achievements", event.target.value)} placeholder="Nhập thành tích đã được xác nhận, mỗi dòng một nội dung." /></label>
      <label className="full" style={{ display: "flex", alignItems: "center", gap: 9 }}><input type="checkbox" name="is_featured" checked={values.is_featured} onChange={(event) => update("is_featured", event.target.checked)} style={{ width: 16, minHeight: 16 }} /> Đưa cầu thủ lên trang chủ</label>
      <div className="full"><h2 style={{ margin: "5px 0", fontSize: 15 }}>Thống kê</h2><p style={{ margin: "0 0 12px", color: "#777", fontSize: 11 }}>Chỉ nhập số liệu đã được xác nhận. Để trống nếu chưa có thông tin.</p></div>
      <label>Số trận ra sân<input type="number" name="matches_played" min={0} value={values.matches_played} onChange={(event) => update("matches_played", event.target.value)} /></label>
      <label>Bàn thắng<input type="number" name="goals" min={0} value={values.goals} onChange={(event) => update("goals", event.target.value)} /></label>
      <label>Kiến tạo<input type="number" name="assists" min={0} value={values.assists} onChange={(event) => update("assists", event.target.value)} /></label>
      <label>Trận giữ sạch lưới<input type="number" name="clean_sheets" min={0} value={values.clean_sheets} onChange={(event) => update("clean_sheets", event.target.value)} /></label>
      <div className="full" style={{ display: "flex", gap: 12, alignItems: "center" }}><button type="submit" className="red-button" disabled={pending || compressingAvatar || !!avatarError}>{compressingAvatar ? "Đang nén ảnh…" : pending ? "Đang lưu…" : "Lưu cầu thủ"}</button><Link href="/admin/players" style={{ color: "#777", fontSize: 12 }}>Hủy</Link></div>
    </form>
  );
}
