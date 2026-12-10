import { test } from "node:test";
import assert from "node:assert/strict";
import {
  calculateDepot,
  grundzulage,
  kinderzulageJeKind,
  parseNumber,
  validateInput,
  type DepotInput,
} from "../src/lib/altersvorsorgedepot.ts";

const base: DepotInput = {
  age: 32,
  retirementAge: 67,
  monthlyContribution: 150,
  eligible: true,
  childYears: [],
  returnPct: 5,
  startCapital: 0,
  inflationPct: 0,
};

const close = (actual: number, expected: number, tolerance = 0.01) =>
  assert.ok(Math.abs(actual - expected) <= tolerance, `${actual} ≠ ${expected}`);

test("Grundzulage: 50 % bis 360 €, 25 % darüber bis 1.800 €, höchstens 540 €", () => {
  assert.equal(grundzulage(0), 0);
  assert.equal(grundzulage(119.99), 0); // unter dem Mindesteigenbeitrag
  assert.equal(grundzulage(120), 60);
  assert.equal(grundzulage(360), 180);
  assert.equal(grundzulage(361), 180.25);
  assert.equal(grundzulage(1200), 390);
  assert.equal(grundzulage(1800), 540);
  assert.equal(grundzulage(6000), 540);
});

test("Kinderzulage: 100 % bis 300 € je Kind, Mindesteigenbeitrag 120 €", () => {
  assert.equal(kinderzulageJeKind(100), 0);
  assert.equal(kinderzulageJeKind(120), 120);
  assert.equal(kinderzulageJeKind(240), 240);
  assert.equal(kinderzulageJeKind(300), 300);
  assert.equal(kinderzulageJeKind(1800), 300);
});

test("Standardszenario: 32 → 67, 150 € monatlich, ohne Kinder", () => {
  const result = calculateDepot(base);
  assert.equal(result.years, 35);
  assert.equal(result.annualContribution, 1800);
  assert.equal(result.grundzulage, 540);
  assert.equal(result.kinderzulage, 0);
  assert.equal(result.totalContributions, 63000);
  assert.equal(result.totalAllowances, 18900);
  assert.equal(result.rows.length, 35);
  assert.ok(result.growth > 0);
  close(result.finalCapital, result.totalOwn + result.totalAllowances + result.growth);
});

test("Ohne Rendite entspricht das Kapital genau Einzahlungen plus Zulagen", () => {
  const result = calculateDepot({ ...base, returnPct: 0, startCapital: 5000 });
  assert.equal(result.growth, 0);
  assert.equal(result.totalOwn, 68000);
  assert.equal(result.finalCapital, 68000 + 18900);
});

test("Zinseszins: Beiträge zu Monatsbeginn mit konformem Monatszins, Zulage zum Jahresende", () => {
  const result = calculateDepot({ ...base, age: 40, retirementAge: 65, returnPct: 12, monthlyContribution: 100 });
  const i = Math.pow(1.12, 1 / 12) - 1;
  const firstYear = (100 * (Math.pow(1 + i, 12) - 1)) / i * (1 + i) + grundzulage(1200);
  close(result.rows[0].value, firstYear);
  // Die Zulage des ersten Jahres wächst im zweiten Jahr mit 12 % weiter.
  const secondYear = firstYear * 1.12 + (100 * (Math.pow(1 + i, 12) - 1)) / i * (1 + i) + grundzulage(1200);
  close(result.rows[1].value, secondYear);
});

test("Negative Rendite: Wertentwicklung negativ, Kapital unter den Einzahlungen", () => {
  const result = calculateDepot({ ...base, returnPct: -2 });
  assert.ok(result.growth < 0);
  assert.ok(result.finalCapital < result.totalOwn + result.totalAllowances);
  assert.ok(result.finalCapital > 0);
  assert.ok(result.rows.every((row) => row.growth <= 0));
});

test("Kinderzulage endet nach den verbleibenden Förderjahren je Kind", () => {
  const result = calculateDepot({ ...base, returnPct: 0, childYears: [5, 20, 0] });
  assert.equal(result.kinderzulage, 600); // zwei Kinder im ersten Jahr, das dritte hat keine Förderjahre mehr
  assert.equal(result.totalAllowances, 35 * 540 + 5 * 300 + 20 * 300);
  assert.equal(result.rows[4].allowances - result.rows[3].allowances, 540 + 600);
  assert.equal(result.rows[5].allowances - result.rows[4].allowances, 540 + 300);
  assert.equal(result.rows[20].allowances - result.rows[19].allowances, 540);
});

test("Kinderzulage bei niedrigem Eigenbeitrag: anteilig bis 300 €", () => {
  const result = calculateDepot({ ...base, monthlyContribution: 20, childYears: [10] });
  assert.equal(result.annualContribution, 240);
  assert.equal(result.grundzulage, 120);
  assert.equal(result.kinderzulage, 240);
});

test("Unter 120 € Jahresbeitrag gibt es keine Zulagen", () => {
  const result = calculateDepot({ ...base, monthlyContribution: 9, childYears: [10] });
  assert.equal(result.belowMinimum, true);
  assert.equal(result.totalAllowances, 0);
});

test("Ohne Förderberechtigung werden keine Zulagen gerechnet", () => {
  const result = calculateDepot({ ...base, eligible: false, childYears: [10], age: 20 });
  assert.equal(result.totalAllowances, 0);
  assert.equal(result.starterBonus, 0);
  assert.equal(result.belowMinimum, false);
});

test("Berufseinsteigerbonus einmalig vor dem 25. Geburtstag", () => {
  const young = calculateDepot({ ...base, age: 24, returnPct: 0 });
  assert.equal(young.starterBonus, 200);
  assert.equal(young.totalAllowances, 43 * 540 + 200);
  assert.equal(calculateDepot({ ...base, age: 25 }).starterBonus, 0);
});

test("Inflationsbereinigung", () => {
  const result = calculateDepot({ ...base, inflationPct: 2 });
  close(result.realCapital!, result.finalCapital / Math.pow(1.02, 35));
  assert.equal(calculateDepot(base).realCapital, null);
});

test("Ein einziges Ansparjahr und Grenzwerte der Laufzeit", () => {
  const result = calculateDepot({ ...base, age: 69, retirementAge: 70, returnPct: 0 });
  assert.equal(result.years, 1);
  assert.equal(result.finalCapital, 1800 + 540);
});

test("Eingabeprüfung", () => {
  assert.deepEqual(validateInput(base), []);
  const fields = (input: Partial<DepotInput>) => validateInput({ ...base, ...input }).map((error) => error.field);
  assert.deepEqual(fields({ age: 15 }), ["age"]);
  assert.deepEqual(fields({ age: 32.5 }), ["age"]);
  assert.deepEqual(fields({ age: Number.NaN }), ["age"]);
  assert.deepEqual(fields({ retirementAge: 64 }), ["retirementAge"]);
  assert.deepEqual(fields({ age: 68, retirementAge: 67 }), ["retirementAge"]);
  assert.deepEqual(fields({ monthlyContribution: -1 }), ["monthlyContribution"]);
  assert.deepEqual(fields({ monthlyContribution: 2000.01 }), ["monthlyContribution"]);
  assert.deepEqual(fields({ returnPct: -10.5 }), ["returnPct"]);
  assert.deepEqual(fields({ returnPct: 12.5 }), ["returnPct"]);
  assert.deepEqual(fields({ childYears: [26] }), ["child-0"]);
  assert.deepEqual(fields({ childYears: [1, 2, 3, 4, 5, 6, 7] }), ["childYears"]);
  assert.deepEqual(fields({ startCapital: -5 }), ["startCapital"]);
});

test("Zahlen in deutscher Schreibweise", () => {
  assert.equal(parseNumber("150"), 150);
  assert.equal(parseNumber("150,50 €"), 150.5);
  assert.equal(parseNumber("1.500"), 1500);
  assert.equal(parseNumber("1.500,25"), 1500.25);
  assert.equal(parseNumber("-2,5 %"), -2.5);
  assert.equal(parseNumber("−3"), -3);
  assert.ok(Number.isNaN(parseNumber("")));
  assert.ok(Number.isNaN(parseNumber("abc")));
  assert.ok(Number.isNaN(parseNumber("1,2,3")));
});
