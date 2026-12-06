const WORKER_API_BASE = "";
const $ = id => document.getElementById(id);
let selectedFile = null, previewUrl = null;

const translations = {
  km: {
    tagline:"វីដេអូរបស់អ្នក • បណ្ណាល័យរបស់អ្នក", language:"ភាសា",
    checkTitle:"ពិនិត្យ Link Hongguo", videoLink:"តំណភ្ជាប់វីដេអូ", checkBtn:"ពិនិត្យ Link",
    apiHint:"ការទាញយកពី Hongguo ត្រូវការចំណុចប្រទាក់ដែលម្ចាស់សេវាអនុញ្ញាត។",
    aiTitle:"Gemini AI ជំនួយការ", aiHint:"បញ្ចូល Link ឬសំណួរ ដើម្បីឱ្យ Gemini ជួយពិនិត្យ និងណែនាំ។ AI មិនទាញយក ឬដោះសោវីដេអូទេ។",
    aiPlaceholder:"ឧទាហរណ៍៖ សូមជួយពន្យល់ Link នេះ...", aiBtn:"សួរ Gemini AI",
    directTitle:"ទាញយកពី Direct Video Link", directHint:"ប្រើតែតំណ MP4/WebM ផ្ទាល់ដែលអ្នកមានសិទ្ធិទាញយក។ តំណខ្លះអាចមិនដំណើរការដោយសារការកំណត់របស់ម្ចាស់ Server ឬ Browser។",
    directLabel:"Direct Video URL (HTTPS)", directBtn:"បើក / ទាញយក Direct Link",
    localTitle:"បញ្ចូលវីដេអូពីទូរស័ព្ទ", localHint:"ជ្រើសរើស MP4 ឬវីដេអូដែលអ្នកមានសិទ្ធិប្រើ។ ឯកសារនឹងបើកក្នុង Browser មិនត្រូវបានផ្ញើទៅ Server ទេ។",
    chooseVideo:"＋ ជ្រើសរើសវីដេអូ", saveBtn:"រក្សាទុកឯកសារទៅទូរស័ព្ទ", clearBtn:"ដកចេញ",
    libraryTitle:"បណ្ណាល័យវីដេអូ", emptyLibrary:"មិនទាន់មានវីដេអូទេ។",
    libraryHint:"បញ្ជីនេះស្ថិតក្នុង Browser បច្ចុប្បន្ន។ បិទទំព័រ ឬ Refresh អាចត្រូវបញ្ចូលឯកសារឡើងវិញ។",
    enterLink:"សូមបញ្ចូល Link ជាមុនសិន។", badUrl:"សូមប្រើ HTTPS URL ដែលត្រឹមត្រូវ។",
    checking:"កំពុងពិនិត្យការភ្ជាប់ Worker API...", noProvider:"Worker បានទទួល Link ប៉ុន្តែមិនទាន់មាន Hongguo API ដែលមានការអនុញ្ញាតទេ។",
    apiFail:"មិនអាចភ្ជាប់ Worker បានទេ។ សូមពិនិត្យការកំណត់។", aiWait:"កំពុងភ្ជាប់ Gemini AI...",
    aiEmpty:"សូមសរសេរសំណួរ ឬបញ្ចូល Link ជាមុនសិន។", aiFail:"មិនអាចប្រើ Gemini AI បានទេ។ សូមពិនិត្យ Cloudflare Secret GEMINI_API_KEY។",
    directEmpty:"សូមបញ្ចូល Direct Video URL ជាមុនសិន។", directOpen:"កំពុងបើក Link។ ប្រសិនបើ Server អនុញ្ញាត Browser នឹងបង្ហាញ ឬទាញយកវីដេអូ។",
    selectVideo:"សូមជ្រើសរើសឯកសារវីដេអូ។"
  },
  en: {
    tagline:"Your videos • Your library", language:"Language",
    checkTitle:"Check Hongguo Link", videoLink:"Video link", checkBtn:"Check Link",
    apiHint:"Downloading from Hongguo requires an interface authorized by the service owner.",
    aiTitle:"Gemini AI Assistant", aiHint:"Enter a link or question for Gemini to analyze and explain. AI does not download or unlock videos.",
    aiPlaceholder:"Example: Please explain this link...", aiBtn:"Ask Gemini AI",
    directTitle:"Download from Direct Video Link", directHint:"Use only direct MP4/WebM links you are authorized to download. Some links may not work due to server or browser restrictions.",
    directLabel:"Direct Video URL (HTTPS)", directBtn:"Open / Download Direct Link",
    localTitle:"Import video from phone", localHint:"Choose an MP4 or video you have permission to use. The file opens in your browser and is not uploaded to a server.",
    chooseVideo:"＋ Choose video", saveBtn:"Save video to phone", clearBtn:"Remove",
    libraryTitle:"Video Library", emptyLibrary:"No videos yet.",
    libraryHint:"This list exists only in the current browser. After closing or refreshing, you may need to import files again.",
    enterLink:"Please enter a link first.", badUrl:"Please enter a valid HTTPS URL.",
    checking:"Checking Worker API connection...", noProvider:"Worker received the link, but no authorized Hongguo API is configured.",
    apiFail:"Could not connect to the Worker. Check the configuration.", aiWait:"Connecting to Gemini AI...",
    aiEmpty:"Please enter a question or link first.", aiFail:"Gemini AI is unavailable. Check the Cloudflare GEMINI_API_KEY secret.",
    directEmpty:"Please enter a direct video URL first.", directOpen:"Opening link. If the server allows it, your browser will play or download the video.",
    selectVideo:"Please choose a video file."
  },
  zh: {
    tagline:"您的视频 • 您的视频库", language:"语言",
    checkTitle:"检查红果链接", videoLink:"视频链接", checkBtn:"检查链接",
    apiHint:"从红果下载需要获得服务所有者授权的接口。",
    aiTitle:"Gemini AI 助手", aiHint:"输入链接或问题，让 Gemini 帮助分析和解释。AI 不会下载或解锁视频。",
    aiPlaceholder:"例如：请解释这个链接……", aiBtn:"询问 Gemini AI",
    directTitle:"通过直接视频链接下载", directHint:"仅使用您有权下载的 MP4/WebM 直接链接。服务器或浏览器限制可能导致部分链接无法使用。",
    directLabel:"直接视频 URL (HTTPS)", directBtn:"打开 / 下载直接链接",
    localTitle:"从手机导入视频", localHint:"选择您有权使用的 MP4 或视频文件。文件仅在浏览器中打开，不会上传到服务器。",
    chooseVideo:"＋ 选择视频", saveBtn:"保存视频到手机", clearBtn:"移除",
    libraryTitle:"视频库", emptyLibrary:"暂无视频。",
    libraryHint:"此列表仅保存在当前浏览器中。关闭或刷新页面后，可能需要重新导入文件。",
    enterLink:"请先输入链接。", badUrl:"请输入有效的 HTTPS 链接。",
    checking:"正在检查 Worker API 连接……", noProvider:"Worker 已收到链接，但尚未配置获得授权的红果 API。",
    apiFail:"无法连接 Worker，请检查配置。", aiWait:"正在连接 Gemini AI……",
    aiEmpty:"请先输入问题或链接。", aiFail:"Gemini AI 暂不可用。请检查 Cloudflare Secret：GEMINI_API_KEY。",
    directEmpty:"请先输入直接视频链接。", directOpen:"正在打开链接。如果服务器允许，浏览器将播放或下载视频。",
    selectVideo:"请选择视频文件。"
  }
};
let lang = localStorage.getItem("hgd_lang") || "km";
if (!translations[lang]) lang = "km";

function t(key) { return translations[lang][key] || translations.km[key] || key; }
function applyLanguage() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n; el.textContent = t(key);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
  $("language").value = lang;
}
$("language").addEventListener("change", e => {
  lang = e.target.value; localStorage.setItem("hgd_lang", lang); applyLanguage();
});
applyLanguage();

function status(id, message) { const el = $(id); el.hidden = false; el.textContent = message; }
function validHttps(raw) {
  try { const u = new URL(raw); return u.protocol === "https:" ? u : null; }
  catch { return null; }
}

$("checkBtn").addEventListener("click", async () => {
  const raw = $("videoUrl").value.trim();
  if (!raw) return status("apiStatus", t("enterLink"));
  const parsed = validHttps(raw);
  if (!parsed) return status("apiStatus", t("badUrl"));
  $("checkBtn").disabled = true; status("apiStatus", t("checking"));
  try {
    const r = await fetch(WORKER_API_BASE + "/api/info", {
      method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({url:parsed.href})
    });
    const d = await r.json().catch(() => ({}));
    if (r.status === 501) status("apiStatus", t("noProvider"));
    else if (!r.ok) status("apiStatus", d.error || `API Error: HTTP ${r.status}`);
    else status("apiStatus", d.message || "API response received.");
  } catch { status("apiStatus", t("apiFail")); }
  finally { $("checkBtn").disabled = false; }
});

$("aiBtn").addEventListener("click", async () => {
  const prompt = $("aiPrompt").value.trim();
  if (!prompt) return status("aiStatus", t("aiEmpty"));
  $("aiBtn").disabled = true; status("aiStatus", t("aiWait"));
  try {
    const r = await fetch("/api/gemini", {
      method:"POST", headers:{"Content-Type":"application/json"},
      body:JSON.stringify({prompt, language:lang})
    });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(d.error || `HTTP ${r.status}`);
    status("aiStatus", d.text || "No response.");
  } catch (e) { status("aiStatus", `${t("aiFail")}\n${e.message}`); }
  finally { $("aiBtn").disabled = false; }
});

$("directBtn").addEventListener("click", () => {
  const raw = $("directUrl").value.trim();
  if (!raw) return status("directStatus", t("directEmpty"));
  const url = validHttps(raw);
  if (!url) return status("directStatus", t("badUrl"));
  status("directStatus", t("directOpen"));
  const a = document.createElement("a");
  a.href = url.href; a.target = "_blank"; a.rel = "noopener noreferrer";
  a.download = ""; document.body.appendChild(a); a.click(); a.remove();
});

function size(n) { return n < 1048576 ? (n/1024).toFixed(1)+" KB" : (n/1048576).toFixed(2)+" MB"; }
$("videoFile").addEventListener("change", () => {
  const f = $("videoFile").files?.[0]; if (!f) return;
  if (!f.type.startsWith("video/")) { alert(t("selectVideo")); return; }
  selectedFile = f;
  if (previewUrl) URL.revokeObjectURL(previewUrl);
  previewUrl = URL.createObjectURL(f); $("videoPlayer").src = previewUrl;
  $("fileName").textContent = f.name; $("fileSize").textContent = size(f.size);
  $("localPreview").hidden = false;
  const list = $("library");
  if (list.querySelector(".muted")) list.innerHTML = "";
  const li = document.createElement("li"); li.textContent = f.name + " — " + size(f.size); list.prepend(li);
});
$("saveBtn").addEventListener("click", () => {
  if (!selectedFile) return;
  const u = URL.createObjectURL(selectedFile), a = document.createElement("a");
  a.href = u; a.download = selectedFile.name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(u), 30000);
});
$("clearBtn").addEventListener("click", () => {
  $("videoPlayer").pause(); $("videoPlayer").removeAttribute("src"); $("videoPlayer").load();
  if (previewUrl) URL.revokeObjectURL(previewUrl);
  previewUrl = null; selectedFile = null; $("videoFile").value = ""; $("localPreview").hidden = true;
});