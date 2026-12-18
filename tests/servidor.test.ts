import { test } from "node:test";
import assert from "node:assert/strict";
import { criarServidor, PORTA_PADRAO } from "../src/servidor.ts";
import { DEMO_SCENARIOS } from "../src/demo.ts";

async function withServer(fn: (base: string) => Promise<void>) {
  const server = criarServidor();
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
  const addr = server.address() as { port: number };
  try { await fn(`http://127.0.0.1:${addr.port}`); }
  finally { server.close(); }
}

test("health, demo, evaluate and page endpoints", async () => {
  assert.equal(PORTA_PADRAO, 20890);
  await withServer(async (base) => {
    const health = await (await fetch(`${base}/api/health`)).json();
    assert.deepEqual(health, { ok: true, agente: "ara2089", porta: 20890 });
    const demo = await (await fetch(`${base}/api/demo`)).json();
    assert.equal(demo.count, 6);
    const res = await fetch(`${base}/api/evaluate`, { method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ scenarios: DEMO_SCENARIOS.slice(0, 2) }) });
    assert.equal(res.status, 200);
    assert.equal((await res.json()).count, 2);
    const bad = await fetch(`${base}/api/evaluate`, { method: "POST", body: "{nope" });
    assert.equal(bad.status, 400);
    const page = await (await fetch(`${base}/`)).text();
    assert.ok(page.includes("ARA 2089"));
    assert.equal((await fetch(`${base}/nope`)).status, 404);
  });
});
