import { NextRequest } from "next/server";
import { getPool, query } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { r2Upload, r2Delete, mimeForExt, r2PublicUrl } from "@/lib/r2";
import { fail, catchError, ok } from "@/lib/api";

export const runtime = "nodejs";
export const maxDuration = 30;

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) return fail("Unauthorized", 401);
    const rows = await query<{ status: string }>("SELECT status FROM users WHERE id=? LIMIT 1", [session.id]);
    if (rows[0]?.status === "frozen") return fail("Account frozen", 403);
    const form = await req.formData();
    const type = String(form.get("type") ?? "summary");
    if (type === "course_req") {
      const name = String(form.get("name") ?? "").trim();
      const year_id = Number(form.get("year_id") ?? 0);
      const semester_id = Number(form.get("semester_id") ?? 0);
      if (!name || !year_id || !semester_id) return fail("Missing fields", 400);
      await query("INSERT INTO courses (name, year_id, semester_id, status, publisher_id) VALUES (?, ?, ?, 'pending', ?)", [name, year_id, semester_id, session.id]);
      return ok({ status: "pending" });
    }
    if (type === "chapter_req") {
      const name = String(form.get("name") ?? "").trim();
      const course_id = Number(form.get("course_id") ?? 0);
      if (!name || !course_id) return fail("Missing fields", 400);
      await query("INSERT INTO chapters (name, course_id, status, publisher_id) VALUES (?, ?, 'pending', ?)", [name, course_id, session.id]);
      return ok({ status: "pending" });
    }
    if (type === "lecture") {
      const course_id = Number(form.get("course_id") ?? 0);
      const lecture_name = String(form.get("lecture_name") ?? "").trim();
      const doctor_name = String(form.get("doctor_name") ?? "").trim();
      const link = String(form.get("link") ?? "").trim();
      if (!course_id || !lecture_name || !link) return fail("Missing lecture fields", 400);
      await query("INSERT INTO lectures (course_id, lecture_name, doctor_name, link, status, publisher_id) VALUES (?, ?, ?, ?, 'pending', ?)", [course_id, lecture_name, doctor_name, link, session.id]);
      return ok({ status: "pending" });
    }
    const course_id = Number(form.get("course_id") ?? 0);
    const title = String(form.get("title") ?? "").trim();
    const chapter_id = form.get("chapter_id") ? Number(form.get("chapter_id")) : null;
    const file = form.get("file") as File | null;
    if (!course_id || !title) return fail("Missing required fields", 400);
    if (!file || file.size === 0) return fail("File required", 400);
    const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
    const key = `pdfs/qb_${Date.now()}_${Math.random().toString(36).slice(2)}${ext ? "." + ext : ""}`;
    const buf = Buffer.from(await file.arrayBuffer());
    const url = await r2Upload(buf, key, mimeForExt(ext));
    try {
      await query(
        "INSERT INTO files (course_id, chapter_id, type, title, file_path, original_filename, publisher_id, status) VALUES (?, ?, ?, ?, ?, ?, ?, 'pending')",
        [course_id, chapter_id, type, title, url, file.name, session.id]
      );
    } catch (e) {
      await r2Delete(url);
      throw e;
    }
    return ok({ status: "pending" });
  } catch (e) { return catchError(e); }
}
