import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

export const COOKIE = "celt_admin";

function secret(): string | null {
  const value = process.env.ADMIN_PASSWORD?.trim();
  return value ? value : null;
}

export function adminConfigured(): boolean {
  return Boolean(secret());
}

export function signAdmin(password: string): string {
  return createHmac("sha256", password).update("celt-advisor-admin-v1").digest("hex");
}

export function passwordMatches(input: string): boolean {
  const expected = secret();
  if (!expected) return false;
  const a = Buffer.from(input);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export async function isAdmin(): Promise<boolean> {
  const expected = secret();
  if (!expected) return false;
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value ?? "";
  const valid = signAdmin(expected);
  const a = Buffer.from(token);
  const b = Buffer.from(valid);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}
