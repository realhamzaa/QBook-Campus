import { NextRequest } from "next/server";
import { query } from "@/lib/db";
import { ok, catchError } from "@/lib/api";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const q = (req.nextUrl.searchParams.get("q") ?? "").trim();
    if (!q) return ok({ courses: [] });
    const courses = await query(
      "SELECT id, name FROM courses WHERE status='approved' AND name LIKE CONCAT('%', ?, '%') ORDER BY name LIMIT 20",
      [q]
    );
    return ok({ courses });
  } catch (e) { return catchError(e); }
}
