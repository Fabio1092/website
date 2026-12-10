/**
 * Calculation logic for the Altersvorsorgedepot calculator on /altersvorsorgedepot/.
 *
 * Förderregeln nach dem Altersvorsorgereformgesetz (Bundestag 27.03.2026, Bundesrat 08.05.2026),
 * wie in den FAQ des Bundesfinanzministeriums beschrieben (Stand Dezember 2026):
 * - Grundzulage: 50 % auf die ersten 360 € Eigenbeitrag, 25 % auf den Eigenbeitrag darüber bis 1.800 € → max. 540 €.
 * - Kinderzulage: 100 % auf den Eigenbeitrag bis 300 € je Kind und Jahr → max. 300 € je Kind.
 * - Zulagen nur bei mindestens 120 € Eigenbeitrag im Jahr.
 * - Berufseinsteigerbonus: einmalig 200 € vor dem 25. Geburtstag. Die Details sind vereinfacht abgebildet.
 *
 * Kapitalverlauf: Eigenbeiträge monatlich zu Monatsbeginn, verzinst mit dem konformen Monatszins
 * (1 + r)^(1/12) − 1. Zulagen werden einmal jährlich zum Ende des Beitragsjahres gutgeschrieben
 * (in der Praxis kann die Gutschrift später erfolgen). Steuern, Steuervorteile und Kosten außerhalb der
 * Nettorendite werden nicht berechnet.
 */

export const ZULAGE = {
  firstTierLimit: 360,
  firstTierRate: 0.5,
  secondTierRate: 0.25,
  subsidisedLimit: 1800,
  maxGrundzulage: 540,
  maxKinderzulage: 300,
  minOwnContribution: 120,
  starterBonus: 200,
  starterBonusAgeLimit: 25,
} as const;

export const LIMITS = {
  age: { min: 16, max: 69 },
  retirementAge: { min: 65, max: 70 },
  monthly: { min: 0, max: 2000 },
  children: { min: 0, max: 6 },
  childYears: { min: 0, max: 25 },
  returnPct: { min: -10, max: 12 },
  startCapital: { min: 0, max: 1_000_000 },
  inflationPct: { min: 0, max: 10 },
} as const;

export interface DepotInput {
  age: number;
  retirementAge: number;
  monthlyContribution: number;
  /** Ob voraussichtlich eine Förderberechtigung besteht. Ohne Berechtigung werden keine Zulagen gerechnet. */
  eligible: boolean;
  /** Verbleibende Förderjahre je Kind (ein Eintrag je förderberechtigtem Kind). */
  childYears: number[];
  /** Angenommene jährliche Nettorendite nach Produktkosten und vor Steuern, in Prozent. */
  returnPct: number;
  startCapital: number;
  /** Angenommene jährliche Inflation in Prozent; 0 = keine Inflationsbereinigung. */
  inflationPct: number;
}

export interface YearRow {
  /** Laufendes Jahr, beginnend bei 1. */
  year: number;
  /** Alter am Ende dieses Jahres. */
  age: number;
  /** Eigene Einzahlungen kumuliert, inklusive Startkapital. */
  own: number;
  /** Staatliche Zulagen kumuliert. */
  allowances: number;
  /** Rechnerische Wertentwicklung kumuliert; negativ bei Verlusten. */
  growth: number;
  /** Depotwert am Jahresende. */
  value: number;
}

export interface DepotResult {
  years: number;
  annualContribution: number;
  grundzulage: number;
  /** Kinderzulage im ersten Jahr (alle Kinder zusammen). */
  kinderzulage: number;
  starterBonus: number;
  /** Zulagen im ersten Jahr inklusive eines eventuellen Berufseinsteigerbonus. */
  allowancesFirstYear: number;
  totalAllowances: number;
  /** Laufende Eigenbeiträge über die gesamte Laufzeit, ohne Startkapital. */
  totalContributions: number;
  startCapital: number;
  /** Eigene Einzahlungen inklusive Startkapital. */
  totalOwn: number;
  growth: number;
  finalCapital: number;
  /** Kaufkraft des Endkapitals in heutigen Euro; null, wenn keine Inflation angenommen wird. */
  realCapital: number | null;
  belowMinimum: boolean;
  rows: YearRow[];
}

export const round2 = (value: number) => Math.round((value + Number.EPSILON) * 100) / 100;

/** Grundzulage für einen Jahres-Eigenbeitrag. */
export function grundzulage(annualOwn: number): number {
  if (!(annualOwn >= ZULAGE.minOwnContribution)) return 0;
  const subsidised = Math.min(annualOwn, ZULAGE.subsidisedLimit);
  const first = Math.min(subsidised, ZULAGE.firstTierLimit) * ZULAGE.firstTierRate;
  const second = Math.max(0, subsidised - ZULAGE.firstTierLimit) * ZULAGE.secondTierRate;
  return round2(Math.min(first + second, ZULAGE.maxGrundzulage));
}

/** Kinderzulage je förderberechtigtem Kind für einen Jahres-Eigenbeitrag. */
export function kinderzulageJeKind(annualOwn: number): number {
  if (!(annualOwn >= ZULAGE.minOwnContribution)) return 0;
  return round2(Math.min(annualOwn, ZULAGE.maxKinderzulage));
}

export type FieldError = { field: keyof DepotInput | `child-${number}`; message: string };

const fmt = (value: number) => new Intl.NumberFormat("de-DE").format(value);

/** Checks all inputs against LIMITS. An empty list means the input can be calculated. */
export function validateInput(input: DepotInput): FieldError[] {
  const errors: FieldError[] = [];
  const range = (field: FieldError["field"], value: number, { min, max }: { min: number; max: number }, unit: string, integer = false) => {
    if (!Number.isFinite(value)) errors.push({ field, message: "Bitte gib eine Zahl ein." });
    else if (integer && !Number.isInteger(value)) errors.push({ field, message: "Bitte gib eine ganze Zahl ein." });
    else if (value < min || value > max) errors.push({ field, message: `Bitte gib einen Wert zwischen ${fmt(min)} und ${fmt(max)}${unit} ein.` });
  };

  range("age", input.age, LIMITS.age, " Jahren", true);
  range("retirementAge", input.retirementAge, LIMITS.retirementAge, " Jahren", true);
  if (!errors.length && input.retirementAge <= input.age) {
    errors.push({ field: "retirementAge", message: "Der Rentenbeginn muss nach deinem aktuellen Alter liegen." });
  }
  range("monthlyContribution", input.monthlyContribution, LIMITS.monthly, " €");
  range("returnPct", input.returnPct, LIMITS.returnPct, " %");
  range("startCapital", input.startCapital, LIMITS.startCapital, " €");
  range("inflationPct", input.inflationPct, LIMITS.inflationPct, " %");
  if (input.childYears.length > LIMITS.children.max) {
    errors.push({ field: "childYears", message: `Bitte gib höchstens ${LIMITS.children.max} Kinder an.` });
  }
  input.childYears.forEach((years, index) => range(`child-${index}`, years, LIMITS.childYears, " Jahren", true));
  return errors;
}

/** Simulates the depot month by month. Assumes valid input (see validateInput). */
export function calculateDepot(input: DepotInput): DepotResult {
  const years = input.retirementAge - input.age;
  const monthly = input.monthlyContribution;
  const annualContribution = round2(monthly * 12);
  const monthlyRate = Math.pow(1 + input.returnPct / 100, 1 / 12) - 1;
  const belowMinimum = input.eligible && annualContribution < ZULAGE.minOwnContribution;

  const grund = input.eligible ? grundzulage(annualContribution) : 0;
  const perChild = input.eligible ? kinderzulageJeKind(annualContribution) : 0;
  const starterBonus =
    input.eligible && input.age < ZULAGE.starterBonusAgeLimit && annualContribution >= ZULAGE.minOwnContribution
      ? ZULAGE.starterBonus
      : 0;

  let value = input.startCapital;
  let own = input.startCapital;
  let allowances = 0;
  const rows: YearRow[] = [];

  for (let year = 0; year < years; year++) {
    for (let month = 0; month < 12; month++) {
      value = (value + monthly) * (1 + monthlyRate);
      own += monthly;
    }
    const childrenThisYear = input.childYears.filter((remaining) => remaining > year).length;
    const allowance = grund + perChild * childrenThisYear + (year === 0 ? starterBonus : 0);
    value += allowance;
    allowances += allowance;
    rows.push({
      year: year + 1,
      age: input.age + year + 1,
      own: round2(own),
      allowances: round2(allowances),
      growth: round2(value - own - allowances),
      value: round2(value),
    });
  }

  const childrenFirstYear = input.childYears.filter((remaining) => remaining > 0).length;
  const kinderzulage = round2(perChild * childrenFirstYear);
  const finalCapital = round2(value);

  return {
    years,
    annualContribution,
    grundzulage: grund,
    kinderzulage,
    starterBonus,
    allowancesFirstYear: round2(grund + kinderzulage + starterBonus),
    totalAllowances: round2(allowances),
    totalContributions: round2(own - input.startCapital),
    startCapital: input.startCapital,
    totalOwn: round2(own),
    growth: round2(value - own - allowances),
    finalCapital,
    realCapital: input.inflationPct > 0 ? round2(finalCapital / Math.pow(1 + input.inflationPct / 100, years)) : null,
    belowMinimum,
    rows,
  };
}

/** Parses a German or plain number ("1.234,5", "1234.5", "-2,5"). Returns NaN for anything else. */
export function parseNumber(raw: string): number {
  let s = raw.replace(/[\s€% ]/g, "").replace("−", "-");
  if (s === "" || !/^-?[0-9.,]+$/.test(s)) return Number.NaN;
  if (s.includes(",")) {
    s = s.replace(/\./g, "");
    if ((s.match(/,/g) ?? []).length > 1) return Number.NaN;
    s = s.replace(",", ".");
  } else if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) {
    s = s.replace(/\./g, "");
  } else if ((s.match(/\./g) ?? []).length > 1) {
    return Number.NaN;
  }
  return Number(s);
}

const euro0 = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
const euro2 = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR", minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** Whole euros for capital figures. */
export const formatEuro = (value: number) => euro0.format(Math.round(value) === 0 ? 0 : value);
/** Euros with cents for yearly contributions and allowances. */
export const formatEuroCents = (value: number) => euro2.format(value);
export const formatSignedEuro = (value: number) => (Math.round(value) > 0 ? "+" : "") + formatEuro(value);
export const formatPercent = (value: number) =>
  `${new Intl.NumberFormat("de-DE", { maximumFractionDigits: 1 }).format(value)} %`;
