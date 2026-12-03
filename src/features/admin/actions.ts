"use server";

import { z } from "zod";
import { revalidatePath, revalidateTag } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { slugify } from "@/lib/utils";

const playerSchema = z.object({
  full_name: z.string().trim().min(2).max(100),
  nickname: z.string().trim().max(80),
  shirt_number: z.string().regex(/^(0|[1-9]\d?)$/).transform(Number).pipe(z.number().int().min(0).max(99)),
  position: z.enum(["Goalkeeper", "Defender", "Midfielder", "Forward"]),
  date_of_birth: z.string().refine((value) => {
    if (!value) return true;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const parsedDate = new Date(`${value}T00:00:00.000Z`);
    return !Number.isNaN(parsedDate.getTime()) && parsedDate.toISOString().slice(0, 10) === value;
  }),
  height_cm: z.string(),
  preferred_foot: z.enum(["", "Right", "Left", "Both"]),
  biography: z.string().trim().max(3000),
  achievements: z.string().trim().max(1500),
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
  if (!allowedTypes.includes(file.type)) throw new Error("Choose a JPG, PNG, WebP, or AVIF image.");
  if (file.size > 5 * 1024 * 1024) throw new Error("Images must be 5 MB or smaller.");
  const extension = file.type.split("/")[1].replace("jpeg", "jpg");
  const path = `${crypto.randomUUID()}.${extension}`;
  const { error } = await supabase.storage.from(bucket).upload(path, file, { contentType: file.type, upsert: false });
  if (error) throw new Error(`Image upload failed: ${error.message}`);
  return supabase.storage.from(bucket).getPublicUrl(path).data.publicUrl;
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
  if (profileError) throw new Error(`Could not verify admin account: ${profileError.message}`);
  if (!profile || !["admin", "editor"].includes(profile.role)) {
    await supabase.auth.signOut();
    redirect("/admin/login?error=unauthorized");
  }
  redirect("/admin");
}

export async function signOutAction() {
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.signOut();
  if (error) throw new Error(`Could not sign out: ${error.message}`);
  redirect("/admin/login");
}

export async function savePlayerAction(formData: FormData) {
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
  if (!parsed.success) throw new Error("Please check the player details and try again.");
  const values = parsed.data;
  const height = nullableNumber(values.height_cm);
  if (height === undefined || (height !== null && (height < 100 || height > 250))) throw new Error("Height must be between 100 and 250 cm.");
  const imageUrl = await uploadImage(supabase, formData.get("avatar"), "player-portraits");
  const playerData = {
    full_name: values.full_name,
    nickname: values.nickname || null,
    slug: slugify(values.full_name),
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
  if (query.error) throw new Error(`Could not save player: ${query.error.message}`);

  const statsInput = statSchema.safeParse({
    matches_played: formData.get("matches_played") || "",
    goals: formData.get("goals") || "",
    assists: formData.get("assists") || "",
    clean_sheets: formData.get("clean_sheets") || "",
  });
  if (!statsInput.success) throw new Error("Player statistics are invalid.");
  const statValues = {
    matches_played: nullableNumber(statsInput.data.matches_played),
    goals: nullableNumber(statsInput.data.goals),
    assists: nullableNumber(statsInput.data.assists),
    clean_sheets: nullableNumber(statsInput.data.clean_sheets),
  };
  if (Object.values(statValues).some((value) => value === undefined)) throw new Error("Statistics must be whole numbers greater than or equal to zero.");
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
    if (error) throw new Error(`Player saved, but statistics could not be saved: ${error.message}`);
  } else if (playerId) {
    const { error } = await supabase.from("player_statistics").delete().eq("player_id", playerId);
    if (error) throw new Error(`Player saved, but statistics could not be cleared: ${error.message}`);
  }
  revalidatePath("/");
  revalidatePath("/squad");
  revalidatePath(`/players/${playerData.slug}`);
  revalidatePath("/admin");
  revalidatePath("/admin/players");
  revalidateTag("players", "max");
  redirect("/admin/players");
}

export async function deletePlayerAction(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = String(formData.get("player_id") || "");
  if (!z.string().uuid().safeParse(id).success) throw new Error("Invalid player id.");
  const { error } = await supabase.from("players").delete().eq("id", id);
  if (error) throw new Error(`Could not delete player: ${error.message}`);
  revalidatePath("/");
  revalidatePath("/squad");
  revalidatePath("/admin");
  revalidatePath("/admin/players");
  revalidateTag("players", "max");
}

export async function saveAlbumAction(formData: FormData) {
  const { supabase } = await requireAdmin();
  const albumId = String(formData.get("album_id") || "");
  if (albumId && !z.string().uuid().safeParse(albumId).success) throw new Error("Invalid album id.");
  const parsed = z.object({ title: z.string().trim().min(2).max(100), description: z.string().trim().max(1000) })
    .safeParse({ title: formData.get("title"), description: formData.get("description") || "" });
  if (!parsed.success) throw new Error("Enter an album title and a description under 1,000 characters.");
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
  if (error) throw new Error(`Could not create album: ${error.message}`);
  revalidatePath("/gallery");
  revalidatePath("/admin/gallery");
  revalidateTag("gallery", "max");
}

export async function deleteAlbumAction(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = String(formData.get("album_id") || "");
  if (!z.string().uuid().safeParse(id).success) throw new Error("Invalid album id.");
  const { error } = await supabase.from("gallery_albums").delete().eq("id", id);
  if (error) throw new Error(`Could not delete album: ${error.message}`);
  revalidatePath("/gallery");
  revalidatePath("/admin/gallery");
  revalidateTag("gallery", "max");
}

export async function savePhotoAction(formData: FormData) {
  const { supabase } = await requireAdmin();
  const albumId = String(formData.get("album_id") || "");
  if (!z.string().uuid().safeParse(albumId).success) throw new Error("Choose a valid album.");
  const caption = z.string().trim().max(240).safeParse(formData.get("caption") || "");
  if (!caption.success) throw new Error("Photo captions must be 240 characters or fewer.");
  const imageUrl = await uploadImage(supabase, formData.get("image"), "gallery");
  if (!imageUrl) throw new Error("Choose an image to upload.");
  const { error } = await supabase.from("gallery_photos").insert({ album_id: albumId, image_url: imageUrl, caption: caption.data || null });
  if (error) throw new Error(`Could not save photo: ${error.message}`);
  revalidatePath("/gallery");
  revalidatePath("/admin/gallery");
  revalidateTag("gallery", "max");
}

export async function deletePhotoAction(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = String(formData.get("photo_id") || "");
  if (!z.string().uuid().safeParse(id).success) throw new Error("Invalid photo id.");
  const { error } = await supabase.from("gallery_photos").delete().eq("id", id);
  if (error) throw new Error(`Could not delete photo: ${error.message}`);
  revalidatePath("/gallery");
  revalidatePath("/admin/gallery");
  revalidateTag("gallery", "max");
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
  if (!parsed.success) throw new Error("Check the club name, color, description, and social links.");
  const logo = await uploadImage(supabase, formData.get("club_logo"), "club-branding");
  const { data: existing, error: readError } = await supabase.from("club_settings").select("id").limit(1).maybeSingle();
  if (readError) throw new Error(`Could not load club settings: ${readError.message}`);
  const settings = { ...parsed.data, club_logo: logo || String(formData.get("existing_logo") || "") || null };
  const result = existing
    ? await supabase.from("club_settings").update(settings).eq("id", existing.id)
    : await supabase.from("club_settings").insert(settings);
  if (result.error) throw new Error(`Could not save club settings: ${result.error.message}`);
  revalidatePath("/", "layout");
  revalidatePath("/admin/settings");
  revalidateTag("club-settings", "max");
}
