export async function onRequestPost({ request, env }) {
  if (!env.GEMINI_API_KEY) {
    return Response.json({ success: false, error: "GEMINI_API_KEY Cloudflare Secret is not configured." }, { status: 503 });
  }

  let body;
  try { body = await request.json(); }
  catch { return Response.json({ success: false, error: "Invalid JSON body." }, { status: 400 }); }

  const prompt = typeof body?.prompt === "string" ? body.prompt.trim() : "";
  if (!prompt) return Response.json({ success: false, error: "Prompt is required." }, { status: 400 });
  if (prompt.length > 4000) return Response.json({ success: false, error: "Prompt is too long (maximum 4000 characters)." }, { status: 413 });

  const languageNames = { km: "Khmer", en: "English", zh: "Chinese" };
  const language = languageNames[body.language] || "Khmer";
  const model = env.GEMINI_MODEL || "gemini-2.5-flash";

  const systemInstruction = `You are a safe video-link helper for HONGGUO VIDEO DOWNLOADER PRO. Reply in ${language}. You may explain a user-provided URL as text and give general guidance. Do not claim to have opened or verified the URL. Do not provide methods to bypass DRM, paywalls, authentication, private app storage, or access controls. Explain that Hongguo downloading requires an official or otherwise authorized API/export method.`;
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;

  let upstream;
  try {
    upstream = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": env.GEMINI_API_KEY
      },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemInstruction }] },
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.3, maxOutputTokens: 700 }
      })
    });
  } catch {
    return Response.json({ success: false, error: "Could not connect to Gemini API." }, { status: 502 });
  }

  const data = await upstream.json().catch(() => ({}));
  if (!upstream.ok) {
    const message = data?.error?.message || `Gemini API returned HTTP ${upstream.status}`;
    return Response.json({ success: false, error: message }, { status: upstream.status });
  }

  const text = data?.candidates?.[0]?.content?.parts?.map(p => p.text || "").join("").trim();
  if (!text) return Response.json({ success: false, error: "Gemini returned an empty response." }, { status: 502 });
  return Response.json({ success: true, text });
}