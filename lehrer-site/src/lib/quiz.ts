/**
 * Lead quiz on the teacher landing page. The same definition feeds the form markup and the
 * server-side whitelist in the generated anfrage.php (src/pages/anfrage.php.ts).
 */
export interface QuizQuestion {
  /** Form field name; checkbox questions are sent as name[]. */
  name: string;
  title: string;
  type: "radio" | "checkbox";
  options: string[];
  /** Layout hint for the option grid. */
  compact?: boolean;
}

export const quizQuestions: QuizQuestion[] = [
  {
    name: "status",
    title: "Wo stehst du aktuell?",
    type: "radio",
    options: [
      "Ich studiere noch Lehramt",
      "Ich starte bald ins Referendariat",
      "Ich bin bereits im Referendariat",
      "Ich bin angestellt als Lehrer",
      "Ich stehe kurz vor der Verbeamtung",
      "Ich bin bereits verbeamtet",
      "Ich bin unsicher",
    ],
  },
  {
    name: "bundesland",
    title: "In welchem Bundesland bist du tätig oder wirst du tätig sein?",
    type: "radio",
    compact: true,
    options: [
      "Baden-Württemberg",
      "Bayern",
      "Berlin",
      "Brandenburg",
      "Bremen",
      "Hamburg",
      "Hessen",
      "Mecklenburg-Vorpommern",
      "Niedersachsen",
      "Nordrhein-Westfalen",
      "Rheinland-Pfalz",
      "Saarland",
      "Sachsen",
      "Sachsen-Anhalt",
      "Schleswig-Holstein",
      "Thüringen",
      "Noch unklar",
    ],
  },
  {
    name: "zeitpunkt",
    title: "Wann wird das Thema PKV für dich konkret?",
    type: "radio",
    options: ["Sofort", "In den nächsten 3 Monaten", "In 3–6 Monaten", "In 6–12 Monaten", "Ich informiere mich erstmal"],
  },
  {
    name: "angebot",
    title: "Hast du bereits ein PKV-Angebot erhalten?",
    type: "radio",
    options: ["Ja, ein Angebot", "Ja, mehrere Angebote", "Nein", "Ich bin unsicher"],
  },
  {
    name: "gesundheit",
    title: "Gibt es gesundheitliche Themen aus den letzten Jahren?",
    type: "radio",
    options: [
      "Nein, soweit ich weiß nicht",
      "Ja, kleinere Themen",
      "Ja, relevante Vorerkrankungen",
      "Ich bin unsicher",
      "Möchte ich persönlich besprechen",
    ],
  },
  {
    name: "themen",
    title: "Welche Themen interessieren dich zusätzlich?",
    type: "checkbox",
    options: [
      "Private Krankenversicherung",
      "Dienstunfähigkeitsabsicherung",
      "Amtshaftpflicht",
      "Beihilfe verstehen",
      "Anonyme Risikovoranfrage",
      "Angebote vergleichen",
      "Langfristige Planung bis zur Pension",
      "Ich weiß noch nicht genau",
    ],
  },
  {
    name: "prioritaet",
    title: "Was ist dir aktuell am wichtigsten?",
    type: "radio",
    options: [
      "Ich möchte erstmal verstehen, wie PKV und Beihilfe funktionieren",
      "Ich möchte Angebote vergleichen lassen",
      "Ich möchte wissen, ob ich trotz Gesundheitsthemen versicherbar bin",
      "Ich möchte eine langfristig passende Lösung finden",
      "Ich möchte Fehler vermeiden",
      "Ich möchte einfach eine ehrliche Einschätzung",
    ],
  },
];

export const contactLimits = {
  name: 80,
  email: 160,
  phone: 40,
  message: 2000,
};
