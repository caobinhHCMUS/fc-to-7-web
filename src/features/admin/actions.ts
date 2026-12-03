"use server";

import { z } from "zod";
import { revalidatePath, revalidateTag } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { slugify } from "@/lib/utils";

const playerSchema = z.object({
  full_name: z.string().trim().min(2, "Họ và tên cần có ít nhất 2 ký tự.").max(100, "Họ và tên không được vượt quá 100 ký tự."),
  nickname: z.string().trim().max(80, "Biệt danh không được vượt quá 80 ký tự."),
  shirt_number: z.string().regex(/^(0|[1-9]\d?)$/, "Số áo phải là số nguyên từ 0 đến 99.").transform(Number).pipe(z.number().int().min(0).max(99)),
  position: z.enum(["Goalkeeper", "Defender", "Midfielder", "Forward"], { error: "Vui lòng chọn vị trí hợp lệ." }),
  date_of_birth: z.string().refine((value) => {
    if (!value) return true;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const parsedDate = new Date(`${value}T00:00:00.000Z`);
    return !Number.isNaN(parsedDate.getTime()) && parsedDate.toISOString().slice(0, 10) === value;
  }, "Ngày sinh không hợp lệ."),
  height_cm: z.string(),
  preferred_foot: z.enum(["", "Right", "Left", "Both"], { error: "Vui lòng chọn chân thuận hợp lệ." }),
  biography: z.string().trim().max(3000, "Phần giới thiệu không được vượt quá 3.000 ký tự."),
  achievements: z.string().trim().max(1500, "Thành tích không được vượt quá 1.500 ký tự."),
  is_featured: z.string(),
});

const statSchema = z.object({
  matches_played: z.string(),
  goals: z.string(),
  assists: z.string(),
  clean_sheets: z.string(),
});

function nullableNumber(value: string) {
  if (!value) return null;
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed >= 0 ? parsed : undefined;
}

async function uploadImage(supabase: Awaited<ReturnType<typeof createSupabaseServerClient>>, file: FormDataEntryValue | null, bucket: string) {
  if (!(file instanceof File) || file.size === 0) return null;
  const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/avif"];
  if (!allowedTypes.includes(file.type)) throw new Error("Vui lòng chọn ảnh JPG, PNG, WebP hoặc AVIF.");
  if (file.size > 4 * 1024 * 1024) throw new Error("Ảnh vượt quá dung lượng tối đa 4 MB. Vui lòng chọn ảnh nhỏ hơn.");
  const extension = file.type.split("/")[1].replace("jpeg", "jpg");
  const safeName = slugify(file.name.replace(/\.[^.]+$/, "")) || "anh";
  const path = `${safeName}-${crypto.randomUUID()}.${extension}`;
  const { error } = await supabase.storage.from(bucket).upload(path, file, { contentType: file.type, upsert: false });
  if (error) throw new Error(`Tải ảnh lên không thành công: ${error.message}`);
  return supabase.storage.from(bucket).getPublicUrl(path).data.publicUrl;
}

async function uniquePlayerSlug(
  supabase: Awaited<ReturnType<typeof createSupabaseServerClient>>,
  fullName: string,
  playerId: string,
) {
  const baseSlug = slugify(fullName) || "cau-thu";
  for (let suffix = 1; ; suffix += 1) {
    const candidate = suffix === 1 ? baseSlug : `${baseSlug}-${suffix}`;
    const lookup = supabase.from("players").select("id").eq("slug", candidate);
    const { data, error } = await (playerId ? lookup.neq("id", playerId) : lookup).maybeSingle();
    if (error) throw new Error(`Không thể kiểm tra đường dẫn hồ sơ: ${error.message}`);
    if (!data) return candidate;
  }
}

function playerSaveError(error: unknown) {
  const detail = error instanceof Error ? error.message : String(error);
  if (detail.includes("players_slug_key") || detail.includes("duplicate key")) {
    return `Đường dẫn hồ sơ đã được sử dụng. Vui lòng kiểm tra tên cầu thủ và thử lại. Chi tiết: ${detail}`;
  }
  if (detail.includes("42501") || /row-level security|permission denied/i.test(detail)) {
    return `Supabase từ chối thao tác do quyền truy cập hoặc chính sách RLS. Hãy xác nhận tài khoản có quyền quản trị. Chi tiết: ${detail}`;
  }
  return `Không thể lưu cầu thủ. Chi tiết lỗi: ${detail}`;
}

export async function signInAction(formData: FormData) {
  const email = String(formData.get("email") || "").trim();
  const password = String(formData.get("password") || "");
  const validated = z.object({ email: z.string().email(), password: z.string().min(1) }).safeParse({ email, password });
  if (!validated.success) redirect("/admin/login?error=invalid");
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.signInWithPassword(validated.data);
  if (error || !data.user) redirect("/admin/login?error=credentials");
  const { data: profile, error: profileError } = await supabase.from("admin_profiles").select("role").eq("user_id", data.user.id).maybeSingle();
  if (profileError) throw new Error(`Không thể xác minh tài khoản quản trị: ${profileError.message}`);
  if (!profile || !["admin", "editor"].includes(profile.role)) {
    await supabase.auth.signOut();
    redirect("/admin/login?error=unauthorized");
  }
  redirect("/admin");
}

export async function signOutAction() {
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.signOut();
  if (error) throw new Error(`Không thể đăng xuất: ${error.message}`);
  redirect("/admin/login");
}

export async function savePlayerAction(_previousState: { error: string | null }, formData: FormData): Promise<{ error: string | null }> {
  const { supabase } = await requireAdmin();
  const playerId = String(formData.get("player_id") || "");
  const parsed = playerSchema.safeParse({
    full_name: formData.get("full_name"),
    nickname: formData.get("nickname") || "",
    shirt_number: formData.get("shirt_number"),
    position: formData.get("position"),
    date_of_birth: formData.get("date_of_birth") || "",
    height_cm: formData.get("height_cm") || "",
    preferred_foot: formData.get("preferred_foot") || "",
    biography: formData.get("biography") || "",
    achievements: formData.get("achievements") || "",
    is_featured: formData.get("is_featured") || "",
  });
  if (!parsed.success) return { error: parsed.error.issues[0]?.message || "Thông tin cầu thủ chưa hợp lệ. Vui lòng kiểm tra và thử lại." };
  const values = parsed.data;
  const height = nullableNumber(values.height_cm);
  if (height === undefined || (height !== null && (height < 100 || height > 250))) {
    return { error: "Chiều cao phải nằm trong khoảng 100–250 cm." };
  }
  const statsInput = statSchema.safeParse({
    matches_played: formData.get("matches_played") || "",
    goals: formData.get("goals") || "",
    assists: formData.get("assists") || "",
    clean_sheets: formData.get("clean_sheets") || "",
  });
  if (!statsInput.success) return { error: "Thống kê cầu thủ chưa hợp lệ." };
  const statValues = {
    matches_played: nullableNumber(statsInput.data.matches_played),
    goals: nullableNumber(statsInput.data.goals),
    assists: nullableNumber(statsInput.data.assists),
    clean_sheets: nullableNumber(statsInput.data.clean_sheets),
  };
  if (Object.values(statValues).some((value) => value === undefined)) {
    return { error: "Các chỉ số phải là số nguyên không âm." };
  }
  if (playerId && !z.string().uuid().safeParse(playerId).success) return { error: "Mã cầu thủ không hợp lệ." };

  try {
    const slug = await uniquePlayerSlug(supabase, values.full_name, playerId);
    const imageUrl = await uploadImage(supabase, formData.get("avatar"), "player-portraits");
    const playerData = {
      full_name: values.full_name,
      nickname: values.nickname || null,
      slug,
      shirt_number: values.shirt_number,
      position: values.position,
      date_of_birth: values.date_of_birth || null,
      height_cm: height,
      preferred_foot: values.preferred_foot || null,
      biography: values.biography || null,
      avatar_url: imageUrl || String(formData.get("existing_avatar") || "") || null,
      is_featured: values.is_featured === "on",
      achievements: values.achievements || null,
    };
    const query = playerId
      ? await supabase.from("players").update(playerData).eq("id", playerId).select("id").single()
      : await supabase.from("players").insert(playerData).select("id").single();
    if (query.error) throw new Error(query.error.message);

    if (Object.values(statValues).some((value) => value !== null)) {
      const { error } = await supabase.from("player_statistics").upsert(
        {
          player_id: query.data.id,
          matches_played: statValues.matches_played ?? null,
          goals: statValues.goals ?? null,
          assists: statValues.assists ?? null,
          clean_sheets: statValues.clean_sheets ?? null,
        },
        { onConflict: "player_id" },
      );
      if (error) throw new Error(`Hồ sơ đã lưu nhưng không thể lưu thống kê: ${error.message}`);
    } else if (playerId) {
      const { error } = await supabase.from("player_statistics").delete().eq("player_id", playerId);
      if (error) throw new Error(`Hồ sơ đã lưu nhưng không thể xóa thống kê cũ: ${error.message}`);
    }

    revalidatePath("/");
    revalidatePath("/squad");
    revalidatePath(`/players/${playerData.slug}`);
    revalidatePath("/admin");
    revalidatePath("/admin/players");
    revalidateTag("players", "max");
  } catch (error) {
    return { error: playerSaveError(error) };
  }
  redirect("/admin/players?status=player-saved");
}

export async function deletePlayerAction(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = String(formData.get("player_id") || "");
  if (!z.string().uuid().safeParse(id).success) throw new Error("Mã cầu thủ không hợp lệ.");
  const { error } = await supabase.from("players").delete().eq("id", id);
  if (error) throw new Error(`Không thể xóa cầu thủ: ${error.message}`);
  revalidatePath("/");
  revalidatePath("/squad");
  revalidatePath("/admin");
  revalidatePath("/admin/players");
  revalidateTag("players", "max");
  redirect("/admin/players?status=player-deleted");
}

export async function saveAlbumAction(formData: FormData) {
  const { supabase } = await requireAdmin();
  const albumId = String(formData.get("album_id") || "");
  if (albumId && !z.string().uuid().safeParse(albumId).success) throw new Error("Mã album không hợp lệ.");
  const parsed = z.object({ title: z.string().trim().min(2).max(100), description: z.string().trim().max(1000) })
    .safeParse({ title: formData.get("title"), description: formData.get("description") || "" });
  if (!parsed.success) throw new Error("Vui lòng nhập tên album hợp lệ và mô tả không quá 1.000 ký tự.");
  const cover = await uploadImage(supabase, formData.get("cover_image"), "gallery");
  const albumData = {
    title: parsed.data.title,
    description: parsed.data.description || null,
    cover_image: cover || String(formData.get("existing_cover") || "") || null,
  };
  const result = albumId
    ? await supabase.from("gallery_albums").update(albumData).eq("id", albumId)
    : await supabase.from("gallery_albums").insert(albumData);
  const { error } = result;
  if (error) throw new Error(`Không thể lưu album: ${error.message}`);
  revalidatePath("/gallery");
  revalidatePath("/admin/gallery");
  revalidateTag("gallery", "max");
  redirect("/admin/gallery?status=album-saved");
}

export async function deleteAlbumAction(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = String(formData.get("album_id") || "");
  if (!z.string().uuid().safeParse(id).success) throw new Error("Mã album không hợp lệ.");
  const { error } = await supabase.from("gallery_albums").delete().eq("id", id);
  if (error) throw new Error(`Không thể xóa album: ${error.message}`);
  revalidatePath("/gallery");
  revalidatePath("/admin/gallery");
  revalidateTag("gallery", "max");
  redirect("/admin/gallery?status=album-deleted");
}

export async function savePhotoAction(formData: FormData) {
  const { supabase } = await requireAdmin();
  const albumId = String(formData.get("album_id") || "");
  if (!z.string().uuid().safeParse(albumId).success) throw new Error("Vui lòng chọn album hợp lệ.");
  const caption = z.string().trim().max(240).safeParse(formData.get("caption") || "");
  if (!caption.success) throw new Error("Chú thích ảnh không được vượt quá 240 ký tự.");
  const imageUrl = await uploadImage(supabase, formData.get("image"), "gallery");
  if (!imageUrl) throw new Error("Vui lòng chọn ảnh cần tải lên.");
  const { error } = await supabase.from("gallery_photos").insert({ album_id: albumId, image_url: imageUrl, caption: caption.data || null });
  if (error) throw new Error(`Không thể lưu ảnh: ${error.message}`);
  revalidatePath("/gallery");
  revalidatePath("/admin/gallery");
  revalidateTag("gallery", "max");
  redirect("/admin/gallery?status=photo-saved");
}

export async function deletePhotoAction(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = String(formData.get("photo_id") || "");
  if (!z.string().uuid().safeParse(id).success) throw new Error("Mã ảnh không hợp lệ.");
  const { error } = await supabase.from("gallery_photos").delete().eq("id", id);
  if (error) throw new Error(`Không thể xóa ảnh: ${error.message}`);
  revalidatePath("/gallery");
  revalidatePath("/admin/gallery");
  revalidateTag("gallery", "max");
  redirect("/admin/gallery?status=photo-deleted");
}

export async function saveSettingsAction(formData: FormData) {
  const { supabase } = await requireAdmin();
  const parsed = z.object({
    club_name: z.string().trim().min(2).max(100),
    club_description: z.string().trim().max(2000),
    primary_color: z.string().regex(/^#[0-9a-fA-F]{6}$/),
    facebook_url: z.union([z.literal(""), z.string().url().refine((value) => /^https?:\/\//i.test(value))]),
    instagram_url: z.union([z.literal(""), z.string().url().refine((value) => /^https?:\/\//i.test(value))]),
  }).safeParse({
    club_name: formData.get("club_name"),
    club_description: formData.get("club_description") || "",
    primary_color: formData.get("primary_color"),
    facebook_url: formData.get("facebook_url") || "",
    instagram_url: formData.get("instagram_url") || "",
  });
  if (!parsed.success) throw new Error("Vui lòng kiểm tra tên CLB, màu nhận diện, phần giới thiệu và đường dẫn mạng xã hội.");
  const logo = await uploadImage(supabase, formData.get("club_logo"), "club-branding");
  const { data: existing, error: readError } = await supabase.from("club_settings").select("id").limit(1).maybeSingle();
  if (readError) throw new Error(`Không thể tải cài đặt CLB: ${readError.message}`);
  const settings = { ...parsed.data, club_logo: logo || String(formData.get("existing_logo") || "") || null };
  const result = existing
    ? await supabase.from("club_settings").update(settings).eq("id", existing.id)
    : await supabase.from("club_settings").insert(settings);
  if (result.error) throw new Error(`Không thể lưu cài đặt CLB: ${result.error.message}`);
  revalidatePath("/", "layout");
  revalidatePath("/admin/settings");
  revalidateTag("club-settings", "max");
  redirect("/admin/settings?status=saved");
}
