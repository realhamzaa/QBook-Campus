import * as jose from "jose";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";

const COOKIE = "qb_token";
const MAX_AGE = 60 * 60 * 24 * 30;

function secret(): Uint8Array {
  const s = process.env.AUTH_SECRET;
  if (!s) throw new Error("AUTH_SECRET missing");
  return new TextEncoder().encode(s);
}

export async function signToken(payload: { id: number; username: string; role: string }): Promise<string> {
  return await new jose.SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${MAX_AGE}s`)
    .sign(secret());
}

export async function verifyToken(token: string): Promise<{ id: number; username: string; role: string } | null> {
  try {
    const { payload } = await jose.jwtVerify(token, secret());
    return payload as never;
  } catch { return null; }
}

export async function setAuthCookie(token: string): Promise<void> {
  cookies().set(COOKIE, token, {
    httpOnly: true, sameSite: "lax", path: "/", maxAge: MAX_AGE,
    secure: process.env.NODE_ENV === "production",
  });
}

export async function clearAuthCookie(): Promise<void> {
  cookies().set(COOKIE, "", { path: "/", maxAge: 0 });
}

export async function getSession(): Promise<{ id: number; username: string; role: string } | null> {
  const t = cookies().get(COOKIE)?.value;
  if (!t) return null;
  return verifyToken(t);
}

export async function hashPassword(p: string): Promise<string> { return bcrypt.hash(p, 10); }
export async function verifyPassword(p: string, h: string): Promise<boolean> { return bcrypt.compare(p, h); }
