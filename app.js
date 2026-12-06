const WORKER_API_BASE="https://hongguo-downloader-api-v2.yonsivyin19.workers.dev";
const $=id=>document.getElementById(id);
let selectedFile=null,previewUrl=null;
function status(message){$("apiStatus").hidden=false;$("apiStatus").textContent=message;}
$("checkBtn").addEventListener("click",async()=>{
 const raw=$("videoUrl").value.trim();if(!raw)return status("សូមបញ្ចូល Link ជាមុនសិន។");
 let parsed;try{parsed=new URL(raw);if(parsed.protocol!=="https:")throw Error();}catch{return status("សូមប្រើ HTTPS URL ដែលត្រឹមត្រូវ។");}
 $("checkBtn").disabled=true;status("កំពុងពិនិត្យការភ្ជាប់ Worker API...");
 try{const r=await fetch(WORKER_API_BASE+"/api/info",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({url:parsed.href})});const d=await r.json().catch(()=>({}));
 if(r.status===501)status("Worker បានទទួល Link ប៉ុន្តែមិនទាន់មាន Hongguo API ដែលមានការអនុញ្ញាតទេ។");
 else if(!r.ok)status(d.error||`API Error: HTTP ${r.status}`);else status(d.message||"API បានឆ្លើយតប។");
 }catch(e){status("មិនអាចភ្ជាប់ Worker បានទេ។ សូមពិនិត្យ URL និង CORS។");}finally{$("checkBtn").disabled=false;}
});
function size(n){return n<1048576?(n/1024).toFixed(1)+" KB":(n/1048576).toFixed(2)+" MB";}
$("videoFile").addEventListener("change",()=>{
 const f=$("videoFile").files?.[0];if(!f)return;if(!f.type.startsWith("video/")){alert("សូមជ្រើសរើសឯកសារវីដេអូ។");return;}
 selectedFile=f;if(previewUrl)URL.revokeObjectURL(previewUrl);previewUrl=URL.createObjectURL(f);$("videoPlayer").src=previewUrl;$("fileName").textContent=f.name;$("fileSize").textContent=size(f.size);$("localPreview").hidden=false;
 const list=$("library");if(list.querySelector(".muted"))list.innerHTML="";const li=document.createElement("li");li.textContent=f.name+" — "+size(f.size);list.prepend(li);
});
$("saveBtn").addEventListener("click",()=>{if(!selectedFile)return;const u=URL.createObjectURL(selectedFile),a=document.createElement("a");a.href=u;a.download=selectedFile.name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),30000);});
$("clearBtn").addEventListener("click",()=>{$("videoPlayer").pause();$("videoPlayer").removeAttribute("src");$("videoPlayer").load();if(previewUrl)URL.revokeObjectURL(previewUrl);previewUrl=null;selectedFile=null;$("videoFile").value="";$("localPreview").hidden=true;});
