// src/cli/claude-hook.ts
import { mkdir, readFile, readdir, unlink, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { randomUUID as randomUUID2 } from "node:crypto";

// src/shared/local-client.ts
function collectorUrl(value) {
  const url = new URL(value);
  if (url.protocol !== "http:" || !["127.0.0.1", "localhost"].includes(url.hostname) || url.username || url.password || url.search || url.hash || url.pathname !== "/") {
    throw new Error("Use a local collector URL, such as http://127.0.0.1:47654.");
  }
  return url.origin;
}
var CollectorError = class extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
  status;
};
var LocalClient = class {
  constructor(url, timeoutMs = 3e3) {
    this.timeoutMs = timeoutMs;
    this.baseUrl = collectorUrl(url);
  }
  timeoutMs;
  token = "";
  baseUrl;
  async request(path, body, retry = true) {
    if (!this.token) {
      const response2 = await fetch(this.baseUrl + "/api/session", {
        signal: AbortSignal.timeout(this.timeoutMs)
      });
      if (!response2.ok) throw new Error("The local collector did not accept the connection.");
      this.token = (await response2.json()).token;
    }
    const headers = { Authorization: "Bearer " + this.token };
    if (body !== void 0) headers["Content-Type"] = "application/json";
    const response = await fetch(this.baseUrl + "/api" + path, {
      method: body === void 0 ? "GET" : "POST",
      headers,
      body: body === void 0 ? void 0 : JSON.stringify(body),
      signal: AbortSignal.timeout(this.timeoutMs)
    });
    if (response.status === 401 && retry) {
      this.token = "";
      return this.request(path, body, false);
    }
    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: "Collector request failed." }));
      throw new CollectorError(error.error, response.status);
    }
    return response.json();
  }
};

// src/cli/hook-events.ts
import { randomUUID } from "node:crypto";
function hookEvents(input, projectId, now = /* @__PURE__ */ new Date()) {
  const hook = typeof input.hook_event_name === "string" ? input.hook_event_name : "";
  const sessionId = typeof input.session_id === "string" ? input.session_id.slice(0, 160) : void 0;
  if (!sessionId) return [];
  const metadata = { sessionId, hook };
  if (typeof input.tool_name === "string") metadata.toolName = input.tool_name.slice(0, 160);
  if (typeof input.tool_use_id === "string") metadata.callId = input.tool_use_id.slice(0, 160);
  const make = (kind, actor) => ({
    schemaVersion: 1,
    id: randomUUID(),
    projectId,
    occurredAt: now.toISOString(),
    source: "claude-code",
    kind,
    actor,
    metadata: { ...metadata }
  });
  if (hook === "UserPromptSubmit")
    return [make("user_prompt", "user"), make("agent_started", "agent")];
  if (hook === "PreToolUse") return [make("tool_call", "agent")];
  if (hook === "PostToolUse" || hook === "PostToolUseFailure") {
    metadata.success = hook === "PostToolUse";
    return [make("tool_result", "tool")];
  }
  if (["Stop", "StopFailure", "SessionEnd"].includes(hook)) {
    if (hook === "StopFailure") metadata.success = false;
    return [make("agent_stopped", "agent")];
  }
  return [];
}

// src/cli/claude-hook.ts
var directory = dirname(fileURLToPath(import.meta.url));
async function deliver() {
  const config = JSON.parse(await readFile(join(directory, "connection.json"), "utf8"));
  const chunks = [];
  let length = 0;
  for await (const chunk of process.stdin) {
    const buffer = Buffer.from(chunk);
    length += buffer.length;
    if (length > 16 * 1024 * 1024) return;
    chunks.push(buffer);
  }
  const input = JSON.parse(Buffer.concat(chunks).toString("utf8"));
  const events = hookEvents(input, config.projectId);
  if (!events.length) return;
  const queueDirectory = join(directory, "hook-queue");
  await mkdir(queueDirectory, { recursive: true, mode: 448 });
  const pending = (await readdir(queueDirectory)).filter((name) => name.endsWith(".json")).sort();
  if (pending.length >= 5e3) {
    process.stderr.write(
      "HackTrail queue is full. Start the collector to sync pending activity.\n"
    );
    return;
  }
  const entry = Date.now() + "-" + randomUUID2() + ".json";
  await writeFile(join(queueDirectory, entry), JSON.stringify(events), { mode: 384, flag: "wx" });
  const names = [...pending, entry].slice(0, 100);
  const queued = [];
  for (const name of names) {
    try {
      queued.push({
        name,
        events: JSON.parse(await readFile(join(queueDirectory, name), "utf8"))
      });
    } catch (error) {
      if (!(error && typeof error === "object" && "code" in error && error.code === "ENOENT"))
        throw error;
    }
  }
  if (!queued.length) return;
  await new LocalClient(config.url, 700).request("/events", {
    events: queued.flatMap((item) => item.events)
  });
  for (const item of queued) await unlink(join(queueDirectory, item.name)).catch(() => void 0);
}
await deliver().catch(() => void 0);
