// Gate staging behind a token. Visiting any page with ?validate=<token> stores
// the token in a cookie, and later requests are checked against that cookie.
// The token is STG_TOKEN in ../stg.wrangler.jsonc. It is a light lock, since
// anyone who can read the repo can read it. If it is missing, all is refused.
const COOKIE = "__Host-stg";
const MAX_AGE = 60 * 60 * 24 * 30; // 30 days

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Never accept or answer a token over plain HTTP
    if (url.protocol === "http:" && url.hostname !== "localhost" && url.hostname !== "127.0.0.1") {
      url.protocol = "https:";
      return Response.redirect(url.toString(), 301);
    }

    // A valid ?validate= link is answered with the page itself, not a redirect,
    // so tools that do not keep cookies can still read that one page
    const link = url.searchParams.get("validate");
    const token = link ?? readCookie(request, COOKIE);
    if (!isValid(token, env.STG_TOKEN)) return refuse();

    const asset = await env.ASSETS.fetch(request);
    const response = new Response(asset.body, asset);
    response.headers.set("Cache-Control", "private, no-cache");
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
    if (link !== null) {
      response.headers.append(
        "Set-Cookie",
        `${COOKIE}=${encodeURIComponent(token)}; Path=/; Max-Age=${MAX_AGE}; HttpOnly; Secure; SameSite=Lax`,
      );
    }
    return response;
  },
};

function refuse() {
  return new Response("Not found", {
    status: 404,
    headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" },
  });
}

function readCookie(request, name) {
  for (const part of (request.headers.get("Cookie") || "").split(";")) {
    const [key, ...value] = part.trim().split("=");
    if (key !== name) continue;
    try {
      return decodeURIComponent(value.join("="));
    } catch {
      return "";
    }
  }
  return "";
}

function isValid(token, expected) {
  return Boolean(expected) && token === expected;
}
