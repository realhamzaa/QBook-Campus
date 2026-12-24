import "./globals.css";
import Link from "next/link";

export const metadata = { title: "QBook - ملخصات الجامعة", description: "كل ما تحتاجه من ملخصات في مكان واحد" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className="dark">
      <body className="bg-[#F2F2F7] dark:bg-black text-gray-900 dark:text-white min-h-screen flex flex-col">
        <header className="sticky top-0 z-40 bg-white/80 dark:bg-[#1C1C1E]/80 backdrop-blur border-b border-gray-200 dark:border-white/10 px-4 py-3 flex justify-between items-center">
          <Link href="/" className="font-black text-xl tracking-tight">📚 QBook</Link>
          <nav className="flex gap-2">
            <Link href="/calendar" className="text-sm font-bold px-3 py-1.5 rounded-xl bg-gray-100 dark:bg-white/10">التقويم</Link>
            <Link href="/login" className="text-sm font-bold px-3 py-1.5 rounded-xl bg-[#0A84FF] text-white">الناشر</Link>
          </nav>
        </header>
        <div className="flex-1">{children}</div>
        <footer className="text-center text-xs text-gray-400 py-6">© QBook 2026</footer>
      </body>
    </html>
  );
}
