import { NextRequest } from "next/server";
import { query } from "@/lib/db";
import { verifyPassword, signToken, setAuthCookie } from "@/lib/auth";
import { fail, ok, catchError } from "@/lib/api";

export async function POST(req: NextRequest) {
  try {
    const { username, password } = await req.json();
    if (!username || !password) return fail("Missing fields", 400);
    const rows = await query<{ id: number; username: string; password: string; role: string; status: string }>(
      "SELECT id, username, password, role, status FROM users WHERE username=? LIMIT 1", [String(username).trim()]
    );
    const user = rows[0];
    if (!user || !(await verifyPassword(String(password), user.password))) return fail("Invalid credentials", 401);
    if (user.status === "frozen") return fail("Account frozen", 403);
    const token = await signToken({ id: user.id, username: user.username, role: user.role });
    await setAuthCookie(token);
    return ok({ role: user.role });
  } catch (e) { return catchError(e); }
}
