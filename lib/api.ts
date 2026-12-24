import { NextResponse } from "next/server";

export function ok<T>(data: T, init?: number) {
  return NextResponse.json({ success: true, ...data as object }, { status: init ?? 200 });
}
export function fail(message: string, status = 400, extra?: Record<string, unknown>) {
  return NextResponse.json({ success: false, error: message, ...extra }, { status });
}
export function catchError(e: unknown): ReturnType<typeof fail> {
  const msg = e instanceof Error ? e.message : "Internal error";
  console.error("[API]", msg);
  return fail(msg, 500);
}
