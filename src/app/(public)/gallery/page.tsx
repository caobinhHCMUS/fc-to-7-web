import type { Metadata } from "next";
import Image from "next/image";
import { GalleryBrowser } from "@/components/gallery/gallery-browser";
import { getAlbums, getPhotos } from "@/lib/data";

export const metadata: Metadata = { title: "Gallery", description: "The Football Club gallery: life on and off the pitch." };

export default async function GalleryPage() {
  const [albums, photos] = await Promise.all([getAlbums(), getPhotos()]);
  return (
    <>
      <section className="page-hero">
        <Image src="https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=1800&q=80" alt="" fill sizes="100vw" priority />
        <div className="page-wrap page-hero-content"><span className="eyebrow">Our game, our people</span><h1 className="display">The gallery</h1><p>Every tackle, every laugh, every moment that makes us a team.</p></div>
      </section>
      <section className="page-wrap gallery-section">
        <div className="section-heading"><div><span className="eyebrow">{photos.length} photographs · {albums.length} albums</span><h2 className="display">Life around<br />the club</h2></div></div>
        <GalleryBrowser albums={albums} photos={photos} />
      </section>
    </>
  );
}
