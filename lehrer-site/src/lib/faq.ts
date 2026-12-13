export interface Faq {
  question: string;
  /** Paragraphs of the answer. */
  answer: string[];
}

export const faqs: Faq[] = [
  {
    question: "Ist die PKV-Erstanalyse wirklich kostenlos?",
    answer: [
      "Ja. Die PKV-Erstanalyse ist für dich kostenlos und unverbindlich.",
      "Im ersten Schritt geht es darum, deine Situation zu verstehen und deine wichtigsten Fragen einzuordnen.",
      "Du musst im Gespräch keine Entscheidung treffen.",
    ],
  },
  {
    question: "Für wen ist die PKV-Erstanalyse geeignet?",
    answer: [
      "Die PKV-Erstanalyse ist geeignet für Lehramtsstudenten, Referendare, Lehramtsanwärter, angestellte Lehrer, angehende Beamte und bereits verbeamtete Lehrer.",
      "Besonders sinnvoll ist sie, wenn du vor dem Referendariat, vor der Verbeamtung oder vor einer PKV-Entscheidung stehst.",
    ],
  },
  {
    question: "Muss ich schon ein PKV-Angebot haben?",
    answer: [
      "Nein.",
      "Du kannst die PKV-Erstanalyse nutzen, wenn du ganz am Anfang stehst und erst einmal verstehen möchtest, worauf es ankommt.",
      "Wenn du bereits ein oder mehrere Angebote hast, können wir diese gemeinsam einordnen.",
    ],
  },
  {
    question: "Geht es im Gespräch nur um den günstigsten Tarif?",
    answer: [
      "Nein.",
      "Der Beitrag ist wichtig, aber nicht der einzige entscheidende Punkt.",
      "Wir schauen auch auf Leistungen, Gesundheitsfragen, Beihilfe, Bedingungen, langfristige Entwicklung und deine persönliche Situation.",
      "Nicht der billigste Tarif zählt, sondern eine passende Lösung.",
    ],
  },
  {
    question: "Was passiert, wenn ich gesundheitliche Themen habe?",
    answer: [
      "Dann ist es besonders wichtig, sauber vorzugehen.",
      "Je nach Situation kann eine anonyme Risikovoranfrage sinnvoll sein, bevor du einen offiziellen Antrag stellst.",
      "In der PKV-Erstanalyse besprechen wir, worauf du achten solltest und welcher nächste Schritt sinnvoll sein kann.",
    ],
  },
  {
    question: "Was ist eine anonyme Risikovoranfrage?",
    answer: [
      "Bei einer anonymen Risikovoranfrage wird vorab geprüft, wie Versicherer bestimmte gesundheitliche Angaben einschätzen könnten — ohne direkt einen verbindlichen Antrag zu stellen.",
      "Das kann helfen, Risiken besser einzuschätzen und unnötige Fehler zu vermeiden.",
      "Ob das in deinem Fall sinnvoll ist, hängt von deiner persönlichen Situation ab.",
    ],
  },
  {
    question: "Was ist Beihilfe?",
    answer: [
      "Beihilfe ist die finanzielle Unterstützung deines Dienstherrn zu bestimmten Krankheitskosten.",
      "Als Beamter oder Beamtenanwärter versicherst du in der privaten Krankenversicherung meist nur den Teil, der nicht über die Beihilfe abgedeckt ist.",
      "Wie hoch dein Beihilfeanspruch ist und worauf du achten solltest, hängt unter anderem von deinem Bundesland und deinem Status ab.",
    ],
  },
  {
    question: "Muss ich mich in der PKV-Erstanalyse entscheiden?",
    answer: ["Nein.", "Die PKV-Erstanalyse soll dir eine fachliche Orientierung geben.", "Du entscheidest danach in Ruhe, ob und wie du weitermachen möchtest."],
  },
  {
    question: "Brauche ich als Referendar eine private Krankenversicherung?",
    answer: [
      "Das hängt von deiner persönlichen Situation ab.",
      "Wenn du verbeamtet bist oder verbeamtet wirst, kann eine private Krankenversicherung in Kombination mit Beihilfe sinnvoll sein. Ob sie für dich passt, sollte aber individuell geprüft werden.",
    ],
  },
  {
    question: "Was ist, wenn ich erst angestellt bin und später verbeamtet werde?",
    answer: [
      "Dann ist eine saubere Planung besonders wichtig. Denn dein Versicherungsstatus kann sich verändern, wenn du später verbeamtet wirst.",
      "In der PKV-Erstanalyse schauen wir, worauf du in dieser Übergangsphase achten solltest.",
    ],
  },
  {
    question: "Kann ich auch meine bestehende PKV prüfen lassen?",
    answer: [
      "Ja.",
      "Wenn du bereits privat versichert bist, können wir gemeinsam prüfen, ob deine aktuelle Lösung noch zu deiner Situation passt. Dabei geht es nicht automatisch um einen Wechsel, sondern zuerst um eine verständliche Einordnung.",
    ],
  },
  {
    question: "Berätst du auch zu Dienstunfähigkeit?",
    answer: [
      "Ja.",
      "Gerade für Lehrer ist die Absicherung der eigenen Arbeitskraft ein wichtiges Thema. In der PKV-Erstanalyse können wir einordnen, ob und wann eine Dienst­unfähigkeits­absicherung für dich relevant ist.",
    ],
  },
  {
    question: "Was ist eine Amtshaftpflicht?",
    answer: [
      "Eine Amtshaftpflicht kann für Lehrer wichtig sein, wenn im beruflichen Alltag ein Schaden entsteht und du dafür haftbar gemacht wirst.",
      "Ob und in welchem Umfang du sie brauchst, hängt von deiner Situation ab. Auch dieses Thema können wir im Rahmen deiner Lehrerabsicherung besprechen.",
    ],
  },
  {
    question: "Kann ich auch langfristige Planung bis zur Pension besprechen?",
    answer: [
      "Ja.",
      "Neben PKV, Dienstunfähigkeit und Amtshaftpflicht kann auch die langfristige finanzielle Planung wichtig sein. Wenn du möchtest, schauen wir nicht nur auf die aktuelle Absicherung, sondern auch auf deine Planung bis zur Pension.",
    ],
  },
  {
    question: "Findet die Beratung online statt?",
    answer: [
      "Ja.",
      "Die PKV-Erstanalyse kann online oder telefonisch stattfinden. Du brauchst dafür nur einen ruhigen Moment und deine wichtigsten Fragen.",
    ],
  },
];
