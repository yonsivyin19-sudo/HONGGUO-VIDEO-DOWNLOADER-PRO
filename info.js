export async function onRequestPost({ request, env }) {
  let body;
  try { body = await request.json(); } catch {
    return Response.json({ error: "សំណើមិនមែនជា JSON ត្រឹមត្រូវទេ។" }, { status: 400 });
  }
  if (!body?.url) return Response.json({ error: "សូមផ្ដល់ URL។" }, { status: 400 });
  try { new URL(body.url); } catch {
    return Response.json({ error: "URL មិនត្រឹមត្រូវទេ។" }, { status: 400 });
  }
  // Connect an authorized Hongguo API/provider here.
  // Do not scrape private endpoints or bypass DRM/access controls.
  if (!env.HONGGUO_API_BASE || !env.HONGGUO_API_TOKEN) {
    return Response.json({
      error: "API Hongguo មិនទាន់បានភ្ជាប់ទេ។ ត្រូវកំណត់ HONGGUO_API_BASE និង HONGGUO_API_TOKEN នៅ Cloudflare។"
    }, { status: 501 });
  }
  return Response.json({ error: "ត្រូវបន្ថែម adapter តាមឯកសារ API ដែលមានការអនុញ្ញាត។" }, { status: 501 });
}
