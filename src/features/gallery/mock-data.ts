import type { GalleryAlbum, GalleryPhoto } from "@/types/database";

const photo = (id: string, width = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

export const demoAlbums: GalleryAlbum[] = [
  { id: "album-training", title: "Chăm chỉ trên sân tập", description: "Cả đội miệt mài tập luyện, sẵn sàng cho trận đấu tiếp theo.", cover_image: photo("photo-1522778119026-d647f0596c20"), created_at: "2026-01-10" },
  { id: "album-matchday", title: "Ngày ra sân", description: "Không khí, sắc màu và cảm xúc trong ngày thi đấu.", cover_image: photo("photo-1521412644187-c49fa049e84d"), created_at: "2026-01-05" },
  { id: "album-squad", title: "Anh em một đội", description: "Những con người và khoảnh khắc làm nên FC Tổ 7.", cover_image: photo("photo-1526232761682-d26e03ac148e"), created_at: "2025-12-22" },
];

export const demoPhotos: GalleryPhoto[] = [
  { id: "photo-01", album_id: "album-training", image_url: photo("photo-1522778119026-d647f0596c20"), caption: "Tập luyện hết mình", created_at: "2026-01-10" },
  { id: "photo-02", album_id: "album-matchday", image_url: photo("photo-1521412644187-c49fa049e84d"), caption: "Sẵn sàng vào trận", created_at: "2026-01-05" },
  { id: "photo-03", album_id: "album-squad", image_url: photo("photo-1526232761682-d26e03ac148e"), caption: "Luôn sát cánh bên nhau", created_at: "2025-12-22" },
  { id: "photo-04", album_id: "album-training", image_url: photo("photo-1508098682722-e99c43a406b2"), caption: "Chú trọng từng chi tiết", created_at: "2025-12-16" },
  { id: "photo-05", album_id: "album-matchday", image_url: photo("photo-1574629810360-7efbbe195018"), caption: "Đam mê trái bóng tròn", created_at: "2025-12-09" },
  { id: "photo-06", album_id: "album-squad", image_url: photo("photo-1431324155629-1a6deb1dec8d"), caption: "Một khoảnh khắc của cả đội", created_at: "2025-11-26" },
  { id: "photo-07", album_id: "album-training", image_url: photo("photo-1518604666860-9ed391f76460"), caption: "Cùng nhau tiến bộ", created_at: "2025-11-18" },
  { id: "photo-08", album_id: "album-matchday", image_url: photo("photo-1517466787929-bc90951d0974"), caption: "Tập trung trước giờ bóng lăn", created_at: "2025-11-02" },
];
