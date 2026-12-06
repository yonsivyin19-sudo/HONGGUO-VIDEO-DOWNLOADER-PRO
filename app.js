
const WORKER_API_BASE =
  "https://hongguo-downloader-api-v2.YOUR-SUBDOMAIN.workers.dev";

const $ = (id) => document.getElementById(id);

let currentVideo = null;

async function callAPI(endpoint, data) {
  const response = await fetch(
    `${WORKER_API_BASE}${endpoint}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.error || result.message || `HTTP ${response.status}`
    );
  }

  return result;
}

function showStatus(message) {
  $("result").hidden = false;
  $("status").textContent = message;
}

$("checkBtn").addEventListener("click", async () => {
  const url = $("videoUrl").value.trim();

  if (!url) {
    showStatus("សូមបញ្ចូល Video Link ជាមុនសិន។");
    return;
  }

  $("checkBtn").disabled = true;
  showStatus("កំពុងភ្ជាប់ Worker API...");

  try {
    const data = await callAPI("/api/info", { url });

    currentVideo = data;

    showStatus(
      data.success
        ? "ទទួលបានព័ត៌មានវីដេអូ។"
        : data.message || data.error
    );
  } catch (error) {
    showStatus("API Error: " + error.message);
  } finally {
    $("checkBtn").disabled = false;
  }
});

$("downloadBtn").addEventListener("click", async () => {
  if (!currentVideo) return;

  showStatus("កំពុងពិនិត្យសិទ្ធិទាញយក...");

  try {
    const data = await callAPI("/api/download", {
      token: currentVideo.token
    });

    if (!data.url) {
      throw new Error("មិនទាន់មាន Download URL ទេ។");
    }

    window.location.href = data.url;
  } catch (error) {
    showStatus("Download Error: " + error.message);
  }
});
