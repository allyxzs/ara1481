[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

# ARA 1481 — Cosmic Rays Lab

![demo](assets/demo.gif)

![logo](assets/logo.svg)

> Siga um raio cósmico do topo da atmosfera até o seu telhado.

**laboratório de raios cósmicos, chuveiros e blindagem** · TypeScript · local-first · `127.0.0.1:14810` · EN/PT/ES

## O que faz

- Fluxo em lei de potência com o joelho em 10^15,5 eV (índice −2,7 → −3,1)
- Máximo do chuveiro Xmax e estimativa de escala de múons
- Atenuação por blindagem exp(−x/λ) para telhados, solo e concreto
- Cone do chuveiro de partículas desenhado ao vivo em canvas

## Demo (saída real)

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

![Print da interface escura premium](assets/print.png)

## Gráfico gerado pelo agente

![grafico](assets/grafico.svg)

## Como rodar

```bash
./bin/ara1481 serve          # http://127.0.0.1:14810
./bin/ara1481 demo
./bin/ara1481 analyze exemplo/events.json
./bin/ara1481 grafico assets/grafico.svg
./bin/ara1481 --version
make check
```

Comando principal no exemplo incluído: `./bin/ara1481 analyze exemplo/events.json`.

## API local

- `GET /api/health` → `{"ok":true,"agente":"ara1481","porta":14810}`
- `GET /api/demo` — deterministic offline demo
- `POST /api/analyze` — JSON body with the panel fields; returns the computed results

The web UI is complete in English, Portuguese and Spanish (selector + saved
preference, English by default).

## Testes

```bash
make check
```

Tests cover the core math, the HTTP API and the three languages (same i18n
keys in EN/PT/ES, linked READMEs), plus a byte-for-byte `grafico.svg` diff.

## Privacidade

Local and private: the server binds only to `127.0.0.1:14810`, standard
library only, zero dependencies, no CDN, no telemetry, nothing leaves your
machine.

## Limites honestos

Modelos educativos de brinquedo, com fórmulas de livro-texto e dados fictícios fixos na demo. Não substitui instrumentos profissionais, dados oficiais (COBE/WMAP/Planck, LIGO/Virgo/KAGRA, IceCube, Pierre Auger) nem aconselhamento de especialistas.

## Licença

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
