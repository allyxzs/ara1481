import { test } from "node:test";
import assert from "node:assert/strict";
import { analyze, demo, muonEstimate, relativeFlux, shieldingFactor, xmax } from "../src/core.ts";
import { graficoSvg } from "../src/grafico.ts";

test("flux normalised at 1e12 eV and falls steeply", () => {
  assert.equal(relativeFlux(12), 1);
  assert.ok(relativeFlux(18) < relativeFlux(15));
  assert.ok(relativeFlux(20) < 1e-18);
});
test("knee steepens the spectrum", () => {
  const slopeBelow = Math.log10(relativeFlux(15) / relativeFlux(14));
  const slopeAbove = Math.log10(relativeFlux(17) / relativeFlux(16));
  assert.ok(Math.abs(slopeBelow + 2.7) < 0.01);
  assert.ok(Math.abs(slopeAbove + 3.1) < 0.01);
});
test("xmax grows with energy and zenith", () => {
  assert.ok(xmax(18, 0) === 700);
  assert.ok(xmax(19, 0) > xmax(18, 0));
  assert.ok(xmax(18, 60) > xmax(18, 0));
});
test("muons and shielding scale", () => {
  assert.equal(muonEstimate(18), 1e6);
  assert.ok(Math.abs(shieldingFactor(90) - Math.exp(-1)) < 1e-9);
  assert.equal(shieldingFactor(0), 1);
});
test("analyze and demo shapes", () => {
  const out = analyze({ log10_energy_ev: 15.5, zenith_deg: 30, shielding_gcm2: 100 });
  assert.equal(out.region, "above-knee");
  assert.ok(Number(out.flux_after_shielding) < Number(out.relative_flux));
  assert.throws(() => analyze({ log10_energy_ev: 5, zenith_deg: 0, shielding_gcm2: 0 }));
  const d = demo() as { headline: unknown; events: unknown[] };
  assert.ok(d.headline && d.events.length === 4);
});
test("grafico deterministic with knee", () => {
  assert.equal(graficoSvg(), graficoSvg());
  assert.ok(graficoSvg().includes("knee"));
});
