"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { GalleryAlbum, GalleryPhoto } from "@/types/database";
import { Button } from "@/components/ui/button";

export function GalleryBrowser({ albums, photos }: { albums: GalleryAlbum[]; photos: GalleryPhoto[] }) {
  const [albumId, setAlbumId] = useState("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [loadedPhotos, setLoadedPhotos] = useState(photos);
  const [hasMore, setHasMore] = useState(photos.length === 30);
  const [loadingMore, setLoadingMore] = useState(false);
  const [loadError, setLoadError] = useState("");
  const visible = albumId === "all" ? loadedPhotos : loadedPhotos.filter((photo) => photo.album_id === albumId);
  const active = activeIndex === null ? null : visible[activeIndex];

  async function loadMore() {
    setLoadingMore(true);
    setLoadError("");
    try {
      const response = await fetch(`/api/gallery?page=${Math.floor(loadedPhotos.length / 30)}`);
      if (!response.ok) throw new Error("Could not load more photographs.");
      const result: { photos: GalleryPhoto[]; hasMore: boolean } = await response.json();
      setLoadedPhotos((current) => [...current, ...result.photos]);
      setHasMore(result.hasMore);
    } catch (error) {
      setLoadError(error instanceof Error ? error.message : "Could not load more photographs.");
    } finally {
      setLoadingMore(false);
    }
  }

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowRight") setActiveIndex((index) => index === null ? null : (index + 1) % visible.length);
      if (event.key === "ArrowLeft") setActiveIndex((index) => index === null ? null : (index - 1 + visible.length) % visible.length);
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeIndex, visible.length]);

  return (
    <>
      <div className="gallery-filter" role="group" aria-label="Filter gallery albums">
        <button className={`filter-button${albumId === "all" ? " active" : ""}`} onClick={() => { setAlbumId("all"); setActiveIndex(null); }}>All moments</button>
        {albums.map((album) => <button className={`filter-button${albumId === album.id ? " active" : ""}`} key={album.id} onClick={() => { setAlbumId(album.id); setActiveIndex(null); }}>{album.title}</button>)}
      </div>
      {visible.length ? (
        <div className="gallery-wall">
          {visible.map((photo, index) => (
            <figure key={photo.id}>
              <button type="button" onClick={() => setActiveIndex(index)} aria-label={`View photo: ${photo.caption ?? "Football Club moment"}`} style={{ position: "absolute", inset: 0, width: "100%", border: 0, background: "transparent", cursor: "zoom-in" }}>
                <Image src={photo.image_url} alt={photo.caption || "Football Club gallery moment"} fill sizes="(max-width: 650px) 48vw, 33vw" loading="lazy" />
              </button>
              <figcaption>{photo.caption || "Football Club moment"}</figcaption>
            </figure>
          ))}
        </div>
      ) : <div className="empty-state">No photographs in this album yet.</div>}
      {hasMore && <div style={{ display: "grid", justifyItems: "center", gap: 12, marginTop: 28 }}>
        {loadError && <p role="alert" style={{ color: "#f08a82", fontSize: 12 }}>{loadError}</p>}
        <Button type="button" variant="outline" className="outline-button" disabled={loadingMore} onClick={loadMore}>{loadingMore ? "Loading…" : "Load more photographs"}</Button>
      </div>}
      {active && (
        <div role="dialog" aria-modal="true" aria-label={active.caption || "Photo viewer"} onClick={() => setActiveIndex(null)} style={{ position: "fixed", zIndex: 50, inset: 0, display: "grid", placeItems: "center", background: "rgba(0,0,0,.94)", padding: 20 }}>
          <button type="button" aria-label="Close photo viewer" onClick={() => setActiveIndex(null)} style={{ position: "absolute", top: 20, right: 20, border: 0, background: "transparent", color: "white", cursor: "pointer" }}><X size={28} /></button>
          <button type="button" aria-label="Previous photo" onClick={(event) => { event.stopPropagation(); setActiveIndex((index) => index === null ? null : (index - 1 + visible.length) % visible.length); }} style={{ position: "absolute", left: 16, border: 0, background: "transparent", color: "white", cursor: "pointer" }}><ChevronLeft size={34} /></button>
          <div style={{ position: "relative", width: "min(1100px, 85vw)", height: "min(78vh, 750px)" }} onClick={(event) => event.stopPropagation()}>
            <Image src={active.image_url} alt={active.caption || "Football Club gallery moment"} fill sizes="90vw" style={{ objectFit: "contain" }} priority />
            {active.caption && <p style={{ position: "absolute", bottom: -34, width: "100%", color: "#ddd", textAlign: "center", fontSize: 13 }}>{active.caption}</p>}
          </div>
          <button type="button" aria-label="Next photo" onClick={(event) => { event.stopPropagation(); setActiveIndex((index) => index === null ? null : (index + 1) % visible.length); }} style={{ position: "absolute", right: 16, border: 0, background: "transparent", color: "white", cursor: "pointer" }}><ChevronRight size={34} /></button>
        </div>
      )}
    </>
  );
}
