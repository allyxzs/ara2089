# ARA 2089 · Personal Robot Companion Scenarios

**English** · [Português](README.pt-BR.md) · [Español](README.es.md)

![ARA 2089 companion corner demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 2089 logo" width="96" align="left">

**A warm corner chair for companion robots — weigh the companionship
benefit against attachment and boundary risks before the robot moves in.**

ARA 2089 scores companion-robot scenarios you describe (home, care
setting, school, work): hours per day with the robot, observed benefit and
attachment, human contact kept, consent clarity, data sharing,
vulnerability, whether the robot claims to have feelings, and whether an
off switch and an exit plan exist. It returns a benefit score, an
attachment-risk score, a boundary-risk score, an overall score, a verdict
(ready / proceed with safeguards / redesign first), flags and concrete
safeguards per scenario. Everything runs on your machine: no account, no
telemetry, no external network, zero dependencies (Node 22+ standard
library only).

<br clear="left">

![Companion corner page with scenario cards](assets/print.png)

## What it does

- **Benefit score (0–100)** — self-reported companionship benefit (80 pts)
  plus regular presence up to 6 h/day (20 pts).
- **Attachment risk (0–100)** — attachment intensity (60), long daily
  hours (25) and thin human contact under 4 h/day (15).
- **Boundary risk (0–100)** — simulated feelings (25), data leaving the
  home (30), unclear consent (25), vulnerability (10), no easy off switch
  (5) and no exit plan (5).
- **Flags & safeguards** — dependency watch, thin human contact, robot
  claims feelings, high data sharing, unclear consent, no off switch, no
  exit plan, vulnerable user — each mapped to a concrete safeguard such as
  scheduling human time first, honest framing ("it does not feel"), local
  data mode, or involving a caregiver.
- **Trilingual corner-chair page** — complete interface in English
  (default), Portuguese and Spanish, with a visible EN/PT/ES selector and
  the preference saved in `localStorage`. Amber armchair, floor lamp and
  rug; click a scenario card to inspect its bars, flags and safeguards.

## Demo (fictional data, 2026-12-18)

```text
$ ./bin/ara2089 demo
ARA 2089 · Personal Robot Companion Scenarios — demo 2026-12-18
- A1 Morning Corner Chair       overall  76.2 ready       benefit 70.7 attachment-risk 28.2 boundary-risk 8.5
- A2 Care-Home Greeter          overall  68.6 safeguards  benefit 69.3 attachment-risk 38.3 boundary-risk 24.5
- B1 Always-On Confidant        overall  49.2 redesign    benefit 92.0 attachment-risk 90.0 boundary-risk 81.0
6 scenarios · mean overall 64.2 · ready 1 · safeguards 4 · redesign 1 · highest risk: Always-On Confidant
```

![Overall vs boundary risk chart](assets/grafico.svg)

## How to run

Requires Node 22+ (native TypeScript type stripping). No install step.

```sh
./bin/ara2089 demo                             # offline demo
./bin/ara2089 demo --json                      # demo as JSON
./bin/ara2089 evaluate exemplo/cenarios.json   # your scenarios
./bin/ara2089 grafico assets/grafico.svg       # regenerate the chart
./bin/ara2089 serve                            # http://127.0.0.1:20890/
./bin/ara2089 --version
make check                                     # tests + chart diff + demo + example
```

Input JSON is an array of scenarios or `{"scenarios":[...]}`; see
`exemplo/cenarios.json` for the exact fields and ranges.

## API (local only, 127.0.0.1:20890)

- `GET /api/health` → `{"ok":true,"agente":"ara2089","porta":20890}`
- `GET /api/demo` → the demo analysis as JSON
- `POST /api/evaluate` with `{"scenarios":[...]}` → full analysis as JSON

## Tests

```sh
node --test tests/*.test.ts   # scoring, flags, validation, server, i18n
```

The i18n tests verify that the EN/PT/ES dictionaries share the exact same
key set, that the served HTML embeds all three with the selector, English
default and `localStorage` preference, and that the three READMEs exist
and link to each other.

## Privacy

Local and private by design: the server binds only to `127.0.0.1:20890`,
there is no CDN, no telemetry and no external network call, and your
scenario data never leaves the machine.

## Honest limits

This is a planning aid over numbers you provide. It observes nothing by
itself — no sensors, no robot connection, no diagnosis. It is **not** a
clinical, psychological or ethical certification and does not replace
professional care, a family conversation, or the robot maker's safety
documentation. Attachment and benefit are subjective; treat the scores as
a structured prompt for discussion, not a verdict on a person.

## License

MIT — Copyright (c) 2026 allyxzs. See [LICENSE](LICENSE).
