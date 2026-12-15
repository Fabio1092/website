export interface Faq {
  question: string;
  /** Paragraphs of the answer. */
  answer: string[];
}

export const faqs: Faq[] = [
  {
    question: "Ist das Erstgespräch wirklich kostenlos?",
    answer: [
      "Ja. Das erste Gespräch dauert etwa 15 Minuten und ist kostenlos.",
      "Wir klären deine grundsätzliche Situation, deine ersten Fragen und ob ich dich sinnvoll unterstützen kann.",
    ],
  },
  {
    question: "Warum startest du mit einer Risikovoranfrage?",
    answer: [
      "Weil bei der PKV nicht nur der Tarif zählt, sondern auch die Frage, zu welchen Bedingungen du überhaupt angenommen wirst.",
      "Die Risikovoranfrage schafft Klarheit, bevor du eine Entscheidung triffst.",
    ],
  },
  {
    question: "Was muss ich bei der Gesundheitsprüfung angeben?",
    answer: [
      "Du erhältst von mir einen digitalen Link und eine umfangreiche Ausfüllhilfe mit Beispielen. So kannst du deine Angaben strukturiert erfassen.",
      "Wenn du unsicher bist, kannst du dich bei mir melden.",
    ],
  },
  {
    question: "Wird direkt ein Antrag bei einer Versicherung gestellt?",
    answer: [
      "Nein. Zuerst geht es um eine anonyme Risikovoranfrage.",
      "Damit hole ich vorab Einschätzungen der Gesellschaften ein, ohne direkt einen verbindlichen Antrag zu stellen.",
    ],
  },
  {
    question: "Was kann bei der Risikovoranfrage herauskommen?",
    answer: [
      "Grundsätzlich sind mehrere Rückmeldungen möglich: Annahme zu Normalbedingungen, Annahme mit Risikozuschlag, Annahme mit Leistungsausschluss oder Ablehnung.",
      "Ich bespreche mit dir, was die Rückmeldungen bedeuten und welche Option für dich sinnvoll ist.",
    ],
  },
  {
    question: "Was ist ein Risikozuschlag?",
    answer: [
      "Ein Risikozuschlag bedeutet, dass eine Gesellschaft dich grundsätzlich versichern würde, aber wegen bestimmter gesundheitlicher Angaben einen zusätzlichen Beitrag verlangt.",
      "Ob das sinnvoll ist, prüfe ich mit dir im Vergleich mit den anderen Rückmeldungen.",
    ],
  },
  {
    question: "Was bedeutet Leistungsausschluss?",
    answer: [
      "Ein Leistungsausschluss bedeutet, dass bestimmte gesundheitliche Themen vom Versicherungsschutz ausgeschlossen werden können.",
      "Auch hier kommt es stark auf den Einzelfall an. Deshalb ordne ich diese Rückmeldung gemeinsam mit dir ein.",
    ],
  },
  {
    question: "Was passiert, wenn eine Gesellschaft ablehnt?",
    answer: [
      "Eine Ablehnung bedeutet nicht automatisch, dass keine Lösung möglich ist.",
      "Entscheidend ist, welche Gesellschaft ablehnt, warum sie ablehnt und welche Alternativen es gibt. Genau deshalb frage ich nicht nur eine Gesellschaft an.",
    ],
  },
  {
    question: "Muss ich nach dem Erstgespräch etwas abschließen?",
    answer: [
      "Nein. Das Erstgespräch dient dazu, deine Situation zu verstehen und den nächsten sinnvollen Schritt zu klären.",
      "Eine Entscheidung triffst du erst, wenn alle relevanten Informationen und Rückmeldungen vorliegen.",
    ],
  },
  {
    question: "Für wen ist die Beratung geeignet?",
    answer: [
      "Die Beratung eignet sich für Lehrer, die ihre PKV, Beihilfe oder Berufsunfähigkeit sauber klären möchten — besonders dann, wenn Gesundheitsfragen, Vorerkrankungen oder Unsicherheit bei der Tarifwahl eine Rolle spielen.",
    ],
  },
  {
    question: "Muss ich schon ein PKV-Angebot haben?",
    answer: [
      "Nein.",
      "Du kannst auch ganz am Anfang stehen. Wenn du bereits ein oder mehrere Angebote hast, ordne ich sie gemeinsam mit dir ein.",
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
      "Im Erstgespräch schauen wir, worauf du in dieser Übergangsphase achten solltest.",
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
      "Gerade für Lehrer ist die Absicherung der eigenen Arbeitskraft ein wichtiges Thema. Im Gespräch ordne ich mit dir ein, ob und wann eine Dienst­unfähigkeits­absicherung für dich relevant ist.",
    ],
  },
  {
    question: "Was ist eine Amtshaftpflicht?",
    answer: [
      "Eine Amtshaftpflicht kann für Lehrer wichtig sein, wenn im beruflichen Alltag ein Schaden entsteht und du dafür haftbar gemacht wirst.",
      "Ob und in welchem Umfang du sie brauchst, hängt von deiner Situation ab. Auch dieses Thema bespreche ich gern mit dir im Rahmen deiner Lehrerabsicherung.",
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
      "Das Erstgespräch und die Beratung finden online oder telefonisch statt. Du brauchst dafür nur einen ruhigen Moment und deine wichtigsten Fragen.",
    ],
  },
];
