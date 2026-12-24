"use client";
import { useState } from "react";
export default function PublisherClient({ years, semesters, courses, chapters }: { years:{id:number;name:string}[]; semesters:{id:number;name:string}[]; courses:{id:number;name:string;year_id:number;semester_id:number}[]; chapters:{id:number;name:string;course_id:number}[] }) {
  const [year, setYear]=useState(""); const [sem,setSem]=useState(""); const [course,setCourse]=useState("");
  const filtered = courses.filter(c=>String(c.year_id)===year && String(c.semester_id)===sem);
  const chFiltered = chapters.filter(ch=>String(ch.course_id)===course);
  async function onSubmit(e:React.FormEvent<HTMLFormElement>){
    e.preventDefault();
    const fd=new FormData(e.currentTarget);
    const r=await fetch("/api/upload",{method:"POST",body:fd}).then(x=>x.json());
    alert(r.success ? "تم الإرسال للمراجعة ✅" : "خطأ: "+r.error);
    if(r.success) location.reload();
  }
  return (
    <main className="max-w-2xl mx-auto px-4 py-8 space-y-6">
      <h1 className="text-2xl font-extrabold">نشر محتوى جديد</h1>
      <form onSubmit={onSubmit} className="bg-white dark:bg-[#1C1C1E] rounded-[32px] p-6 border space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <select value={year} onChange={e=>setYear(e.target.value)} className="px-4 py-3 rounded-xl bg-gray-100 dark:bg-[#2C2C2E] font-bold"><option value="">السنة</option>{years.map(y=><option key={y.id} value={y.id}>{y.name}</option>)}</select>
          <select value={sem} onChange={e=>setSem(e.target.value)} className="px-4 py-3 rounded-xl bg-gray-100 dark:bg-[#2C2C2E] font-bold"><option value="">الفصل</option>{semesters.map(s=><option key={s.id} value={s.id}>{s.name}</option>)}</select>
        </div>
        <select name="course_id" value={course} onChange={e=>setCourse(e.target.value)} required className="w-full px-4 py-3 rounded-xl bg-gray-100 dark:bg-[#2C2C2E] font-bold"><option value="">المادة</option>{filtered.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select>
        <div className="flex gap-2">
          <label className="flex-1 text-center py-2 rounded-xl bg-gray-100 dark:bg-[#2C2C2E] has-[input:checked]:bg-[#0A84FF]/10 has-[input:checked]:text-[#0A84FF] font-bold"><input type="radio" name="type" value="summary" defaultChecked className="sr-only"/> ملخص</label>
          <label className="flex-1 text-center py-2 rounded-xl bg-gray-100 dark:bg-[#2C2C2E] has-[input:checked]:bg-purple-500/10 has-[input:checked]:text-purple-500 font-bold"><input type="radio" name="type" value="exam" className="sr-only"/> أسئلة</label>
          <label className="flex-1 text-center py-2 rounded-xl bg-gray-100 dark:bg-[#2C2C2E] has-[input:checked]:bg-red-500/10 has-[input:checked]:text-red-500 font-bold"><input type="radio" name="type" value="lecture" className="sr-only"/> محاضرة</label>
        </div>
        <select name="chapter_id" className="w-full px-4 py-3 rounded-xl bg-gray-100 dark:bg-[#2C2C2E]"><option value="">(اختياري) الشابتر</option>{chFiltered.map(ch=><option key={ch.id} value={ch.id}>{ch.name}</option>)}</select>
        <input name="title" placeholder="العنوان" className="w-full px-4 py-3 rounded-xl bg-gray-100 dark:bg-[#2C2C2E]"/>
        <input name="lecture_name" placeholder="اسم المحاضرة (للمحاضرات فقط)" className="w-full px-4 py-3 rounded-xl bg-gray-100 dark:bg-[#2C2C2E]"/>
        <input name="doctor_name" placeholder="اسم الدكتور" className="w-full px-4 py-3 rounded-xl bg-gray-100 dark:bg-[#2C2C2E]"/>
        <input name="link" placeholder="https:// رابط المحاضرة" dir="ltr" className="w-full px-4 py-3 rounded-xl bg-gray-100 dark:bg-[#2C2C2E]"/>
        <input type="file" name="file" className="w-full px-4 py-3 rounded-xl bg-gray-100 dark:bg-[#2C2C2E] text-sm"/>
        <button type="submit" className="w-full bg-[#0A84FF] text-white font-bold py-3 rounded-xl">إرسال للمراجعة</button>
      </form>
      <button onClick={()=>fetch("/api/auth/logout",{method:"POST"}).then(()=>location.href="/login")} className="text-sm text-red-500 font-bold">خروج</button>
    </main>
  );
}
