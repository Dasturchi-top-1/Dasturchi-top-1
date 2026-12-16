import { runGroup } from "./core/orchestrator.js";

const API_BASE = (window.BLIP_GROUP_CONFIG?.apiBase || "").replace(/\/$/, "");
const $ = (id) => document.getElementById(id);
const state = { models: [], selected: new Set(), loading: false };

function setServer(online, label) {
  $("serverDot").classList.toggle("online", online);
  $("serverStatus").textContent = label;
}
function updateControls() {
  $("selectedCount").textContent = state.selected.size + " tanlandi";
  $("runBtn").disabled = state.selected.size < 2 || state.loading || !$("question").value.trim();
  $("questionHint").textContent = state.selected.size < 2 ? "Kamida 2 ta model tanlang." : "Savolingizni yozib, jamoani ishga tushiring.";
}
function renderModels() {
  const root = $("modelList");
  root.replaceChildren();
  if (!state.models.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "Model ro‘yxati hozircha olinmadi. Server API tayyor bo‘lgach, modellar shu yerda ko‘rinadi.";
    root.append(empty);
    return;
  }
  state.models.forEach((model) => {
    const id = String(model.id || "");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "model-card" + (state.selected.has(id) ? " selected" : "");
    button.setAttribute("aria-pressed", String(state.selected.has(id)));
    const icon = document.createElement("span");
    icon.className = "model-icon";
    icon.textContent = String(model.icon || "AI").slice(0, 3);
    const details = document.createElement("span");
    const name = document.createElement("span");
    name.className = "model-name";
    name.textContent = model.name || id;
    const tag = document.createElement("span");
    tag.className = "model-tag";
    tag.textContent = model.free ? "Bepul · OpenRouter" : "OpenRouter";
    details.append(name, tag);
    button.append(icon, details);
    button.addEventListener("click", () => {
      if (state.selected.has(id)) state.selected.delete(id);
      else state.selected.add(id);
      renderModels();
      updateControls();
    });
    root.append(button);
  });
}
async function loadModels() {
  try {
    const response = await fetch(API_BASE + "/api/blip-group/models", { credentials: "include", headers: { Accept: "application/json" } });
    if (!response.ok) throw new Error("API " + response.status);
    const data = await response.json();
    state.models = Array.isArray(data.models) ? data.models : [];
    setServer(true, "Server ulandi");
    renderModels();
  } catch {
    setServer(false, "Server API hali tayyor emas");
    renderModels();
  }
}
async function startGroup() {
  const question = $("question").value.trim();
  if (!question || state.selected.size < 2 || state.loading) return;
  state.loading = true;
  updateControls();
  $("runBtn").textContent = "AI jamoasi ishlayapti…";
  $("results").hidden = false;
  $("answerGrid").replaceChildren();
  $("blackResult").hidden = true;
  try {
    const result = await runGroup({ apiBase: API_BASE, question, modelIds: [...state.selected] });
    (result.answers || []).forEach((answer) => {
      const card = document.createElement("article");
      card.className = "answer-card";
      const heading = document.createElement("h3");
      heading.textContent = answer.name || answer.model || "AI modeli";
      const body = document.createElement("p");
      body.textContent = answer.answer || "Javob qaytmadi.";
      card.append(heading, body);
      $("answerGrid").append(card);
    });
    if (result.conclusion) {
      $("conclusion").textContent = result.conclusion;
      $("blackResult").hidden = false;
    }
  } catch (error) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = error.message || "So‘rov bajarilmadi.";
    $("answerGrid").append(empty);
  } finally {
    state.loading = false;
    $("runBtn").textContent = "AI jamoasini ishga tushirish ↗";
    updateControls();
  }
}
$("question").addEventListener("input", updateControls);
$("runBtn").addEventListener("click", startGroup);
renderModels();
updateControls();
loadModels();