export async function onRequestPost({ request, env }) {
  let body;
  try { body = await request.json(); } catch {
    return Response.json({ error: "សំណើមិនមែនជា JSON ត្រឹមត្រូវទេ។" }, { status: 400 });
  }
  if (!body?.token) return Response.json({ error: "បាត់ download token។" }, { status: 400 });
  // The authorized provider adapter should validate this token and return
  // a permitted download URL. Never accept arbitrary destination URLs here.
  if (!env.HONGGUO_API_BASE || !env.HONGGUO_API_TOKEN) {
    return Response.json({ error: "API Hongguo មិនទាន់បានភ្ជាប់ទេ។" }, { status: 501 });
  }
  return Response.json({ error: "ត្រូវបន្ថែម adapter តាមឯកសារ API ដែលមានការអនុញ្ញាត។" }, { status: 501 });
}
