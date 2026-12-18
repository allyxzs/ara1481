import { readFileSync, writeFileSync } from "node:fs";
import { analyze, demo, type RayInput } from "./core.ts";
import { graficoSvg } from "./grafico.ts";
import { serve } from "./servidor.ts";

const args = process.argv.slice(2).filter((x) => !x.startsWith("--lang"));
const cmd = args[0] ?? "demo";

if (cmd === "--version") {
  console.log("ara1481 1.0.0");
} else if (cmd === "demo") {
  console.log(JSON.stringify(demo(), null, 2));
} else if (cmd === "analyze") {
  const parsed = JSON.parse(readFileSync(args[1], "utf-8"));
  const events: RayInput[] = parsed.events ?? [parsed];
  console.log(JSON.stringify({ events: events.map((e) => analyze(e)) }, null, 2));
} else if (cmd === "grafico") {
  const path = args[1] ?? "assets/grafico.svg";
  writeFileSync(path, graficoSvg());
  console.log(path);
} else if (cmd === "serve") {
  serve();
} else {
  console.error("usage: demo | analyze <file.json> | grafico [path] | serve | --version");
  process.exit(2);
}
