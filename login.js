function base64url(bytes) {
  let binary = "";
  bytes.forEach(b => binary += String.fromCharCode(b));
  return btoa(binary).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
}
export async function onRequestPost({request, env}) {
  if (!env.SITE_PASSWORD || !env.SESSION_SECRET) {
    return new Response("Site password is not configured.", {status:500});
  }
  let body;
  try { body = await request.json(); } catch { return new Response("Bad request", {status:400}); }
  if (typeof body.password !== "string" || body.password !== env.SITE_PASSWORD) {
    return new Response("Incorrect password", {status:401});
  }
  const expires = String(Math.floor(Date.now()/1000) + 60*60*24*30);
  const key = await crypto.subtle.importKey(
    "raw", new TextEncoder().encode(env.SESSION_SECRET), {name:"HMAC", hash:"SHA-256"}, false, ["sign"]
  );
  const signature = base64url(new Uint8Array(await crypto.subtle.sign(
    "HMAC", key, new TextEncoder().encode("daaliya-love-session:" + expires)
  )));
  return new Response("OK", {
    status:200,
    headers:{
      "Set-Cookie":`love_session=${expires}.${signature}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=${60*60*24*30}`,
      "Cache-Control":"no-store"
    }
  });
}
