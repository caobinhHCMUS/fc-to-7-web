import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/public";

export async function requireAdmin() {
  if (!isSupabaseConfigured()) redirect("/admin/login?error=setup");
  const supabase = await createSupabaseServerClient();
  const { data: { user }, error: userError } = await supabase.auth.getUser();
  if (userError || !user) redirect("/admin/login");

  const { data: profile, error } = await supabase
    .from("admin_profiles")
    .select("role")
    .eq("user_id", user.id)
    .maybeSingle();

  if (error) throw new Error(`Không thể xác minh quyền quản trị: ${error.message}`);
  if (!profile || !["admin", "editor"].includes(profile.role)) redirect("/admin/login?error=unauthorized");
  return { supabase, user, profile };
}
