import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { analyze, demo } from "./core.ts";
import { PAGE } from "./pagina.ts";

export const PORT = 14810;

function send(res: ServerResponse, code: number, body: string, ctype = "application/json"): void {
  res.writeHead(code, { "Content-Type": ctype, "Content-Length": Buffer.byteLength(body) });
  res.end(body);
}

export function handler(req: IncomingMessage, res: ServerResponse): void {
  const url = req.url ?? "/";
  if (req.method === "GET" && url === "/") return send(res, 200, PAGE, "text/html; charset=utf-8");
  if (req.method === "GET" && url === "/api/health")
    return send(res, 200, JSON.stringify({ ok: true, agente: "ara1481", porta: PORT }));
  if (req.method === "GET" && url === "/api/demo")
    return send(res, 200, JSON.stringify(demo()));
  if (req.method === "POST" && url === "/api/analyze") {
    let data = "";
    req.on("data", (c) => (data += c));
    req.on("end", () => {
      try {
        const input = JSON.parse(data || "{}");
        send(res, 200, JSON.stringify(analyze({
          log10_energy_ev: Number(input.log10_energy_ev ?? 15),
          zenith_deg: Number(input.zenith_deg ?? 30),
          shielding_gcm2: Number(input.shielding_gcm2 ?? 100),
        })));
      } catch (err) {
        send(res, 400, JSON.stringify({ error: String(err) }));
      }
    });
    return;
  }
  send(res, 404, JSON.stringify({ error: "not found" }));
}

export function serve(port: number = PORT): void {
  createServer(handler).listen(port, "127.0.0.1", () =>
    console.log(`ARA 1481 at http://127.0.0.1:${port}`));
}
