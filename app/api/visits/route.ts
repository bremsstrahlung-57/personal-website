import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  // fixed: Next.js can rewrite a loopback address to localhost.
  if (request.headers.get("sec-fetch-site") !== "same-origin") {
    return new Response(null, { status: 403 });
  }

  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  const unavailable = () => new Response(null, { status: 503 });
  if (!url || !token) return unavailable();

  const returning = request.cookies.has("visited");
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([returning ? "GET" : "INCR", "portfolio:visits"]),
      cache: "no-store",
      signal: AbortSignal.timeout(3000),
    });
    if (!response.ok) return unavailable();
    const count = Number((await response.json()).result);
    if (!Number.isSafeInteger(count) || count < 1) return unavailable();

    const result = NextResponse.json({ count });
    result.cookies.set("visited", "1", {
      httpOnly: true,
      sameSite: "lax",
      secure: request.nextUrl.protocol === "https:",
      maxAge: 1800,
      path: "/api/visits",
    });
    return result;
  } catch {
    return unavailable();
  }
}
