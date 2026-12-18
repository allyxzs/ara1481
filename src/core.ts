// ARA 1481 Cosmic Rays Lab — core math, zero dependencies.

export interface RayInput {
  log10_energy_ev: number;
  zenith_deg: number;
  shielding_gcm2: number;
}

export const KNEE_LOG10 = 15.5;

// Relative flux, power law with the knee: index -2.7 below, -3.1 above,
// normalised to 1 at 10^12 eV.
export function relativeFlux(log10EnergyEv: number): number {
  const below = Math.min(log10EnergyEv, KNEE_LOG10);
  const above = Math.max(0, log10EnergyEv - KNEE_LOG10);
  return Math.pow(10, -2.7 * (below - 12) - 3.1 * above);
}

// Shower maximum depth (g/cm2): elongation ~55 g/cm2 per decade,
// anchored at 700 g/cm2 for 10^18 eV vertical proton showers.
export function xmax(log10EnergyEv: number, zenithDeg: number): number {
  const vertical = 700 + 55 * (log10EnergyEv - 18);
  return vertical / Math.max(0.2, Math.cos((zenithDeg * Math.PI) / 180));
}

// Muon estimate scaling ~ E^0.9, anchored at 1e6 muons for 10^18 eV.
export function muonEstimate(log10EnergyEv: number): number {
  return Math.pow(10, 6 + 0.9 * (log10EnergyEv - 18));
}

// Shielding attenuation exp(-x/lambda), lambda ~ 90 g/cm2 (hadronic toy).
export function shieldingFactor(shieldingGcm2: number): number {
  return Math.exp(-Math.max(0, shieldingGcm2) / 90);
}

export function analyze(input: RayInput): Record<string, number | string> {
  const { log10_energy_ev: e, zenith_deg: z, shielding_gcm2: s } = input;
  if (!(e >= 9 && e <= 21)) throw new Error("log10_energy_ev must be 9..21");
  const flux = relativeFlux(e);
  return {
    log10_energy_ev: e,
    zenith_deg: z,
    shielding_gcm2: s,
    relative_flux: Number(flux.toExponential(4)),
    xmax_gcm2: Math.round(xmax(e, z) * 10) / 10,
    muon_estimate: Number(muonEstimate(e).toExponential(4)),
    flux_after_shielding: Number((flux * shieldingFactor(s)).toExponential(4)),
    region: e < KNEE_LOG10 ? "below-knee" : "above-knee",
  };
}

export const DEMO_EVENTS: RayInput[] = [
  { log10_energy_ev: 12, zenith_deg: 10, shielding_gcm2: 20 },
  { log10_energy_ev: 15.5, zenith_deg: 30, shielding_gcm2: 100 },
  { log10_energy_ev: 18, zenith_deg: 45, shielding_gcm2: 500 },
  { log10_energy_ev: 20, zenith_deg: 60, shielding_gcm2: 1000 },
];

export function demo(): Record<string, unknown> {
  return {
    agente: "ara1481",
    reference: "fixed fictional demo, 2026-12-18",
    headline: analyze(DEMO_EVENTS[1]),
    events: DEMO_EVENTS.map((e) => analyze(e)),
  };
}
