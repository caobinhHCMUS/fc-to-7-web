import { NextResponse } from "next/server";
import { demoPhotos } from "@/features/gallery/mock-data";
import { createPublicSupabaseClient } from "@/lib/supabase/public";

const pageSize = 30;

export async function GET(request: Request) {
  const search = new URL(request.url).searchParams;
  const page = Number(search.get("page") || 0);
  if (!Number.isInteger(page) || page < 0 || page > 1000) {
    return NextResponse.json({ error: "Trang thư viện ảnh không hợp lệ." }, { status: 400 });
  }
  const supabase = createPublicSupabaseClient();
  if (!supabase) {
    const photos = demoPhotos.slice(page * pageSize, (page + 1) * pageSize);
    return NextResponse.json({ photos, hasMore: (page + 1) * pageSize < demoPhotos.length }, {
      headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" },
    });
  }
  const start = page * pageSize;
  const { data, error } = await supabase.from("gallery_photos").select("*")
    .order("created_at", { ascending: false }).range(start, start + pageSize - 1);
  if (error) {
    console.error("Gallery API query failed", error.message);
    return NextResponse.json({ error: "Chưa thể tải ảnh thư viện." }, { status: 500 });
  }
  return NextResponse.json({ photos: data ?? [], hasMore: (data?.length ?? 0) === pageSize }, {
    headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" },
  });
}
