// IndexNow key file (https://www.indexnow.org): Bing and Yandex fetch it to verify that pings from the API
// (manage.py indexnow_ping, and the ping on publish) really come from this site. The middleware skips paths
// with a dot, so this is served at /indexnow-key.txt as-is. INDEXNOW_KEY is server-only (not NEXT_PUBLIC)
// and must equal INDEXNOW_KEY in the Django API's env. Unset = 404, so no key file is ever half-configured.
export const dynamic = "force-dynamic";

export function GET() {
  const key = process.env.INDEXNOW_KEY?.trim();
  if (!key) return new Response("Not found", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  return new Response(key, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
