import { NextRequest } from "next/server";
import { query } from "@/lib/db";
import { ok, catchError } from "@/lib/api";

export async function POST(req: NextRequest) {
  try {
    const { file_id } = await req.json();
    if (!file_id) return ok({});
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "0.0.0.0";
    await query("UPDATE files SET downloads=downloads+1 WHERE id=?", [Number(file_id)]);
    await query("INSERT INTO analytics (action, entity_id, visitor_ip) VALUES ('file_download', ?, ?)", [Number(file_id), ip]);
    return ok({});
  } catch (e) { return catchError(e); }
}
