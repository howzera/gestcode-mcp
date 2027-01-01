// GestCode MCP key check: hello, tool list and the latest headlines. Never spends the weekly report.
// Usage: GESTCODE_KEY=rl_... node check.mjs   (Node 18+, no dependencies)
const url = process.env.GESTCODE_URL || "https://gestcode.com/mcp";
const key = process.env.GESTCODE_KEY;
if (!key || !key.startsWith("rl_")) {
  console.error("Set GESTCODE_KEY=rl_... (free key at https://gestcode.com/login, My account).");
  process.exit(1);
}

let id = 0;
async function rpc(method, params = {}) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${key}` },
    body: JSON.stringify({ jsonrpc: "2.0", id: ++id, method, params }),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`${res.status} ${body.detail || res.statusText}`);
  if (body.error) throw new Error(body.error.message);
  return body.result;
}

try {
  const hello = await rpc("initialize", { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "gestcode-check", version: "1.0.0" } });
  console.log(`✅ Connected to ${hello.serverInfo.name} ${hello.serverInfo.version}`);
  const { tools } = await rpc("tools/list");
  console.log(`🧰 Tools for this key: ${tools.map(t => t.name).join(", ")}`);
  const news = await rpc("tools/call", { name: "whats_new", arguments: { language: "en" } });
  const data = JSON.parse(news.content[0].text);
  console.log("\n" + (data.report || data.items.map(i => `- ${i.date} ${i.title}`).join("\n")));
} catch (err) {
  console.error(`❌ ${err.message}`);
  process.exit(1);
}
