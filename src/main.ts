// main.ts — CLI of ARA 2089 Personal Robot Companion Scenarios.
//
//   bin/ara2089 demo [--json]
//   bin/ara2089 evaluate exemplo/cenarios.json [--json]
//   bin/ara2089 grafico [file.svg]
//   bin/ara2089 serve [--porta 20890]
//   bin/ara2089 --version

import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { analisar, ErroCenario } from "./cenarios.ts";
import { executarDemo, relatorioDemo } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

export { VERSAO };

const AJUDA = `ARA 2089 · Personal Robot Companion Scenarios ${VERSAO}
A warm corner chair for companion robots — local and private.

Scores companion-robot scenarios you describe: companionship benefit,
attachment/dependency risk and boundary risk (simulated feelings, data
sharing, unclear consent, no off switch, no exit plan, vulnerable users),
with flags and concrete safeguards per scenario. It observes nothing by
itself and is not a clinical or ethical certification.

Usage:
  ./bin/ara2089 demo                            offline demo (fictional scenarios)
  ./bin/ara2089 demo --json                     the same demo as JSON
  ./bin/ara2089 evaluate exemplo/cenarios.json  evaluate scenarios from a JSON file
  ./bin/ara2089 evaluate file.json --json       full analysis as JSON
  ./bin/ara2089 grafico                         print assets/grafico.svg
  ./bin/ara2089 grafico out.svg                 write the chart to out.svg
  ./bin/ara2089 serve                           corner chair at http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara2089 --version                       version
  ./bin/ara2089 help                            this help

Input JSON: an array of scenarios, or {"scenarios":[...]}. Each scenario:
  id, name, setting (home|care|school|work), hoursPerDay (0-24),
  benefit (0-10), attachment (0-10), humanContactHours (0-24),
  consentClarity (0-10), dataSharing (0-10), vulnerability (0-10),
  claimsFeelings, offSwitch, exitPlan (booleans).
`;

function opcao(args: string[], nome: string): string | undefined {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
}

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  try {
    if (cmd === "--version" || cmd === "-v" || cmd === "version") {
      console.log(`ara2089 ${VERSAO}`);
    } else if (cmd === undefined || cmd === "help" || cmd === "--help" || cmd === "-h") {
      console.log(AJUDA);
    } else if (cmd === "demo") {
      const demo = executarDemo();
      console.log(rest.includes("--json") ? JSON.stringify(demo, null, 2) : relatorioDemo(demo).trimEnd());
    } else if (cmd === "evaluate" || cmd === "avaliar") {
      const file = rest.find((a) => !a.startsWith("--"));
      if (!file) throw new ErroCenario("usage: ara2089 evaluate <scenarios.json> [--json]");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new ErroCenario(`could not read JSON from ${file}: ${(e as Error).message}`); }
      const analise = analisar(parsed);
      console.log(rest.includes("--json") ? JSON.stringify(analise, null, 2) : relatorioDemo(analise, `evaluation of ${file}`).trimEnd());
    } else if (cmd === "grafico") {
      const svg = gerarGrafico();
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, svg); console.log(`wrote ${file}`); }
      else process.stdout.write(svg);
    } else if (cmd === "serve") {
      const porta = Number(opcao(rest, "--porta") ?? opcao(rest, "--port") ?? PORTA_PADRAO);
      if (!Number.isInteger(porta) || porta < 1 || porta > 65535)
        throw new ErroCenario("--porta must be an integer 1..65535");
      servir(porta);
    } else {
      console.error(`unknown command: ${cmd}\n\n${AJUDA}`);
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
