import type { Metadata } from "next";
import Image from "next/image";
import { GalleryBrowser } from "@/components/gallery/gallery-browser";
import { getAlbums, getPhotos } from "@/lib/data";

export const metadata: Metadata = { title: "Thư viện ảnh", description: "Những khoảnh khắc trên sân và bên ngoài sân cỏ của FC Tổ 7." };

export default async function GalleryPage() {
  const [albums, photos] = await Promise.all([getAlbums(), getPhotos()]);
  return (
    <>
      <section className="page-hero">
        <Image src="https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=1800&q=80" alt="" fill sizes="100vw" priority />
        <div className="page-wrap page-hero-content"><span className="eyebrow">Trận đấu, đồng đội và chúng ta</span><h1 className="display">Thư viện ảnh</h1><p>Từ từng pha bóng, tiếng cười đến những khoảnh khắc làm nên một tập thể.</p></div>
      </section>
      <section className="page-wrap gallery-section">
        <div className="section-heading"><div><span className="eyebrow">{photos.length} bức ảnh · {albums.length} album</span><h2 className="display">Nhịp sống<br />cùng CLB</h2></div></div>
        <GalleryBrowser albums={albums} photos={photos} />
      </section>
    </>
  );
}
