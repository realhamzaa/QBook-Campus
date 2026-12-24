import { NextRequest, NextResponse } from "next/server";
import { query } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const id = Number(req.nextUrl.searchParams.get("id") ?? 0);
  if (!id) return NextResponse.json({ success: false, error: "id required" }, { status: 400 });
  const rows = await query<{ id: number; file_path: string; title: string }>(
    "SELECT id, file_path, title FROM files WHERE id=? AND status='approved' LIMIT 1", [id]
  );
  const file = rows[0];
  if (!file) return NextResponse.json({ success: false, error: "not found" }, { status: 404 });
  try {
    await query("UPDATE files SET downloads=downloads+1 WHERE id=?", [id]);
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "0.0.0.0";
    await query("INSERT INTO analytics (action, entity_id, visitor_ip) VALUES ('file_download', ?, ?)", [id, ip]);
  } catch {}
  if (/^https?:\/\//.test(file.file_path)) {
    return NextResponse.redirect(file.file_path, 302);
  }
  return NextResponse.json({ success: false, error: "File stored on R2 only, use direct URL" }, { status: 410 });
}
