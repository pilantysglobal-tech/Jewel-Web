import { createHash, timingSafeEqual } from "node:crypto";
import jwt from "jsonwebtoken";
import { NextResponse } from "next/server";

const cookieName = "pilantys_admin";
const lifetime = 8 * 60 * 60;
const audience = "pilantys-product-admin";

export function adminReply(body, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "private, no-store" } });
}

export function adminPassword() {
  const password = process.env.ADMIN_PASSWORD;
  return password?.length >= 16 ? password : null;
}

export function passwordMatches(input, password) {
  if (typeof input !== "string" || input.length > 512) return false;
  const digest = value => createHash("sha256").update(value).digest();
  return timingSafeEqual(digest(input), digest(password));
}

export function isAdmin(request) {
  const password = adminPassword();
  const token = request.cookies.get(cookieName)?.value;
  if (!password || !token) return false;
  try {
    jwt.verify(token, `pilantys-admin:${password}`, { algorithms: ["HS256"], audience });
    return true;
  } catch {
    return false;
  }
}

export function setAdminSession(request, password) {
  const response = adminReply({ signedIn: Boolean(password) });
  const token = password ? jwt.sign({}, `pilantys-admin:${password}`, { audience, expiresIn: lifetime }) : "";
  response.cookies.set(cookieName, token, {
    httpOnly: true,
    secure: request.nextUrl.protocol === "https:" || process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/api/admin",
    maxAge: password ? lifetime : 0,
  });
  return response;
}
