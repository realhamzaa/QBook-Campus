import { query } from "@/lib/db";
export const dynamic = "force-dynamic";
export default async function CalendarPage() {
  const events = await query("SELECT * FROM calendar_events ORDER BY event_date ASC");
  const file = (await query("SELECT file_path, original_filename FROM calendar_events WHERE file_path IS NOT NULL LIMIT 1") as never as {file_path:string}[])[0];
  return (
    <main className="max-w-lg mx-auto px-4 py-6 space-y-6">
      <h1 className="text-2xl font-extrabold">التقويم الأكاديمي</h1>
      {file && <a href={file.file_path} target="_blank" className="block text-center bg-[#0A84FF] text-white font-bold py-3 rounded-xl">تحميل الجدول</a>}
      <div className="bg-white dark:bg-[#1C1C1E] rounded-[24px] border divide-y">
        {(events as never as {id:number;event_name:string;event_date:string}[]).map(e=>(
          <div key={e.id} className="p-4 flex justify-between"><span className="font-bold">{e.event_name}</span><span className="text-sm text-gray-500">{String(e.event_date).slice(0,10)}</span></div>
        ))}
        {(events as never[]).length===0 && <div className="p-8 text-center text-gray-400">لا توجد أحداث</div>}
      </div>
    </main>
  );
}
