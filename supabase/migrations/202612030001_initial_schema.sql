create extension if not exists "pgcrypto";

create type public.player_position as enum ('Goalkeeper', 'Defender', 'Midfielder', 'Forward');
create type public.preferred_foot as enum ('Right', 'Left', 'Both');
create type public.admin_role as enum ('admin', 'editor');

create table public.players (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(full_name) between 2 and 100),
  nickname text check (nickname is null or char_length(nickname) <= 80),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  shirt_number integer not null check (shirt_number between 0 and 99),
  position public.player_position not null,
  date_of_birth date,
  height_cm integer check (height_cm is null or height_cm between 100 and 250),
  preferred_foot public.preferred_foot,
  biography text check (biography is null or char_length(biography) <= 3000),
  achievements text check (achievements is null or char_length(achievements) <= 1500),
  avatar_url text,
  is_featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint players_shirt_number_unique unique (shirt_number)
);

create table public.player_statistics (
  id uuid primary key default gen_random_uuid(),
  player_id uuid not null unique references public.players(id) on delete cascade,
  matches_played integer check (matches_played is null or matches_played >= 0),
  goals integer check (goals is null or goals >= 0),
  assists integer check (assists is null or assists >= 0),
  clean_sheets integer check (clean_sheets is null or clean_sheets >= 0),
  updated_at timestamptz not null default now(),
  check (matches_played is not null or goals is not null or assists is not null or clean_sheets is not null)
);

create table public.gallery_albums (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 2 and 100),
  description text check (description is null or char_length(description) <= 1000),
  cover_image text,
  created_at timestamptz not null default now()
);

create table public.gallery_photos (
  id uuid primary key default gen_random_uuid(),
  album_id uuid not null references public.gallery_albums(id) on delete cascade,
  image_url text not null,
  caption text check (caption is null or char_length(caption) <= 240),
  created_at timestamptz not null default now()
);

create table public.club_settings (
  id uuid primary key default gen_random_uuid(),
  club_name text not null default 'FOOTBALL CLUB' check (char_length(club_name) between 2 and 100),
  club_logo text,
  club_description text,
  primary_color text not null default '#e23b32' check (primary_color ~ '^#[0-9A-Fa-f]{6}$'),
  facebook_url text,
  instagram_url text
);

create table public.admin_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  role public.admin_role not null default 'editor',
  created_at timestamptz not null default now()
);

create unique index club_settings_single_row_idx on public.club_settings ((true));
create index players_position_number_idx on public.players(position, shirt_number);
create index players_featured_idx on public.players(is_featured) where is_featured = true;
create index gallery_albums_created_at_idx on public.gallery_albums(created_at desc);
create index gallery_photos_album_created_at_idx on public.gallery_photos(album_id, created_at desc);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger players_set_updated_at before update on public.players
for each row execute function public.set_updated_at();

create trigger player_statistics_set_updated_at before update on public.player_statistics
for each row execute function public.set_updated_at();

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.admin_profiles
    where user_id = (select auth.uid())
      and role in ('admin', 'editor')
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

create or replace function public.is_owner()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.admin_profiles
    where user_id = (select auth.uid())
      and role = 'admin'
  );
$$;

revoke all on function public.is_owner() from public;
grant execute on function public.is_owner() to authenticated;

alter table public.players enable row level security;
alter table public.player_statistics enable row level security;
alter table public.gallery_albums enable row level security;
alter table public.gallery_photos enable row level security;
alter table public.club_settings enable row level security;
alter table public.admin_profiles enable row level security;

grant usage on schema public to anon, authenticated;
grant select on public.players, public.player_statistics, public.gallery_albums, public.gallery_photos, public.club_settings to anon, authenticated;
grant select, insert, update, delete on public.players, public.player_statistics, public.gallery_albums, public.gallery_photos, public.club_settings, public.admin_profiles to authenticated;

create policy "Public can read players" on public.players for select to anon, authenticated using (true);
create policy "Admins can manage players" on public.players for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Public can read player statistics" on public.player_statistics for select to anon, authenticated using (true);
create policy "Admins can manage player statistics" on public.player_statistics for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Public can read gallery albums" on public.gallery_albums for select to anon, authenticated using (true);
create policy "Admins can manage gallery albums" on public.gallery_albums for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Public can read gallery photos" on public.gallery_photos for select to anon, authenticated using (true);
create policy "Admins can manage gallery photos" on public.gallery_photos for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Public can read club settings" on public.club_settings for select to anon, authenticated using (true);
create policy "Admins can manage club settings" on public.club_settings for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Users can read own admin profile" on public.admin_profiles for select to authenticated using (user_id = (select auth.uid()));
create policy "Owners can manage admin profiles" on public.admin_profiles for all to authenticated using (public.is_owner()) with check (public.is_owner());

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('player-portraits', 'player-portraits', true, 5242880, array['image/jpeg','image/png','image/webp','image/avif']),
  ('gallery', 'gallery', true, 5242880, array['image/jpeg','image/png','image/webp','image/avif']),
  ('club-branding', 'club-branding', true, 5242880, array['image/jpeg','image/png','image/webp','image/avif'])
on conflict (id) do update set public = excluded.public, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

create policy "Public can view club media" on storage.objects for select to anon, authenticated
using (bucket_id in ('player-portraits', 'gallery', 'club-branding'));

create policy "Admins can upload club media" on storage.objects for insert to authenticated
with check (bucket_id in ('player-portraits', 'gallery', 'club-branding') and public.is_admin());

create policy "Admins can update club media" on storage.objects for update to authenticated
using (bucket_id in ('player-portraits', 'gallery', 'club-branding') and public.is_admin())
with check (bucket_id in ('player-portraits', 'gallery', 'club-branding') and public.is_admin());

create policy "Admins can delete club media" on storage.objects for delete to authenticated
using (bucket_id in ('player-portraits', 'gallery', 'club-branding') and public.is_admin());
