[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

# ARA 1481 — Cosmic Rays Lab

![demo](assets/demo.gif)

![logo](assets/logo.svg)

> Sigue un rayo cósmico desde lo alto de la atmósfera hasta tu techo.

**laboratorio de rayos cósmicos, lluvias y blindaje** · TypeScript · local-first · `127.0.0.1:14810` · EN/PT/ES

## Qué hace

- Flujo en ley de potencia con la rodilla en 10^15,5 eV (índice −2,7 → −3,1)
- Máximo de la lluvia Xmax y estimación de escala de muones
- Atenuación por blindaje exp(−x/λ) para techos, suelo y concreto
- Cono de la lluvia de partículas dibujado en vivo en canvas

## Demo (salida real)

```bash
./bin/ara1481 demo
```

```json
{
  "headline": {
    "log10_energy_ev": 15.5,
    "relative_flux": 3.5481e-10,
    "region": "above-knee",
    "note": "full output: ./bin/ara1481 demo"
  }
}
```

![Captura de la interfaz oscura premium](assets/print.png)

## Gráfico generado por el agente

![grafico](assets/grafico.svg)

## Cómo ejecutarlo

```bash
./bin/ara1481 serve          # http://127.0.0.1:14810
./bin/ara1481 demo
./bin/ara1481 analyze exemplo/events.json
./bin/ara1481 grafico assets/grafico.svg
./bin/ara1481 --version
make check
```

Comando principal con el ejemplo incluido: `./bin/ara1481 analyze exemplo/events.json`.

## API local

- `GET /api/health` → `{"ok":true,"agente":"ara1481","porta":14810}`
- `GET /api/demo` — deterministic offline demo
- `POST /api/analyze` — JSON body with the panel fields; returns the computed results

The web UI is complete in English, Portuguese and Spanish (selector + saved
preference, English by default).

## Pruebas

```bash
make check
```

Tests cover the core math, the HTTP API and the three languages (same i18n
keys in EN/PT/ES, linked READMEs), plus a byte-for-byte `grafico.svg` diff.

## Privacidad

Local and private: the server binds only to `127.0.0.1:14810`, standard
library only, zero dependencies, no CDN, no telemetry, nothing leaves your
machine.

## Límites honestos

Modelos educativos de juguete, con fórmulas de libro de texto y datos ficticios fijos en la demo. No sustituye instrumentos profesionales, datos oficiales (COBE/WMAP/Planck, LIGO/Virgo/KAGRA, IceCube, Pierre Auger) ni asesoramiento experto.

## Licencia

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
