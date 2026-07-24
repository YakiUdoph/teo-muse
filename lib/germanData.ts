export interface GermanWord {
  id: string;
  word: string;
  typeAndGender: string; // e.g. "Substantiv (das)" or "Verb" or "Adjektiv"
  pluralForm: string; // e.g. "die Entscheidungen" or "-"
  level: 'B1' | 'B2';
  englishMeaning: string;
  conversationalNote: string;
  examples: {
    casualSpoken: string;
    formalWritten: string;
  };
}

export interface GrammarBite {
  title: string;
  level: 'B1' | 'B2';
  ruleExplanation: string;
  exampleSentence: string;
  proTip: string;
}

export interface FillInBlankQuestion {
  id: number;
  sentenceWithBlank: string;
  correctWord: string;
  options: string[];
  translation: string;
}

export interface DailyGermanPlacard {
  dayNumber: number;
  words: GermanWord[];
  grammarBite: GrammarBite;
  fillInTheBlank: FillInBlankQuestion[];
}

export const DAILY_GERMAN_DATA: DailyGermanPlacard[] = [
  {
    dayNumber: 1,
    words: [
      {
        id: 'gw-1',
        word: 'die Entscheidung',
        typeAndGender: 'Nomen (die)',
        pluralForm: 'die Entscheidungen',
        level: 'B1',
        englishMeaning: 'decision',
        conversationalNote: 'Often paired with the verb "treffen" (eine Entscheidung treffen = to make a decision).',
        examples: {
          casualSpoken: 'Ich muss heute noch eine Entscheidung treffen.',
          formalWritten: 'Die finale Entscheidung der Geschäftsführung steht noch aus.'
        }
      },
      {
        id: 'gw-2',
        word: 'vereinbaren',
        typeAndGender: 'Verb (schwach)',
        pluralForm: 'vereinbart / vereinbarte',
        level: 'B1',
        englishMeaning: 'to agree upon / to schedule (an appointment)',
        conversationalNote: 'Extremely common when setting up meetings: "einen Termin vereinbaren".',
        examples: {
          casualSpoken: 'Wollen wir direkt einen Termin für nächste Woche vereinbaren?',
          formalWritten: 'Die Vertragspartner vereinbaren Stillschweigen über die Konditionen.'
        }
      },
      {
        id: 'gw-3',
        word: 'herausfordernd',
        typeAndGender: 'Adjektiv',
        pluralForm: '-',
        level: 'B2',
        englishMeaning: 'challenging / demanding',
        conversationalNote: 'More professional sounding than just saying "schwierig" (difficult).',
        examples: {
          casualSpoken: 'Das neue Python-Projekt ist echt herausfordernd, macht aber Spaß!',
          formalWritten: 'Die aktuellen Marktbedingungen gestalten sich als äußerst herausfordernd.'
        }
      },
      {
        id: 'gw-4',
        word: 'das Verständnis',
        typeAndGender: 'Nomen (das)',
        pluralForm: 'ohne Plural',
        level: 'B1',
        englishMeaning: 'understanding / comprehension / empathy',
        conversationalNote: 'Used in politeness phrases: "Vielen Dank für Ihr Verständnis!"',
        examples: {
          casualSpoken: 'Danke für dein Verständnis, dass ich heute etwas später komme.',
          formalWritten: 'Wir bitten um Verständnis für die betriebsbedingte Verzögerung.'
        }
      },
      {
        id: 'gw-5',
        word: 'der Zusamenhang',
        typeAndGender: 'Nomen (der)',
        pluralForm: 'die Zusammenhänge',
        level: 'B2',
        englishMeaning: 'context / connection / correlation',
        conversationalNote: 'Used when linking two concepts or explaining background context ("in diesem Zusammenhang").',
        examples: {
          casualSpoken: 'Ich verstehe den Zusammenhang zwischen den beiden Aufgaben noch nicht ganz.',
          formalWritten: 'In diesem Zusammenhang verweisen wir auf die Richtlinien des Unternehmens.'
        }
      }
    ],
    grammarBite: {
      title: 'B1 Grammar Bite: Subordinating Conjunctions (weil, dass, obwohl)',
      level: 'B1',
      ruleExplanation:
        'In German subordinate clauses introduced by conjunctions like "weil" (because), "dass" (that), or "obwohl" (although), the CONJUGATED VERB gets kicked to the VERY END of the clause!',
      exampleSentence: 'Ich lerne Deutsch, weil ich in Berlin arbeiten MÖCHTE.',
      proTip: 'Remember: "Konnektor -> Subjekt -> ... -> VERB AM ENDE!"'
    },
    fillInTheBlank: [
      {
        id: 1,
        sentenceWithBlank: 'Wir müssen morgen einen neuen Termin ______.',
        correctWord: 'vereinbaren',
        options: ['vereinbaren', 'Entscheidung', 'Zusammenhang', 'herausfordernd'],
        translation: 'We have to schedule a new appointment tomorrow.'
      },
      {
        id: 2,
        sentenceWithBlank: 'Vielen Dank für Ihr ______, dass der Zug Verspätung hat.',
        correctWord: 'Verständnis',
        options: ['Verständnis', 'Zusammenhang', 'vereinbaren', 'Entscheidungen'],
        translation: 'Thank you for your understanding that the train is delayed.'
      },
      {
        id: 3,
        sentenceWithBlank: 'Die neue Python-Aufgabe ist ziemlich ______.',
        correctWord: 'herausfordernd',
        options: ['herausfordernd', 'Zusammenhang', 'Termin', 'Entscheidung'],
        translation: 'The new Python assignment is quite challenging.'
      }
    ]
  }
];
