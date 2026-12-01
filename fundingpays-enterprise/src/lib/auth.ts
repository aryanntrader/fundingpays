import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";
import { db } from "@/lib/db";

const secret = new TextEncoder().encode(process.env.JWT_SECRET || "dev-only-change-this-secret-now-please");

export async function createSession(user: { id: string; role: string }) {
  const token = await new SignJWT({ role: user.role }).setProtectedHeader({ alg: "HS256" })
    .setSubject(user.id).setIssuedAt().setExpirationTime("7d").sign(secret);
  (await cookies()).set("fundingpays_session", token, {
    httpOnly: true, secure: process.env.NODE_ENV === "production",
    sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 7
  });
}
export async function getSessionUser() {
  const token = (await cookies()).get("fundingpays_session")?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret);
    if (!payload.sub) return null;
    return await db.user.findUnique({ where: { id: payload.sub }, select: { id: true, name: true, email: true, role: true, isActive: true } });
  } catch { return null; }
}
export async function requireAdmin() {
  const user = await getSessionUser();
  if (!user || user.role !== "ADMIN" || !user.isActive) throw new Error("FORBIDDEN");
  return user;
}
