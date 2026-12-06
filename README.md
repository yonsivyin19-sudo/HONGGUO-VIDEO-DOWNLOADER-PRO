# HONGGUO VIDEO DOWNLOADER PRO V2.0

Cloudflare Pages project upgraded from V1.1.

## Features
- Khmer / English / Chinese interface.
- Gemini AI assistant through a Cloudflare Pages Function (`/api/gemini`).
- Gemini API key stays server-side in Cloudflare Secrets; it is never placed in browser JavaScript.
- Check Hongguo link through the existing Worker API placeholder.
- Open a user-provided HTTPS direct video URL. Actual downloading depends on the source server's permissions, CORS, and browser behavior.
- Import, preview, and save local video files. Local files are not uploaded to the server.

## Deploy
1. Extract this ZIP.
2. Upload all files and folders inside `HONGGUO-VIDEO-DOWNLOADER-PRO-V2.0` to the root of your GitHub repository.
3. Deploy the repository with Cloudflare Pages (Framework preset: None; build command blank; build output directory `/`).
4. In Cloudflare Pages: Settings -> Variables and Secrets -> add secret `GEMINI_API_KEY` with your own Google AI Studio key.
5. Optionally add variable `GEMINI_MODEL` with a model name available to your Google AI Studio project. Default: `gemini-2.5-flash`.
6. Redeploy so the Pages Function receives the secret.

## Important limitations
- The Gemini key is used only by the server-side Pages Function.
- Do not paste API keys into chat, HTML, or `app.js`.
- Gemini does not itself download Hongguo videos or bypass restrictions.
- Hongguo metadata/download integration remains disabled (HTTP 501) until an official or otherwise authorized API/export method and credentials are supplied.
- The direct-link button only opens a user-supplied HTTPS URL. The source server decides whether it can be played or downloaded.
- This project does not scrape private endpoints, extract protected app storage, or bypass DRM/access controls.
