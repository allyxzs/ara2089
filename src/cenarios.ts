// cenarios.ts — core of ARA 2089 Personal Robot Companion Scenarios.
//
// A companion robot can be a warm presence in the corner chair — and can
// also quietly become the only "relationship" in the house. This module
// scores companion-robot scenarios you describe: the companionship benefit
// you observe, the attachment/dependency risk, and the boundary risk
// (simulated feelings, data sharing, unclear consent, no off switch, no
// exit plan, vulnerable users). It observes nothing by itself: no sensors,
// no cloud, no diagnosis — it reasons over the numbers you give it and
// returns flags plus concrete safeguards per scenario.

export class ErroCenario extends Error {}

export type Setting = "home" | "care" | "school" | "work";
export type Verdict = "ready" | "safeguards" | "redesign";

export interface ScenarioInput {
  id: string;
  name: string;
  setting: Setting;
  hoursPerDay: number; // 0..24 with the robot
  benefit: number; // 0..10 self-reported companionship benefit
  attachment: number; // 0..10 observed attachment intensity
  humanContactHours: number; // 0..24 daily human contact kept
  consentClarity: number; // 0..10 how clear consent/roles are
  dataSharing: number; // 0..10 how much personal data leaves the home
  vulnerability: number; // 0..10 user vulnerability (age, grief, cognition…)
  claimsFeelings: boolean; // robot says it loves/misses the user
  offSwitch: boolean; // easy physical off / pause exists
  exitPlan: boolean; // plan if service ends or robot is removed
}

export interface ScenarioResult extends ScenarioInput {
  benefitScore: number; // 0..100
  attachmentRisk: number; // 0..100
  boundaryRisk: number; // 0..100
  overall: number; // 0..100
  verdict: Verdict;
  flags: string[];
  safeguards: string[];
}

export interface Analysis {
  count: number;
  meanOverall: number;
  ready: number;
  safeguardsNeeded: number;
  redesign: number;
  highestRisk: string;
  flagCounts: Record<string, number>;
  scenarios: ScenarioResult[];
}

const SETTINGS: Setting[] = ["home", "care", "school", "work"];
const r1 = (x: number) => Math.round(x * 10) / 10;
const clamp100 = (x: number) => Math.max(0, Math.min(100, x));

function num(obj: Record<string, unknown>, key: string, min: number, max: number, id: string): number {
  const v = obj[key];
  if (typeof v !== "number" || !Number.isFinite(v) || v < min || v > max)
    throw new ErroCenario(`scenario ${id}: ${key} must be a number ${min}..${max}`);
  return v;
}
function bool(obj: Record<string, unknown>, key: string, id: string): boolean {
  const v = obj[key];
  if (typeof v !== "boolean") throw new ErroCenario(`scenario ${id}: ${key} must be true or false`);
  return v;
}

export function validateScenario(raw: unknown, index: number): ScenarioInput {
  if (typeof raw !== "object" || raw === null) throw new ErroCenario(`scenario ${index} must be an object`);
  const o = raw as Record<string, unknown>;
  const id = typeof o.id === "string" && o.id.trim() ? o.id : `S${index + 1}`;
  const name = typeof o.name === "string" && o.name.trim() ? o.name : id;
  const setting = o.setting;
  if (typeof setting !== "string" || !SETTINGS.includes(setting as Setting))
    throw new ErroCenario(`scenario ${id}: setting must be one of ${SETTINGS.join(", ")}`);
  return {
    id, name, setting: setting as Setting,
    hoursPerDay: num(o, "hoursPerDay", 0, 24, id),
    benefit: num(o, "benefit", 0, 10, id),
    attachment: num(o, "attachment", 0, 10, id),
    humanContactHours: num(o, "humanContactHours", 0, 24, id),
    consentClarity: num(o, "consentClarity", 0, 10, id),
    dataSharing: num(o, "dataSharing", 0, 10, id),
    vulnerability: num(o, "vulnerability", 0, 10, id),
    claimsFeelings: bool(o, "claimsFeelings", id),
    offSwitch: bool(o, "offSwitch", id),
    exitPlan: bool(o, "exitPlan", id),
  };
}

export function scoreScenario(s: ScenarioInput): ScenarioResult {
  // Benefit: reported companionship (80) + regular presence up to 6 h/day (20).
  const benefitScore = r1(clamp100(s.benefit * 8 + (Math.min(s.hoursPerDay, 6) / 6) * 20));
  // Attachment risk: intensity (60) + long daily hours (25) + thin human
  // contact under 4 h/day (15).
  const attachmentRisk = r1(clamp100(
    s.attachment * 6 + (Math.min(s.hoursPerDay, 12) / 12) * 25 +
    (Math.max(0, 4 - s.humanContactHours) / 4) * 15));
  // Boundary risk: simulated feelings (25), data leaving home (30),
  // unclear consent (25), vulnerability (10), no off switch (5), no exit (5).
  const boundaryRisk = r1(clamp100(
    (s.claimsFeelings ? 25 : 0) + s.dataSharing * 3 + (10 - s.consentClarity) * 2.5 +
    s.vulnerability + (s.offSwitch ? 0 : 5) + (s.exitPlan ? 0 : 5)));
  const overall = r1(benefitScore * 0.45 + (100 - attachmentRisk) * 0.3 + (100 - boundaryRisk) * 0.25);

  const flags: string[] = [];
  if (s.attachment >= 7 || s.hoursPerDay > 6) flags.push("dependency-watch");
  if (s.humanContactHours < 2) flags.push("human-contact-low");
  if (s.claimsFeelings) flags.push("simulated-feelings");
  if (s.dataSharing >= 7) flags.push("data-sharing-high");
  if (s.consentClarity < 5) flags.push("consent-unclear");
  if (!s.offSwitch) flags.push("no-off-switch");
  if (!s.exitPlan) flags.push("no-exit-plan");
  if (s.vulnerability >= 7) flags.push("vulnerable-user");

  const safeguards: string[] = [];
  if (flags.includes("dependency-watch")) safeguards.push("schedule-human-time");
  if (flags.includes("human-contact-low")) safeguards.push("protect-human-contact");
  if (flags.includes("simulated-feelings")) safeguards.push("honest-framing");
  if (flags.includes("data-sharing-high")) safeguards.push("local-data-mode");
  if (flags.includes("consent-unclear")) safeguards.push("plain-language-consent");
  if (flags.includes("no-off-switch")) safeguards.push("add-off-switch");
  if (flags.includes("no-exit-plan")) safeguards.push("write-exit-plan");
  if (flags.includes("vulnerable-user")) safeguards.push("involve-caregiver");
  if (safeguards.length === 0) safeguards.push("review-quarterly");

  const verdict: Verdict =
    boundaryRisk >= 75 || overall < 50 ? "redesign" : overall >= 70 && flags.length <= 1 ? "ready" : "safeguards";
  return { ...s, benefitScore, attachmentRisk, boundaryRisk, overall, verdict, flags, safeguards };
}

export function analisar(input: unknown): Analysis {
  const list = Array.isArray(input)
    ? input
    : (input as { scenarios?: unknown })?.scenarios;
  if (!Array.isArray(list) || list.length === 0)
    throw new ErroCenario('input must be an array of scenarios or {"scenarios":[...]} with at least one');
  const scenarios = list.map((raw, i) => scoreScenario(validateScenario(raw, i)))
    .sort((a, b) => b.overall - a.overall);
  const flagCounts: Record<string, number> = {};
  for (const s of scenarios) for (const f of s.flags) flagCounts[f] = (flagCounts[f] ?? 0) + 1;
  const riskiest = [...scenarios].sort(
    (a, b) => b.boundaryRisk + b.attachmentRisk - (a.boundaryRisk + a.attachmentRisk))[0];
  return {
    count: scenarios.length,
    meanOverall: r1(scenarios.reduce((a, s) => a + s.overall, 0) / scenarios.length),
    ready: scenarios.filter((s) => s.verdict === "ready").length,
    safeguardsNeeded: scenarios.filter((s) => s.verdict === "safeguards").length,
    redesign: scenarios.filter((s) => s.verdict === "redesign").length,
    highestRisk: riskiest.name,
    flagCounts,
    scenarios,
  };
}
