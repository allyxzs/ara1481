import { test } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { handler } from "../src/servidor.ts";

test("health, demo, analyze, page", async () => {
  const srv = createServer(handler);
  await new Promise<void>((r) => srv.listen(0, "127.0.0.1", r));
  const port = (srv.address() as { port: number }).port;
  try {
    const health = await (await fetch(`http://127.0.0.1:${port}/api/health`)).json();
    assert.deepEqual(health, { ok: true, agente: "ara1481", porta: 14810 });
    const demo = await (await fetch(`http://127.0.0.1:${port}/api/demo`)).json();
    assert.ok(demo.headline);
    const out = await (await fetch(`http://127.0.0.1:${port}/api/analyze`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ log10_energy_ev: 18, zenith_deg: 0, shielding_gcm2: 0 }),
    })).json();
    assert.equal(out.xmax_gcm2, 700);
    const html = await (await fetch(`http://127.0.0.1:${port}/`)).text();
    assert.ok(html.includes("Cosmic Rays Lab"));
  } finally {
    srv.close();
  }
});
