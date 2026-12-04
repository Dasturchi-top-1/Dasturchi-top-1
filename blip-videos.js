(() => {
"use strict";
const API = "https://saytim-uchun.onrender.com";
const $ = id => document.getElementById(id);
const button = $("bvGenerate");
if (!button || button.dataset.ready) return;
button.dataset.ready = "1";
function authHeaders() {
  const headers = {"Content-Type":"application/json"};
  const token = (localStorage.getItem("blip_jwt") || sessionStorage.getItem("blip_jwt"));
  if (token) headers.Authorization = "Bearer " + token;
  return headers;
}
button.addEventListener("click", async () => {
  const topic = $("bvTopic").value.trim();
  const status = $("bvStatus");
  if (topic.length < 3) { status.textContent = "Avval video mavzusini kiriting."; return; }
  const settings = {
    topic,
    format: $("bvFormat").value,
    language: $("bvLanguage").value,
    duration: $("bvDuration").value,
    style: $("bvStyle").value
  };
  const prompt = [
    "Video mavzusi: " + settings.topic,
    "Format: " + settings.format,
    "Til: " + settings.language,
    "Davomiyligi: " + settings.duration + " soniya",
    "Uslub: " + settings.style,
    "",
    "Professional video rejasi tuz. Javobni quyidagi bo‘limlarga ajrat:",
    "1. Video g‘oyasi va auditoriya",
    "2. Birinchi 2 soniya uchun kuchli Hook",
    "3. Vaqti ko‘rsatilgan sahnalar ketma-ketligi",
    "4. Har bir sahna uchun vizual tavsif va alohida video-generator prompti",
    "5. Kamera rakursi va harakati",
    "6. Diktor matni va ekrandagi subtitr",
    "7. Ovoz/musiqa kayfiyati",
    "8. Yakuniy CTA",
    "Davomiylik va formatga qat’iy amal qil. Javobni " + settings.language + " tilida yoz."
  ].join("\n");
  button.disabled = true;
  button.textContent = "⏳ Ssenariy tayyorlanmoqda…";
  status.textContent = "Black AI video rejasini tuzmoqda…";
  $("bvResult").hidden = true;
  try {
    const response = await fetch(API + "/api/chat", {
      method:"POST", headers:authHeaders(), credentials:"include",
      body:JSON.stringify({
        message:prompt,
        systemPrompt:"Sen BLIP Videos AI Director yordamchisisan. Aniq, ijodiy, ishlab chiqarishga tayyor video ssenariy va storyboard yarat. Foydalanuvchi mavzusidan chetga chiqma."
      })
    });
    const data = await response.json();
    if (!response.ok || !data.success || !data.reply) throw new Error(data.error || "AI javob bermadi.");
    $("bvOutput").textContent = data.reply;
    $("bvResult").hidden = false;
    status.textContent = "✅ Ssenariy tayyor. AI: " + (data.provider || "BLIP AI");
  } catch (error) {
    status.textContent = "❌ " + (error.message || "Ulanishda xatolik.");
  } finally {
    button.disabled = false;
    button.textContent = "🎥 AI Director — ssenariy yaratish";
  }
});
$("bvCopy").addEventListener("click", async () => {
  const value = $("bvOutput").textContent;
  try { await navigator.clipboard.writeText(value); $("bvStatus").textContent = "Ssenariy nusxalandi."; }
  catch (_) { $("bvStatus").textContent = "Nusxalash uchun matnni belgilang."; }
});
})();