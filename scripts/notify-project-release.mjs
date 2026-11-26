import { setTimeout as delay } from "node:timers/promises";

const projects = Object.freeze({
  jkrd7: "appgprj_6b082b84d9308191951f2ec4d02a68b0",
  ov9281: "appgprj_6b06ac5a9a288191a414eac10e73ce6a",
  fabric: "appgprj_6b02e42baf5c8191a2ee3947e92ea354",
  modelshow: "appgprj_6aa4b35657ec8191a145fee54061840b",
});

async function main() {
  const project = process.argv[2];
  const projectId = Object.hasOwn(projects, project) ? projects[project] : null;
  if (!projectId) throw new Error("Use jkrd7, ov9281, fabric, or modelshow.");
  const secret = process.env["PORTAL_NOTIFY_" + project.toUpperCase()];
  if (!secret) throw new Error("The project notification secret is unavailable.");

  let input = "";
  for await (const chunk of process.stdin) {
    input += chunk;
    if (input.length > 25_000) throw new Error("The deployment receipt is too large.");
  }

  const result = JSON.parse(input);
  if (result.project_id !== projectId || result.type !== "publish" || result.status !== "succeeded" ||
      typeof result.id !== "string" || !Number.isFinite(Date.parse(result.updated_at))) {
    throw new Error("Expected the corresponding Sites production deployment's success receipt.");
  }

  const origin = process.env.PORTAL_RELEASE_ORIGIN || "https://portal-0-0-cc.cczzrsl.chatgpt.site";
  const url = new URL("/api/releases/" + project, origin);
  if (url.protocol !== "https:" && url.hostname !== "127.0.0.1") throw new Error("Use a secure portal URL.");

  const payload = JSON.stringify({
    deploymentId: result.id,
    releasedAt: result.updated_at,
    type: "publish",
    status: "succeeded",
  });

  for (let attempt = 0; attempt < 5; attempt += 1) {
    let response;
    try {
      response = await fetch(url, {
        method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + secret },
        body: payload, redirect: "error", signal: AbortSignal.timeout(10_000),
      });
    } catch {
      // Retry transient transport failures while preserving the deployment ID.
    }
    if (response?.ok) {
      const receipt = await response.json();
      process.stdout.write(JSON.stringify({ project, notified: true, recorded: receipt.recorded }) + "\n");
      return;
    }
    if (response && response.status < 500 && response.status !== 429) {
      throw new Error("Portal refused the release update (HTTP " + response.status + ").");
    }
    if (attempt < 4) await delay(2500 * 2 ** attempt);
  }
  throw new Error("Portal notification failed after five attempts.");
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
