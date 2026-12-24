"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [u, setU] = useState(""); const [p, setP] = useState(""); const [err, setErr] = useState("");
  const router = useRouter();
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setErr("");
    const r = await fetch("/api/auth/login", { method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify({ username:u, password:p }) }).then(x=>x.json());
    if (!r.success) return setErr(r.error);
    router.push(r.role==="admin" ? "/admin" : "/publisher");
  }
  return (
    <main className="flex-1 flex items-center justify-center p-4">
      <form onSubmit={submit} className="w-full max-w-sm bg-[#1C1C1E] rounded-[32px] p-8 border border-white/10 space-y-4">
        <h1 className="text-xl font-black text-center text-white">بوابة الناشرين</h1>
        {err && <div className="bg-red-500/20 text-red-400 p-3 rounded-xl text-sm text-center">{err}</div>}
        <input value={u} onChange={e=>setU(e.target.value)} placeholder="اسم المستخدم" className="w-full px-4 py-3 rounded-[20px] bg-[#2C2C2E] text-white" required/>
        <input type="password" value={p} onChange={e=>setP(e.target.value)} placeholder="كلمة المرور" className="w-full px-4 py-3 rounded-[20px] bg-[#2C2C2E] text-white" required/>
        <button type="submit" className="w-full bg-[#0A84FF] text-white font-bold py-3 rounded-[20px]">تسجيل الدخول</button>
      </form>
    </main>
  );
}
