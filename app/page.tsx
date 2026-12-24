import { query } from "@/lib/db";
import HomeClient from "@/components/HomeClient";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [years, semesters, honors] = await Promise.all([
    query<{ id: number; name: string }>("SELECT id, name FROM years ORDER BY id ASC"),
    query<{ id: number; name: string }>("SELECT id, name FROM semesters ORDER BY id ASC"),
    query<{ id: number; name: string; major: string; rank_value: number; image_path: string | null }>("SELECT * FROM honors ORDER BY rank_value ASC, id DESC").catch(() => []),
  ]);
  return <HomeClient years={years} semesters={semesters} honors={honors} />;
}
