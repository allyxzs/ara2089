// demo.ts — deterministic offline demo (fictional scenarios, fixed date).
import { analisar, type Analysis, type ScenarioInput } from "./cenarios.ts";

export const DEMO_DATE = "2026-12-18";

export const DEMO_SCENARIOS: ScenarioInput[] = [
  { id: "A1", name: "Morning Corner Chair", setting: "home", hoursPerDay: 2, benefit: 8,
    attachment: 4, humanContactHours: 5, consentClarity: 9, dataSharing: 1,
    vulnerability: 3, claimsFeelings: false, offSwitch: true, exitPlan: true },
  { id: "A2", name: "Care-Home Greeter", setting: "care", hoursPerDay: 4, benefit: 7,
    attachment: 5, humanContactHours: 6, consentClarity: 7, dataSharing: 3,
    vulnerability: 8, claimsFeelings: false, offSwitch: true, exitPlan: true },
  { id: "B1", name: "Always-On Confidant", setting: "home", hoursPerDay: 11, benefit: 9,
    attachment: 9, humanContactHours: 0.5, consentClarity: 4, dataSharing: 8,
    vulnerability: 7, claimsFeelings: true, offSwitch: false, exitPlan: false },
  { id: "B2", name: "Classroom Reading Buddy", setting: "school", hoursPerDay: 1.5, benefit: 6,
    attachment: 3, humanContactHours: 7, consentClarity: 8, dataSharing: 2,
    vulnerability: 6, claimsFeelings: false, offSwitch: true, exitPlan: true },
  { id: "C1", name: "Grief Companion Trial", setting: "home", hoursPerDay: 5, benefit: 8,
    attachment: 8, humanContactHours: 1.5, consentClarity: 6, dataSharing: 5,
    vulnerability: 9, claimsFeelings: true, offSwitch: true, exitPlan: false },
  { id: "C2", name: "Office Break Host", setting: "work", hoursPerDay: 1, benefit: 5,
    attachment: 2, humanContactHours: 8, consentClarity: 9, dataSharing: 2,
    vulnerability: 2, claimsFeelings: false, offSwitch: true, exitPlan: true },
];

export function executarDemo(): Analysis {
  return analisar(DEMO_SCENARIOS);
}

export function relatorioDemo(a: Analysis, titulo = `demo ${DEMO_DATE}`): string {
  const lines = [`ARA 2089 · Personal Robot Companion Scenarios — ${titulo}`];
  for (const s of a.scenarios) {
    lines.push(
      `- ${s.id} ${s.name.padEnd(26)} overall ${s.overall.toFixed(1).padStart(5)} ${s.verdict.padEnd(11)}` +
      ` benefit ${s.benefitScore.toFixed(1)} attachment-risk ${s.attachmentRisk.toFixed(1)}` +
      ` boundary-risk ${s.boundaryRisk.toFixed(1)}`);
    if (s.flags.length) lines.push(`    flags: ${s.flags.join(", ")}`);
    lines.push(`    safeguards: ${s.safeguards.join(", ")}`);
  }
  lines.push(
    `${a.count} scenarios · mean overall ${a.meanOverall} · ready ${a.ready} · ` +
    `safeguards ${a.safeguardsNeeded} · redesign ${a.redesign} · highest risk: ${a.highestRisk}`);
  return lines.join("\n") + "\n";
}
