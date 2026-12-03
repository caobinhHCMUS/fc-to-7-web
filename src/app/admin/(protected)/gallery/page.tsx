import { deleteAlbumAction, deletePhotoAction, saveAlbumAction, savePhotoAction } from "@/features/admin/actions";
import { ConfirmDeleteButton } from "@/components/admin/confirm-delete-button";
import { requireAdmin } from "@/lib/auth/admin";

const statusMessages: Record<string, string> = {
  "album-saved": "Đã lưu album.",
  "album-deleted": "Đã xóa album.",
  "photo-saved": "Đã lưu ảnh vào thư viện.",
  "photo-deleted": "Đã xóa ảnh.",
};

export default async function AdminGalleryPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams;
  const { supabase } = await requireAdmin();
  const [albumsResult, photosResult] = await Promise.all([
    supabase.from("gallery_albums").select("id, title, description, cover_image, created_at").order("created_at", { ascending: false }),
    supabase.from("gallery_photos").select("id, album_id, caption, image_url").order("created_at", { ascending: false }).limit(80),
  ]);
  if (albumsResult.error) throw new Error(`Chưa thể tải album: ${albumsResult.error.message}`);
  if (photosResult.error) throw new Error(`Chưa thể tải ảnh: ${photosResult.error.message}`);
  const albums = albumsResult.data ?? [];
  return (
    <>
      <h1>Thư viện ảnh</h1><p className="admin-subtitle">Tạo album và quản lý hình ảnh của CLB.</p>
      {status && statusMessages[status] && <p className="form-success" role="status">{statusMessages[status]}</p>}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 14, marginBottom: 18 }}>
        <section className="admin-card">
          <h2 style={{ margin: "0 0 15px", fontSize: 15 }}>Tạo album</h2>
          <form className="admin-form" action={saveAlbumAction}>
            <label className="full">Tên album<input name="title" required maxLength={100} /></label>
            <label className="full">Mô tả<textarea name="description" maxLength={1000} /></label>
            <label className="full">Ảnh bìa<input type="file" name="cover_image" accept="image/jpeg,image/png,image/webp,image/avif" /><span style={{ color: "#777", fontSize: 10, fontWeight: 400 }}>Ảnh JPG, PNG, WebP hoặc AVIF; dung lượng tối đa 4 MB.</span></label>
            <button type="submit" className="red-button">Tạo album</button>
          </form>
        </section>
        <section className="admin-card">
          <h2 style={{ margin: "0 0 15px", fontSize: 15 }}>Tải ảnh lên</h2>
          {albums.length ? <form className="admin-form" action={savePhotoAction}>
            <label className="full">Album<select name="album_id" required defaultValue=""><option value="" disabled>Chọn album</option>{albums.map((album) => <option value={album.id} key={album.id}>{album.title}</option>)}</select></label>
            <label className="full">Ảnh<input type="file" name="image" required accept="image/jpeg,image/png,image/webp,image/avif" /><span style={{ color: "#777", fontSize: 10, fontWeight: 400 }}>Ảnh JPG, PNG, WebP hoặc AVIF; dung lượng tối đa 4 MB.</span></label>
            <label className="full">Chú thích<input name="caption" maxLength={240} /></label>
            <button type="submit" className="red-button">Tải ảnh lên</button>
          </form> : <p style={{ color: "#777", fontSize: 12 }}>Hãy tạo album trước khi tải ảnh lên.</p>}
        </section>
      </div>
      <section className="admin-card" style={{ marginBottom: 18 }}>
        <h2 style={{ margin: "0 0 12px", fontSize: 15 }}>Album ảnh</h2>
        {albums.length ? <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 10 }}>
          {albums.map((album) => <form key={album.id} className="admin-form" action={saveAlbumAction} style={{ gridTemplateColumns: "1fr", border: "1px solid #eee", padding: 12 }}>
            <input type="hidden" name="album_id" value={album.id} />
            <label>Tên album<input name="title" defaultValue={album.title} required maxLength={100} /></label>
            <label>Mô tả<textarea name="description" defaultValue={album.description || ""} maxLength={1000} /></label>
            <label>Thay ảnh bìa<input type="file" name="cover_image" accept="image/jpeg,image/png,image/webp,image/avif" /><span style={{ color: "#777", fontSize: 10, fontWeight: 400 }}>Ảnh JPG, PNG, WebP hoặc AVIF; dung lượng tối đa 4 MB.</span></label>
            <input type="hidden" name="existing_cover" value={album.cover_image || ""} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><button type="submit" className="red-button" style={{ minHeight: 36 }}>Lưu album</button><ConfirmDeleteButton formAction={deleteAlbumAction} formNoValidate className="admin-action">Xóa</ConfirmDeleteButton></div>
          </form>)}
        </div> : <div className="empty-state">Chưa có album. Hãy tạo album đầu tiên ở phía trên.</div>}
      </section>
      <section className="admin-card" style={{ overflowX: "auto" }}>
        <h2 style={{ margin: "0 0 12px", fontSize: 15 }}>Ảnh mới tải lên</h2>
        {photosResult.data?.length ? <table className="admin-table"><thead><tr><th>Chú thích</th><th>Album</th><th>Thao tác</th></tr></thead><tbody>{photosResult.data.map((photo) => <tr key={photo.id}><td>{photo.caption || "Ảnh chưa có chú thích"}</td><td>{albums.find((album) => album.id === photo.album_id)?.title || "—"}</td><td><form action={deletePhotoAction}><input type="hidden" name="photo_id" value={photo.id} /><ConfirmDeleteButton className="admin-action">Xóa</ConfirmDeleteButton></form></td></tr>)}</tbody></table> : <div className="empty-state">Chưa có ảnh nào được tải lên.</div>}
      </section>
    </>
  );
}
