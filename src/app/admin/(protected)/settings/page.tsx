import { saveSettingsAction } from "@/features/admin/actions";
import { requireAdmin } from "@/lib/auth/admin";

export default async function AdminSettingsPage() {
  const { supabase } = await requireAdmin();
  const { data: settings, error } = await supabase.from("club_settings").select("*").limit(1).maybeSingle();
  if (error) throw new Error(`Could not load club settings: ${error.message}`);
  return (
    <>
      <h1>Club settings</h1><p className="admin-subtitle">Manage your club identity and public contact links.</p>
      <div className="admin-card">
        <form className="admin-form" action={saveSettingsAction}>
          <input type="hidden" name="existing_logo" value={settings?.club_logo || ""} />
          <label>Club name<input name="club_name" required maxLength={100} defaultValue={settings?.club_name || "FOOTBALL CLUB"} /></label>
          <label>Primary color<input name="primary_color" type="color" defaultValue={settings?.primary_color || "#e23b32"} /></label>
          <label className="full">Club description<textarea name="club_description" maxLength={2000} defaultValue={settings?.club_description || ""} /></label>
          <label>Club logo<input name="club_logo" type="file" accept="image/jpeg,image/png,image/webp,image/avif" /></label>
          <label>Facebook URL<input name="facebook_url" type="url" defaultValue={settings?.facebook_url || ""} placeholder="https://facebook.com/yourclub" /></label>
          <label>Instagram URL<input name="instagram_url" type="url" defaultValue={settings?.instagram_url || ""} placeholder="https://instagram.com/yourclub" /></label>
          <button type="submit" className="red-button">Save settings</button>
        </form>
      </div>
    </>
  );
}
