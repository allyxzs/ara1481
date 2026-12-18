import { relativeFlux, KNEE_LOG10 } from "./core.ts";

// log10 flux vs log10 energy, knee marked. Deterministic.
export function graficoSvg(): string {
  const pts: string[] = [];
  for (let i = 0; i <= 110; i++) {
    const e = 10 + i * 0.1; // 10..21
    const logFlux = Math.log10(relativeFlux(e));
    pts.push(`${(60 + i * 6.1).toFixed(1)},${(80 - logFlux * 11).toFixed(1)}`);
  }
  const kneeX = (60 + (KNEE_LOG10 - 10) * 61).toFixed(1);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="760" height="400" viewBox="0 0 760 400">` +
    `<rect width="760" height="400" fill="#0b1322"/>` +
    `<text x="60" y="42" fill="#f472b6" font-family="sans-serif" font-size="22">ARA 1481 — cosmic-ray flux vs energy (the knee)</text>` +
    `<line x1="${kneeX}" y1="60" x2="${kneeX}" y2="340" stroke="#67e8f9" stroke-dasharray="5 5"/>` +
    `<text x="${Number(kneeX) + 8}" y="82" fill="#67e8f9" font-family="sans-serif" font-size="15">knee 10^15.5 eV</text>` +
    `<polyline points="${pts.join(" ")}" fill="none" stroke="#f472b6" stroke-width="3"/>` +
    `<text x="60" y="372" fill="#9db4cf" font-family="sans-serif" font-size="14">log10 energy (eV) 10 → 21 · index -2.7 → -3.1 (toy model)</text></svg>\n`;
}
