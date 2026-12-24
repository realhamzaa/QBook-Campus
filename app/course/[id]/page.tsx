import { query } from "@/lib/db";
import { notFound } from "next/navigation";
export const dynamic = "force-dynamic";
type CourseRow = { name: string; year_name: string; sem_name: string };
type FileRow = { id: number; title: string; type: string; downloads: number; file_path: string; publisher_name: string; chapter_id: number | null };
type LectureRow = { id: number; lecture_name: string; doctor_name: string; link: string };
export default async function CoursePage({ params }: { params: { id: string } }) {
  const id = Number(params.id);
  if (!id) notFound();
  const course = (await query<CourseRow>("SELECT c.*, y.name as year_name, s.name as sem_name FROM courses c LEFT JOIN years y ON c.year_id=y.id LEFT JOIN semesters s ON c.semester_id=s.id WHERE c.id=? AND c.status='approved' LIMIT 1", [id]))[0];
  if (!course) notFound();
  const files = await query<FileRow>("SELECT f.*, u.username as publisher_name FROM files f LEFT JOIN users u ON f.publisher_id=u.id WHERE f.course_id=? AND f.status='approved'", [id]);
  const lectures = await query<LectureRow>("SELECT * FROM lectures WHERE course_id=? AND status='approved' ORDER BY id DESC", [id]);
  const summaries = files.filter(f => f.type !== "exam");
  const exams = files.filter(f => f.type === "exam");
  return (
    <main className="max-w-lg mx-auto px-4 py-6 space-y-6">
      <div className="inline-flex bg-[#0A84FF]/10 text-[#0A84FF] text-xs font-bold px-3 py-1 rounded-full">{course.year_name} · {course.sem_name}</div>
      <h1 className="text-2xl font-extrabold">{course.name}</h1>
      <section className="bg-white dark:bg-[#1C1C1E] rounded-[24px] border divide-y dark:divide-white/5">
        {summaries.length === 0 ? <div className="p-6 text-center text-gray-400">لا توجد ملخصات</div> :
          summaries.map(f => (
            <div key={f.id} className="p-4 flex justify-between items-center">
              <span className="font-bold text-sm">{f.title}</span>
              <a href={`/api/download?id=${f.id}`} className="px-3 py-1.5 rounded-xl bg-[#0A84FF] text-white text-xs font-bold">تحميل</a>
            </div>
          ))}
      </section>
      <section>
        <h2 className="font-bold mb-2">أسئلة سنوات</h2>
        <div className="bg-white dark:bg-[#1C1C1E] rounded-[24px] border divide-y dark:divide-white/5">
          {exams.length === 0 ? <div className="p-6 text-center text-gray-400">لا توجد امتحانات</div> :
            exams.map(f => (
              <div key={f.id} className="p-4 flex justify-between items-center">
                <span className="font-bold text-sm">{f.title}</span>
                <a href={`/api/download?id=${f.id}`} className="px-3 py-1.5 rounded-xl bg-purple-500 text-white text-xs font-bold">تحميل</a>
              </div>
            ))}
        </div>
      </section>
      <section>
        <h2 className="font-bold mb-2">المحاضرات</h2>
        <div className="bg-white dark:bg-[#1C1C1E] rounded-[24px] border divide-y dark:divide-white/5">
          {lectures.length === 0 ? <div className="p-6 text-center text-gray-400">لا توجد محاضرات</div> :
            lectures.map(l => (
              <div key={l.id} className="p-4 flex justify-between items-center">
                <div><div className="font-bold text-sm">{l.lecture_name}</div><div className="text-xs text-gray-500">د. {l.doctor_name}</div></div>
                <a href={l.link} target="_blank" className="px-3 py-1.5 rounded-xl bg-red-500 text-white text-xs font-bold">مشاهدة</a>
              </div>
            ))}
        </div>
      </section>
    </main>
  );
}
