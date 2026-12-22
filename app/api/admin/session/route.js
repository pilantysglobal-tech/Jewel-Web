import { getCloudflareContext } from "@opennextjs/cloudflare";
import { adminPassword, adminReply, isAdmin, passwordMatches, setAdminSession } from "../../../lib/admin-session";

export function GET(request) {
  return adminReply({ signedIn: isAdmin(request) });
}

export async function POST(request) {
  const password = adminPassword();
  if (!password) return adminReply({ error: "Set an admin password of at least 16 characters." }, 503);
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") {
    return adminReply({ error: "Expected JSON." }, 415);
  }

  let limiter;
  try {
    limiter = getCloudflareContext().env.ADMIN_LOGIN_LIMIT;
  } catch {
    // The regular Next.js development server has no Worker bindings.
  }
  if (limiter) {
    const key = request.headers.get("cf-connecting-ip") || "unknown";
    const { success } = await limiter.limit({ key });
    if (!success) return adminReply({ error: "Too many sign-in attempts. Try again in a minute." }, 429);
  }

  const input = await request.json().catch(() => null);
  if (!passwordMatches(input?.password, password)) {
    return adminReply({ error: "Incorrect admin password." }, 401);
  }
  return setAdminSession(request, password);
}

export function DELETE(request) {
  return setAdminSession(request, null);
}
