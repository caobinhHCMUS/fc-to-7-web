import { saveSettingsAction } from "@/features/admin/actions";
import { CompressedImageForm } from "@/components/admin/compressed-image-form";
import { requireAdmin } from "@/lib/auth/admin";

export default async function AdminSettingsPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams;
  const { supabase } = await requireAdmin();
  const { data: settings, error } = await supabase.from("club_settings").select("*").limit(1).maybeSingle();
  if (error) throw new Error(`Chưa thể tải cài đặt CLB: ${error.message}`);
  return (
    <>
      <h1>Cài đặt CLB</h1><p className="admin-subtitle">Quản lý nhận diện và thông tin liên hệ công khai của câu lạc bộ.</p>
      {status === "saved" && <p className="form-success" role="status">Đã lưu cài đặt CLB.</p>}
      <div className="admin-card">
        <CompressedImageForm className="admin-form" action={saveSettingsAction} submitLabel="Lưu cài đặt">
          <input type="hidden" name="existing_logo" value={settings?.club_logo || ""} />
          <label>Tên CLB<input name="club_name" required maxLength={100} defaultValue={settings?.club_name || "FC Tổ 7"} /></label>
          <label>Màu nhận diện<input name="primary_color" type="color" defaultValue={settings?.primary_color || "#e23b32"} /></label>
          <label className="full">Giới thiệu về CLB<textarea name="club_description" maxLength={2000} defaultValue={settings?.club_description || ""} /></label>
          <label>Logo CLB<input name="club_logo" type="file" accept="image/jpeg,image/png,image/webp,image/avif" /><span style={{ color: "#777", fontSize: 10, fontWeight: 400 }}>Ảnh sẽ tự động thu nhỏ và nén xuống dưới 800 KB.</span></label>
          <label>Đường dẫn Facebook<input name="facebook_url" type="url" defaultValue={settings?.facebook_url || ""} placeholder="https://facebook.com/clb" /></label>
          <label>Đường dẫn Instagram<input name="instagram_url" type="url" defaultValue={settings?.instagram_url || ""} placeholder="https://instagram.com/clb" /></label>
        </CompressedImageForm>
      </div>
    </>
  );
}
