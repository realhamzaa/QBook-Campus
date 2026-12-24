"use client";
import { useState } from "react";
import Link from "next/link";

type Year = { id: number; name: string };
type Sem = { id: number; name: string };

export default function HomeClient({ years, semesters, honors }: { years: Year[]; semesters: Sem[]; honors: unknown[] }) {
  const [y, setY] = useState(""); const [s, setS] = useState("");
  const [courses, setCourses] = useState<{ id: number; name: string }[]>([]);
  const [loading, setLoading] = useState(false);
  async function fetchCourses(yi: string, si: string) {
    if (!yi || !si) return;
    setLoading(true);
    const r = await fetch(`/api/courses?year_id=${yi}&semester_id=${si}`).then(x => x.json());
    setCourses(r.success ? r.courses : []); setLoading(false);
  }
  return (
    <main className="max-w-lg mx-auto px-4 py-8 space-y-8">
      <div>
        <h1 className="text-4xl font-extrabold">ابدأ رحلتك. 🚀</h1>
        <p className="text-gray-500 mt-1">كل ما تحتاجه من ملخصات في مكان واحد.</p>
      </div>
      <section className="glass-adaptive rounded-[32px] p-6 border border-gray-200 dark:border-white/5 space-y-4">
        <h2 className="text-xs font-black uppercase tracking-widest text-gray-400">حدد مسارك</h2>
        <select value={y} onChange={e => { setY(e.target.value); fetchCourses(e.target.value, s); }} className="w-full px-4 py-3.5 rounded-[20px] bg-gray-100 dark:bg-[#2C2C2E] font-bold">
          <option value="">اختر السنة...</option>{years.map(v => <option key={v.id} value={v.id}>{v.name}</option>)}
        </select>
        <select value={s} onChange={e => { setS(e.target.value); fetchCourses(y, e.target.value); }} className="w-full px-4 py-3.5 rounded-[20px] bg-gray-100 dark:bg-[#2C2C2E] font-bold">
          <option value="">اختر فصل...</option>{semesters.map(v => <option key={v.id} value={v.id}>{v.name}</option>)}
        </select>
      </section>
      {(y && s) && (
        <div>
          <h3 className="text-sm font-bold text-gray-500 mb-3">المواد المتاحة</h3>
          {loading ? <div className="grid grid-cols-2 gap-3">{[1,2,3,4].map(i=><div key={i} className="h-32 rounded-[24px] bg-gray-200 dark:bg-[#1C1C1E] animate-pulse"/> )}</div>
            : courses.length ? <div className="grid grid-cols-2 gap-3">{courses.map(c=><Link key={c.id} href={`/course/${c.id}`} className="rounded-[24px] p-5 bg-white dark:bg-[#1C1C1E] border font-bold hover:border-[#0A84FF]/40">{c.name}</Link>)}</div>
            : <div className="text-center text-gray-400 py-10 rounded-[24px] bg-white dark:bg-[#1C1C1E]">لا توجد مواد — جرّب سنة/فصل آخر</div>
          }
        </div>
      )}
    </main>
  );
}
