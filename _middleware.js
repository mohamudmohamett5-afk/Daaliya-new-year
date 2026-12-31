async function validSession(request, secret) {
  const cookie = request.headers.get("Cookie") || "";
  const match = cookie.match(/(?:^|;\s*)love_session=([^;]+)/);
  if (!match || !secret) return false;
  const [expires, signature] = decodeURIComponent(match[1]).split(".");
  if (!expires || !signature || Number(expires) < Math.floor(Date.now()/1000)) return false;
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), {name:"HMAC", hash:"SHA-256"}, false, ["verify"]);
  const data = new TextEncoder().encode("daaliya-love-session:" + expires);
  let sig;
  try { sig = Uint8Array.from(atob(signature.replace(/-/g,"+").replace(/_/g,"/")), c => c.charCodeAt(0)); }
  catch { return false; }
  return crypto.subtle.verify("HMAC", key, sig, data);
}
export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.pathname !== "/surprise.html" && !url.pathname.startsWith("/assets/")) return context.next();
  if (await validSession(context.request, context.env.SESSION_SECRET)) return context.next();
  return Response.redirect(new URL("/", url), 302);
}
