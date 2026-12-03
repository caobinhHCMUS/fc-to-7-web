export type Position = "Goalkeeper" | "Defender" | "Midfielder" | "Forward";
export type PreferredFoot = "Right" | "Left" | "Both";

export type PlayerRecord = {
  id: string;
  full_name: string;
  nickname: string | null;
  slug: string;
  shirt_number: number;
  position: Position;
  date_of_birth: string | null;
  height_cm: number | null;
  preferred_foot: PreferredFoot | null;
  biography: string | null;
  achievements: string | null;
  avatar_url: string | null;
  is_featured: boolean;
  created_at: string;
  updated_at: string;
};

export type Player = PlayerRecord & {
  player_statistics?: PlayerStatistics | null;
};

export type PlayerStatistics = {
  id: string;
  player_id: string;
  matches_played: number | null;
  goals: number | null;
  assists: number | null;
  clean_sheets: number | null;
  updated_at: string;
};

export type GalleryAlbum = {
  id: string;
  title: string;
  description: string | null;
  cover_image: string | null;
  created_at: string;
};

export type GalleryPhoto = {
  id: string;
  album_id: string;
  image_url: string;
  caption: string | null;
  created_at: string;
};

export type ClubSettings = {
  id: string;
  club_name: string;
  club_logo: string | null;
  club_description: string | null;
  primary_color: string;
  facebook_url: string | null;
  instagram_url: string | null;
};

export interface Database {
  public: {
    Tables: {
      players: {
        Row: PlayerRecord;
        Insert: Omit<PlayerRecord, "id" | "created_at" | "updated_at">;
        Update: Partial<Database["public"]["Tables"]["players"]["Insert"]>;
        Relationships: [];
      };
      player_statistics: {
        Row: PlayerStatistics;
        Insert: Omit<PlayerStatistics, "id" | "updated_at"> & { id?: string; updated_at?: string };
        Update: Partial<Database["public"]["Tables"]["player_statistics"]["Insert"]>;
        Relationships: [];
      };
      gallery_albums: {
        Row: GalleryAlbum;
        Insert: Omit<GalleryAlbum, "id" | "created_at" | "gallery_photos">;
        Update: Partial<Database["public"]["Tables"]["gallery_albums"]["Insert"]>;
        Relationships: [];
      };
      gallery_photos: {
        Row: GalleryPhoto;
        Insert: Omit<GalleryPhoto, "id" | "created_at">;
        Update: Partial<Database["public"]["Tables"]["gallery_photos"]["Insert"]>;
        Relationships: [];
      };
      club_settings: {
        Row: ClubSettings;
        Insert: Omit<ClubSettings, "id"> & { id?: string };
        Update: Partial<Database["public"]["Tables"]["club_settings"]["Insert"]>;
        Relationships: [];
      };
      admin_profiles: {
        Row: { id: string; user_id: string; role: "admin" | "editor"; created_at: string };
        Insert: { id?: string; user_id: string; role?: "admin" | "editor"; created_at?: string };
        Update: { role?: "admin" | "editor" };
        Relationships: [];
      };
    };
    Views: { [_ in never]: never };
    Functions: {
      is_admin: { Args: Record<string, never>; Returns: boolean };
      is_owner: { Args: Record<string, never>; Returns: boolean };
    };
    Enums: { player_position: Position; preferred_foot: PreferredFoot; admin_role: "admin" | "editor" };
    CompositeTypes: { [_ in never]: never };
  };
}
