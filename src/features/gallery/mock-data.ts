import type { GalleryAlbum, GalleryPhoto } from "@/types/database";

const photo = (id: string, width = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

export const demoAlbums: GalleryAlbum[] = [
  { id: "album-training", title: "Back to work", description: "The squad puts in the hours at the training ground.", cover_image: photo("photo-1522778119026-d647f0596c20"), created_at: "2026-01-10" },
  { id: "album-matchday", title: "Matchday energy", description: "All the noise, colour, and emotion of matchday.", cover_image: photo("photo-1521412644187-c49fa049e84d"), created_at: "2026-01-05" },
  { id: "album-squad", title: "One squad", description: "The people and moments that make this club.", cover_image: photo("photo-1526232761682-d26e03ac148e"), created_at: "2025-12-22" },
];

export const demoPhotos: GalleryPhoto[] = [
  { id: "photo-01", album_id: "album-training", image_url: photo("photo-1522778119026-d647f0596c20"), caption: "The work never stops", created_at: "2026-01-10" },
  { id: "photo-02", album_id: "album-matchday", image_url: photo("photo-1521412644187-c49fa049e84d"), caption: "Ready for the whistle", created_at: "2026-01-05" },
  { id: "photo-03", album_id: "album-squad", image_url: photo("photo-1526232761682-d26e03ac148e"), caption: "Together, always", created_at: "2025-12-22" },
  { id: "photo-04", album_id: "album-training", image_url: photo("photo-1508098682722-e99c43a406b2"), caption: "Focused on the details", created_at: "2025-12-16" },
  { id: "photo-05", album_id: "album-matchday", image_url: photo("photo-1574629810360-7efbbe195018"), caption: "The beautiful game", created_at: "2025-12-09" },
  { id: "photo-06", album_id: "album-squad", image_url: photo("photo-1431324155629-1a6deb1dec8d"), caption: "A moment for the team", created_at: "2025-11-26" },
  { id: "photo-07", album_id: "album-training", image_url: photo("photo-1518604666860-9ed391f76460"), caption: "Building together", created_at: "2025-11-18" },
  { id: "photo-08", album_id: "album-matchday", image_url: photo("photo-1517466787929-bc90951d0974"), caption: "Game faces", created_at: "2025-11-02" },
];
