import { deleteAlbumAction, deletePhotoAction, saveAlbumAction, savePhotoAction } from "@/features/admin/actions";
import { requireAdmin } from "@/lib/auth/admin";

export default async function AdminGalleryPage() {
  const { supabase } = await requireAdmin();
  const [albumsResult, photosResult] = await Promise.all([
    supabase.from("gallery_albums").select("id, title, description, cover_image, created_at").order("created_at", { ascending: false }),
    supabase.from("gallery_photos").select("id, album_id, caption, image_url").order("created_at", { ascending: false }).limit(80),
  ]);
  if (albumsResult.error) throw new Error(`Could not load albums: ${albumsResult.error.message}`);
  if (photosResult.error) throw new Error(`Could not load photos: ${photosResult.error.message}`);
  const albums = albumsResult.data ?? [];
  return (
    <>
      <h1>Gallery</h1><p className="admin-subtitle">Create albums and manage club photographs.</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 14, marginBottom: 18 }}>
        <section className="admin-card">
          <h2 style={{ margin: "0 0 15px", fontSize: 15 }}>Create an album</h2>
          <form className="admin-form" action={saveAlbumAction}>
            <label className="full">Album title<input name="title" required maxLength={100} /></label>
            <label className="full">Description<textarea name="description" maxLength={1000} /></label>
            <label className="full">Cover image<input type="file" name="cover_image" accept="image/jpeg,image/png,image/webp,image/avif" /></label>
            <button type="submit" className="red-button">Create album</button>
          </form>
        </section>
        <section className="admin-card">
          <h2 style={{ margin: "0 0 15px", fontSize: 15 }}>Upload a photograph</h2>
          {albums.length ? <form className="admin-form" action={savePhotoAction}>
            <label className="full">Album<select name="album_id" required defaultValue=""><option value="" disabled>Select an album</option>{albums.map((album) => <option value={album.id} key={album.id}>{album.title}</option>)}</select></label>
            <label className="full">Photo<input type="file" name="image" required accept="image/jpeg,image/png,image/webp,image/avif" /></label>
            <label className="full">Caption<input name="caption" maxLength={240} /></label>
            <button type="submit" className="red-button">Upload photo</button>
          </form> : <p style={{ color: "#777", fontSize: 12 }}>Create an album before adding photographs.</p>}
        </section>
      </div>
      <section className="admin-card" style={{ marginBottom: 18 }}>
        <h2 style={{ margin: "0 0 12px", fontSize: 15 }}>Albums</h2>
        {albums.length ? <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 10 }}>
          {albums.map((album) => <form key={album.id} className="admin-form" action={saveAlbumAction} style={{ gridTemplateColumns: "1fr", border: "1px solid #eee", padding: 12 }}>
            <input type="hidden" name="album_id" value={album.id} />
            <label>Album title<input name="title" defaultValue={album.title} required maxLength={100} /></label>
            <label>Description<textarea name="description" defaultValue={album.description || ""} maxLength={1000} /></label>
            <label>Replace cover<input type="file" name="cover_image" accept="image/jpeg,image/png,image/webp,image/avif" /></label>
            <input type="hidden" name="existing_cover" value={album.cover_image || ""} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><button type="submit" className="red-button" style={{ minHeight: 36 }}>Save album</button><button type="submit" formAction={deleteAlbumAction} formNoValidate className="admin-action">Delete</button></div>
          </form>)}
        </div> : <div className="empty-state">Create the first album above.</div>}
      </section>
      <section className="admin-card" style={{ overflowX: "auto" }}>
        <h2 style={{ margin: "0 0 12px", fontSize: 15 }}>Recent photographs</h2>
        {photosResult.data?.length ? <table className="admin-table"><thead><tr><th>Caption</th><th>Album</th><th>Action</th></tr></thead><tbody>{photosResult.data.map((photo) => <tr key={photo.id}><td>{photo.caption || "Untitled photo"}</td><td>{albums.find((album) => album.id === photo.album_id)?.title || "—"}</td><td><form action={deletePhotoAction}><input type="hidden" name="photo_id" value={photo.id} /><button className="admin-action" type="submit">Delete</button></form></td></tr>)}</tbody></table> : <div className="empty-state">No photographs uploaded yet.</div>}
      </section>
    </>
  );
}
