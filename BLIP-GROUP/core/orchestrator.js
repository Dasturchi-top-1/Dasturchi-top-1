// Browser orchestrator: requests go to our backend, never directly to OpenRouter.
// The server owns the OpenRouter key, model validation, rate limits and Black AI synthesis.
export async function runGroup({ apiBase, question, modelIds }) {
  if (!apiBase) throw new Error("Server manzili sozlanmagan.");
  if (!Array.isArray(modelIds) || modelIds.length < 2) throw new Error("Kamida 2 ta AI model tanlang.");
  const response = await fetch(apiBase.replace(/\/$/, "") + "/api/blip-group/run", {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ question, model_ids: modelIds })
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || "Server so‘rovni bajara olmadi (" + response.status + ").");
  if (!Array.isArray(data.answers)) throw new Error("Server javob formati noto‘g‘ri.");
  return data;
}