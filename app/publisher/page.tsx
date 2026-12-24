import { cookies } from "next/headers";
import { verifyToken } from "@/lib/auth";
import { redirect } from "next/navigation";
import PublisherClient from "@/components/PublisherClient";
import { query } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function PublisherPage() {
  const token = cookies().get("qb_token")?.value;
  const sess = token ? await verifyToken(token) : null;
  if (!sess) redirect("/login");
  const status = (await query("SELECT status FROM users WHERE id=?", [sess.id]) as never as {status:string}[])[0]?.status;
  if (status==="frozen") redirect("/login");
  const years = await query("SELECT * FROM years ORDER BY id ASC");
  const semesters = await query("SELECT * FROM semesters ORDER BY id ASC");
  const courses = await query("SELECT * FROM courses WHERE status='approved' ORDER BY name ASC");
  const chapters = await query("SELECT * FROM chapters WHERE status='approved' ORDER BY name ASC");
  return <PublisherClient years={years as never[]} semesters={semesters as never[]} courses={courses as never[]} chapters={chapters as never[]} />;
}
