const $ = (id) => document.getElementById(id);
let currentVideo = null;

function showStatus(message) {
  $("result").hidden = false;
  $("status").textContent = message;
}
function addHistory(url) {
  const list = $("history");
  const empty = list.querySelector(".muted");
  if (empty) list.innerHTML = "";
  const item = document.createElement("li");
  item.textContent = url;
  list.prepend(item);
}
async function postJson(path, body) {
  const response = await fetch(path, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify(body)
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || `Server error (${response.status})`);
  return data;
}
$("checkBtn").addEventListener("click", async () => {
  const url = $("videoUrl").value.trim();
  if (!url) return showStatus("សូមបញ្ចូល Link ជាមុនសិន។");
  try {
    new URL(url);
  } catch {
    return showStatus("Link មិនត្រឹមត្រូវទេ។");
  }
  $("checkBtn").disabled = true;
  $("downloadBtn").hidden = true;
  $("details").textContent = "";
  showStatus("កំពុងពិនិត្យ...");
  try {
    const data = await postJson("/api/info", {url});
    currentVideo = data;
    $("status").textContent = "រកឃើញព័ត៌មានវីដេអូ។";
    $("details").textContent = data.title || "គ្មានចំណងជើងពីប្រភព";
    $("downloadBtn").hidden = !data.downloadable;
    addHistory(url);
  } catch (error) {
    $("status").textContent = error.message;
  } finally {
    $("checkBtn").disabled = false;
  }
});
$("downloadBtn").addEventListener("click", async () => {
  if (!currentVideo || !currentVideo.downloadable) return;
  $("downloadBtn").disabled = true;
  showStatus("កំពុងរៀបចំការទាញយក...");
  try {
    const data = await postJson("/api/download", {token: currentVideo.token});
    if (!data.url) throw new Error("ប្រភពមិនបានផ្ដល់តំណទាញយកទេ។");
    window.location.href = data.url;
    showStatus("បានបញ្ជូនទៅតំណទាញយក។");
  } catch (error) {
    showStatus(error.message);
  } finally {
    $("downloadBtn").disabled = false;
  }
});
