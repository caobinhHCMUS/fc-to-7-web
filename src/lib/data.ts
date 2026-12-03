import { unstable_cache } from "next/cache";
import { demoPlayers } from "@/features/players/mock-data";
import { demoAlbums, demoPhotos } from "@/features/gallery/mock-data";
import { createPublicSupabaseClient, isSupabaseConfigured } from "@/lib/supabase/public";
import type { Player, GalleryAlbum, GalleryPhoto, ClubSettings } from "@/types/database";

export const getPlayers = unstable_cache(async (): Promise<Player[]> => {
  const supabase = createPublicSupabaseClient();
  if (!supabase) return demoPlayers;
  const { data, error } = await supabase.from("players").select("*").order("shirt_number", { ascending: true });
  if (error) throw new Error(`Unable to load squad: ${error.message}`);
  if (!data?.length) return [];
  const { data: stats, error: statsError } = await supabase.from("player_statistics").select("*").in("player_id", data.map((player) => player.id));
  if (statsError) throw new Error(`Unable to load player statistics: ${statsError.message}`);
  const statsByPlayer = new Map((stats ?? []).map((stat) => [stat.player_id, stat]));
  return data.map((player) => ({ ...player, player_statistics: statsByPlayer.get(player.id) ?? null }));
}, ["public-players-v1"], { revalidate: 300, tags: ["players"] });

export const getAlbums = unstable_cache(async (): Promise<GalleryAlbum[]> => {
  const supabase = createPublicSupabaseClient();
  if (!supabase) return demoAlbums;
  const { data, error } = await supabase.from("gallery_albums").select("*").order("created_at", { ascending: false });
  if (error) throw new Error(`Unable to load gallery albums: ${error.message}`);
  return data ?? [];
}, ["public-albums-v1"], { revalidate: 300, tags: ["gallery"] });

export const getPhotos = unstable_cache(async (): Promise<GalleryPhoto[]> => {
  const supabase = createPublicSupabaseClient();
  if (!supabase) return demoPhotos;
  const { data, error } = await supabase.from("gallery_photos").select("*").order("created_at", { ascending: false }).range(0, 29);
  if (error) throw new Error(`Unable to load gallery photos: ${error.message}`);
  return data ?? [];
}, ["public-photos-v1"], { revalidate: 300, tags: ["gallery"] });

export const getFeaturedPlayer = async () => {
  const players = await getPlayers();
  return players.find((player) => player.is_featured) ?? players[0] ?? null;
};

export const getClubDescription = () =>
  isSupabaseConfigured()
    ? "FC Tổ 7 - gắn kết bằng tình đồng đội, cháy hết mình cùng bóng đá phong trào."
    : "Đội bóng được xây dựng từ tinh thần đồng đội, sự bền bỉ và tình yêu dành cho trái bóng tròn.";

export const getClubSettings = unstable_cache(async (): Promise<ClubSettings> => {
  const supabase = createPublicSupabaseClient();
  if (!supabase) {
    return {
      id: "demo-settings",
      club_name: "FC Tổ 7",
      club_logo: null,
      club_description: "Đội bóng được xây dựng từ tinh thần đồng đội, sự bền bỉ và tình yêu dành cho trái bóng tròn.",
      primary_color: "#e23b32",
      facebook_url: "https://facebook.com",
      instagram_url: "https://instagram.com",
    };
  }
  const { data, error } = await supabase.from("club_settings").select("*").limit(1).maybeSingle();
  if (error) throw new Error(`Unable to load club settings: ${error.message}`);
  return data ?? {
    id: "default-settings",
    club_name: "FC Tổ 7",
    club_logo: null,
    club_description: "Đội bóng được xây dựng từ tinh thần đồng đội, sự bền bỉ và tình yêu dành cho trái bóng tròn.",
    primary_color: "#e23b32",
    facebook_url: null,
    instagram_url: null,
  };
}, ["public-club-settings-v1"], { revalidate: 300, tags: ["club-settings"] });
