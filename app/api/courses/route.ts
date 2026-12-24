import { NextRequest } from "next/server";
import { query } from "@/lib/db";
import { ok, fail, catchError } from "@/lib/api";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const yearId = Number(req.nextUrl.searchParams.get("year_id") ?? 0);
    const semId = Number(req.nextUrl.searchParams.get("semester_id") ?? 0);
    if (!yearId || !semId) return fail("year_id and semester_id required", 400);
    const courses = await query("SELECT id, name, year_id, semester_id FROM courses WHERE year_id=? AND semester_id=? AND status='approved' ORDER BY name ASC", [yearId, semId]);
    return ok({ courses });
  } catch (e) { return catchError(e); }
}
