import { test } from "node:test";
import assert from "node:assert/strict";
import { analisar, scoreScenario, ErroCenario, type ScenarioInput } from "../src/cenarios.ts";
import { executarDemo, DEMO_SCENARIOS } from "../src/demo.ts";
import { gerarGrafico } from "../src/grafico.ts";

const base: ScenarioInput = { id: "T1", name: "Test", setting: "home", hoursPerDay: 2,
  benefit: 8, attachment: 4, humanContactHours: 5, consentClarity: 9, dataSharing: 1,
  vulnerability: 3, claimsFeelings: false, offSwitch: true, exitPlan: true };

test("healthy scenario scores high and is ready with no flags", () => {
  const s = scoreScenario(base);
  assert.equal(s.benefitScore, 70.7);
  assert.equal(s.flags.length, 0);
  assert.equal(s.verdict, "ready");
  assert.deepEqual(s.safeguards, ["review-quarterly"]);
});

test("always-on confidant raises dependency, feelings and exit flags", () => {
  const s = scoreScenario({ ...base, hoursPerDay: 11, attachment: 9, humanContactHours: 0.5,
    consentClarity: 4, dataSharing: 8, vulnerability: 7, claimsFeelings: true,
    offSwitch: false, exitPlan: false });
  for (const f of ["dependency-watch", "human-contact-low", "simulated-feelings",
    "data-sharing-high", "consent-unclear", "no-off-switch", "no-exit-plan", "vulnerable-user"])
    assert.ok(s.flags.includes(f), f);
  assert.equal(s.verdict, "redesign");
  assert.ok(s.boundaryRisk >= 75);
});

test("boundary risk formula: feelings 25 + data 30 + consent 25 + vuln 10 + switches 10 = 100", () => {
  const s = scoreScenario({ ...base, claimsFeelings: true, dataSharing: 10,
    consentClarity: 0, vulnerability: 10, offSwitch: false, exitPlan: false });
  assert.equal(s.boundaryRisk, 100);
});

test("more human contact lowers attachment risk", () => {
  const lonely = scoreScenario({ ...base, humanContactHours: 0 });
  const social = scoreScenario({ ...base, humanContactHours: 6 });
  assert.ok(social.attachmentRisk < lonely.attachmentRisk);
});

test("demo is deterministic, sorted, with summary counts adding up", () => {
  const a = executarDemo(), b = analisar(DEMO_SCENARIOS);
  assert.deepEqual(a, b);
  assert.equal(a.count, 6);
  assert.equal(a.ready + a.safeguardsNeeded + a.redesign, 6);
  for (let i = 1; i < a.scenarios.length; i++)
    assert.ok(a.scenarios[i - 1].overall >= a.scenarios[i].overall);
  assert.equal(a.highestRisk, "Always-On Confidant");
});

test("validation rejects bad setting, ranges and missing booleans", () => {
  assert.throws(() => analisar([{ ...base, setting: "moon" }]), ErroCenario);
  assert.throws(() => analisar([{ ...base, benefit: 11 }]), ErroCenario);
  assert.throws(() => analisar([{ ...base, hoursPerDay: 25 }]), ErroCenario);
  const { offSwitch, ...missing } = base;
  assert.throws(() => analisar([missing]), ErroCenario);
  assert.throws(() => analisar({ scenarios: [] }), ErroCenario);
  assert.throws(() => analisar(42), ErroCenario);
});

test("grafico is deterministic SVG with amber bars and scenario names", () => {
  const g = gerarGrafico();
  assert.equal(g, gerarGrafico());
  assert.ok(g.startsWith("<svg"));
  assert.ok(g.includes("#f59e0b"));
  assert.ok(g.includes("Morning Corner Chair"));
});
