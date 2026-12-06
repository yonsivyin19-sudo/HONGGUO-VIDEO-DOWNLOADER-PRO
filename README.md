# HONGGUO VIDEO DOWNLOADER PRO V1.0

Cloudflare Pages starter project.

## Deploy
1. Upload this folder to a GitHub repository.
2. In Cloudflare Pages, connect the repository.
3. Use build command: (leave blank)
4. Build output directory: `/` (project root).
5. Deploy.

## Required API integration
The UI and Pages Functions are scaffolded. Actual Hongguo metadata/download support is **not enabled** until an authorized Hongguo API/provider and its documented request/response format are supplied.

Set these Cloudflare Pages environment variables only when you have a legitimate provider:
- `HONGGUO_API_BASE`
- `HONGGUO_API_TOKEN` (Secret)

Do not put API tokens in `app.js` or other browser-visible files. Do not bypass DRM, authentication, or access controls.
