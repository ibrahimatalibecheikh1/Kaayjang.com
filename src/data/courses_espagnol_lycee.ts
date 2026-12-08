// =========================================================================
// COURS INTÉGRAUX D'ESPAGNOL — LYCÉE (SECONDE, PREMIÈRE & TERMINALE / BAC)
// Programme officiel de la République du Sénégal (Séries L & S)
// Leçons complètes sans résumé, adaptées au niveau exact de chaque classe
// =========================================================================

import { ContentData, LessonContent } from './courses';

// =========================================================================
// PARTIE A : CLASSE DE SECONDE (NIVEAU A2+ / B1 — TRONC COMMUN L & S)
// =========================================================================

const LESSON_1_ESP_2NDE: LessonContent = {
  id: 'esp-2nde-lecon-1',
  number: 'Leçon 1',
  title: 'PROFUNDIZACIÓN DE SER Y ESTAR + POR Y PARA',
  subject: 'Espagnol',
  classLevel: 'Seconde',
  module: 'Chapitre I : Grammaire Approfondie du Second Cycle',
  level: 'Seconde (L & S)',
  readTime: '26 min',
  description:
    'Maîtrise avancée de SER et ESTAR avec les adjectifs qui changent de sens (listo, bueno, malo, rico, verde, vivo), et distinction complète entre les prépositions POR et PARA.',
  introduction:
    'À l’entrée en classe de Seconde, l’élève connaît déjà l’opposition de base entre SER (essence) et ESTAR (localisation/état). Au lycée, il faut franchir un cap qualitatif : comprendre les adjectifs qui changent totalement de signification selon qu’ils accompagnent SER ou ESTAR, et maîtriser avec exactitude le couple incontournable POR / PARA.',
  sections: [
    {
      title: 'I. ADJECTIFS À DOUBLE SENS AVEC SER ET ESTAR',
      subsections: [
        {
          subtitle: 'A. Tableau des nuances sémantiques indispensables au lycée',
          content: [
            'L’emploi de SER ou ESTAR devant un même adjectif modifie radicalement le message transmis :'
          ],
          table: {
            headers: ['Adjectif', 'Avec SER (qualité permanente)', 'Avec ESTAR (état / résultat / circonstance)'],
            rows: [
              ['listo / a', 'ser listo = être intelligent, malin', 'estar listo = être prêt'],
              ['bueno / a', 'ser bueno = être gentil, de bonne qualité morale', 'estar bueno = être bon au goût / guéri'],
              ['malo / a', 'ser malo = être méchant, mauvais', 'estar malo = être malade'],
              ['rico / a', 'ser rico = être riche (fortune)', 'estar rico = être délicieux (plat)'],
              ['aburrido / a', 'ser aburrido = être ennuyeux (caractère)', 'estar aburrido = s’ennuyer'],
              ['despierto / a', 'ser despierto = être vif d’esprit', 'estar despierto = être réveillé']
            ]
          }
        }
      ]
    },
    {
      title: 'II. DISTINGUER POR ET PARA SANS HÉSITATION',
      subsections: [
        {
          subtitle: 'A. POR (la cause, le moyen, le lieu de passage) vs PARA (le but, le destinataire, l’échéance)',
          content: [
            '1. On emploie POR pour : la cause/motif (No salió por la lluvia = à cause de la pluie), le moyen/canal (Hablamos por teléfono), le passage spatial (Paseamos por la playa de Ngor), le prix ou l’échange (Pagué mil francos por el libro), le moment imprécis de la journée (por la mañana / por la tarde).',
            '2. On emploie PARA pour : le but suivi de l’infinitif (Estudiamos para aprobar el examen = pour réussir), le destinataire (Este regalo es para mi madre), la direction géographique (El autobús sale para Kaolack), la date limite (La tarea es para el lunes), et l’opinion personnelle (Para mí, la educación es prioritaria).'
          ]
        }
      ]
    }
  ],
  vocabulary: [
    { word: 'Por supuesto / Por ejemplo / Por fin', definition: 'Bien sûr / Par exemple / Enfin (expressions figées avec POR).' },
    { word: 'Para siempre / Para nada', definition: 'Pour toujours / Pas du tout.' },
    { word: 'Estar de acuerdo / Estar de pie', definition: 'Être d’accord / Être debout (toujours ESTAR).' }
  ],
  exercises: [
    {
      question:
        'Exercice 1 : Complétez avec POR ou PARA : a) Este diccionario es ___ ti. b) Trabajamos mucho ___ tener un buen futuro. c) Muchas gracias ___ tu ayuda. d) El tren va ___ Thiès. e) ___ la noche leemos novelas.',
      correction: 'a) para (destinataire) ; b) para (but) ; c) por (cause/remerciement) ; d) para (direction) ; e) Por (moment de la journée).'
    },
    {
      question:
        'Exercice 2 : Traduisez la nuance : 1) Mi profesor es muy listo, y ya está listo para la clase. 2) El ceebu jën de mi madre está riquísimo.',
      correction:
        '1) Mon professeur est très intelligent (es listo), et il est déjà prêt (está listo) pour le cours.\n2) Le ceebu jën de ma mère est absolument délicieux (está riquísimo).'
    }
  ],
  conclusion:
    'La précision dans l’emploi de SER/ESTAR et de POR/PARA distingue immédiatement un élève de lycée maîtrisant les nuances de la langue espagnole.'
};

const LESSON_2_ESP_2NDE: LessonContent = {
  id: 'esp-2nde-lecon-2',
  number: 'Leçon 2',
  title: 'EL IMPERATIVO AFIRMATIVO Y NEGATIVO Y LA POSICIÓN DE LOS PRONOMBRES',
  subject: 'Espagnol',
  classLevel: 'Seconde',
  module: 'Chapitre I : Grammaire Approfondie du Second Cycle',
  level: 'Seconde (L & S)',
  readTime: '28 min',
  description:
    'Formation complète de l’impératif positif (tú, usted, nosotros, vosotros, ustedes) avec les 8 irréguliers célèbres de tú, formation de l’impératif négatif (avec subjonctif), et enclise vs proclise des pronoms.',
  introduction:
    'Pour donner un conseil, formuler une consigne civique, inviter ou interdire une action, l’impératif espagnol obéit à une double mécanique très logique : la forme affirmative possède ses propres formes (avec enclise des pronoms collés à la fin), tandis que la forme négative (la défense) emprunte intégralement ses formes au subjonctif présent avec pronoms devant le verbe.',
  sections: [
    {
      title: 'I. L’IMPÉRATIF AFFIRMATIF (ORDRE OU CONSEIL POSITIF)',
      subsections: [
        {
          subtitle: 'A. Formation aux 5 personnes et les 8 irréguliers de tú',
          content: [
            '1. Tú : 3e personne du singulier du présent de l’indicatif (habla, come, escribe). EXCEPTIONS (les 8 irréguliers à connaître par cœur) : decir → di, hacer → haz, ir → ve, poner → pon, salir → sal, ser → sé, tener → ten, venir → ven.',
            '2. Vosotros : Remplacer le -r final de l’infinitif par -d (hablad, comed, escribid). Jamais irrégulier ! (Si pronom « os » attaché, le -d tombe : sentaos, levantaos).',
            '3. Usted, Nosotros, Ustedes : Empruntent les formes du subjonctif présent : hable, hablemos, hablen / coma, comamos, coman.'
          ]
        }
      ]
    },
    {
      title: 'II. L’IMPÉRATIF NÉGATIF ET LA PLACE DES PRONOMS',
      subsections: [
        {
          subtitle: 'A. La défense (« Ne fais pas... ») et la règle Enclise vs Proclise',
          content: [
            '• Impératif Négatif : Pour TOUTES les personnes sans exception (y compris tú et vosotros !), on emploie NO + Subjonctif présent : No hables, no comas, no salgas, no tengáis miedo, no digan mentiras.',
            '• Place des pronoms (me, te, lo, la, le, nos, se) :',
            '1. À l’impératif AFFIRMATIF → Enclise (pronoms collés APRÈS le verbe en un seul mot, en ajoutant souvent une tilde pour conserver l’accentuation) : ¡Dime la verdad! ¡Dímelo! ¡Levántate temprano! ¡Escríbelo!',
            '2. À l’impératif NÉGATIF → Proclise (pronoms placés AVANT le verbe, séparés) : ¡No me lo digas! ¡No te levantes tarde! ¡No lo olvides!'
          ]
        }
      ]
    }
  ],
  vocabulary: [
    { word: '¡Ten cuidado! / ¡Haz tus deberes!', definition: 'Fais attention ! / Fais tes devoirs ! (impératifs irréguliers de tener et hacer).' },
    { word: '¡No te preocupes! / ¡No tengas miedo!', definition: 'Ne t’inquiète pas ! / N’aie pas peur !' },
    { word: '¡Escúchame! / ¡No me interrumpas!', definition: 'Écoute-moi ! / Ne m’interromps pas !' }
  ],
  exercises: [
    {
      question:
        'Exercice 1 : Mettez à l’impératif affirmatif (tú) puis à l’impératif négatif (tú) : a) decir la verdad, b) salir ahora, c) hacerlo, d) ponerse el abrigo.',
      correction:
        'a) Di la verdad / No digas la verdad.\nb) Sal ahora / No salgas ahora.\nc) Hazlo / No lo hagas.\nd) Ponte el abrigo / No te pongas el abrigo.'
    }
  ],
  conclusion:
    'Retenez la règle d’or de l’impératif : Affirmatif = Pronoms collés APRÈS (enclise : Dímelo) ; Négatif = NO + Pronoms AVANT + Subjonctif (No me lo digas).'
};

const LESSON_3_ESP_2NDE: LessonContent = {
  id: 'esp-2nde-lecon-3',
  number: 'Leçon 3',
  title: 'EL PRESENTE DE SUBJUNTIVO : FORMACIÓN Y USOS PRINCIPALES',
  subject: 'Espagnol',
  classLevel: 'Seconde',
  module: 'Chapitre II : Le Mode Subjonctif & Les Récits au Passé',
  level: 'Seconde (L & S)',
  readTime: '30 min',
  description:
    'Formation systématique du subjonctif présent (inversion des voyelles -AR → -e / -ER, -IR → -a), irréguliers majeurs (sea, vaya, haya, sepa, dé, esté), et emplois obligatoires (souhait, ordre, doute, futur après cuando).',
  introduction:
    'Le subjonctif présent est l’un des modes les plus utilisés en espagnol. Alors qu’en français il est parfois remplacé par l’infinitif ou le futur, l’espagnol l’exige impérativement après les verbes de souhait ou de volonté avec changement de sujet, après le doute, et même après « cuando » lorsqu’on évoque l’avenir !',
  sections: [
    {
      title: 'I. FORMATION DU SUBJONCTIF PRÉSENT',
      subsections: [
        {
          subtitle: 'A. Le principe de l’échange des voyelles (-AR ↔ -E / -ER, -IR ↔ -A)',
          content: [
            'On part du radical de la 1ère personne du singulier du présent de l’indicatif (yo) et on échange les voyelles :',
            '• Verbes en -AR (hablar) → terminaisons en -E : hable, hables, hable, hablemos, habléis, hablen.',
            '• Verbes en -ER / -IR (comer, vivir) → terminaisons en -A : coma, comas, coma, comamos, comáis, coman / viva, vivas, viva, vivamos, viváis, vivan.',
            '• Astuce géniale pour les verbes à 1ère personne irrégulière (tengo → tenga, hago → haga, digo → diga, salgo → salga, conozco → conozca, vengo → venga) : tout le subjonctif reprend ce radical en -g- ou -zc- !',
            '• Les 6 irréguliers absolus (DISHES) : Dar (dé, des, dé, demos, deis, den), Ir (vaya, vayas...), Ser (sea, seas...), Haber (haya), Estar (esté, estés...), Saber (sepa, sepas...).'
          ]
        }
      ]
    },
    {
      title: 'II. LES EMPLOIS INCONTOURNABLES DU SUBJONCTIF PRÉSENT',
      subsections: [
        {
          subtitle: 'A. Les 4 contextes déclencheurs au lycée',
          content: [
            '1. Volonté, souhait, conseil ou interdiction avec deux sujets différents : Quiero que vengas (Je veux que tu viennes), Espero que tengas éxito, Te aconsejo que estudies. (Si même sujet → infinitif : Quiero venir).',
            '2. Sentiments et jugements impersonnels : Me alegra que estés aquí ; Es importante que protejamos el planeta ; Es una lástima que no pueda venir.',
            '3. Doute et probabilité avec négation : No creo que sea verdad ; Quizás llueva mañana (avec quizás/tal vez).',
            '4. SUBORDONNÉE TEMPORELLE AU FUTUR (Règle d’or !) : En espagnol, après cuando, en cuanto (dès que), mientras (tant que), hasta que (jusqu’à ce que), si la phrase parle du FUTUR, on met OBLIGATOIREMENT le subjonctif présent (jamais le futur !) : Cuando llegues a Dakar, llámame (Quand tu arriveras à Dakar, appelle-moi).'
          ]
        }
      ]
    }
  ],
  vocabulary: [
    { word: 'Ojalá (que) + subjonctif', definition: 'Pourvu que / Espérons que (¡Ojalá apruebes el examen!).' },
    { word: 'Cuando + subjonctif (idée de futur)', definition: 'Quand + futur français → Cuando termine mis estudios, trabajaré.' },
    { word: 'Para que / Sin que + subjonctif', definition: 'Afin que / Sans que.' }
  ],
  exercises: [
    {
      question:
        'Exercice 1 : Conjuguez au subjonctif présent : a) Espero que tú (tener) ___ un buen viaje. b) Cuando nosotros (terminar) ___ el bachillerato, iremos a la universidad. c) Es necesario que todos (ser) ___ solidarios. d) Te pido que (venir) ___ a mi casa.',
      correction: 'a) tengas ; b) terminemos (cuando + idée future) ; c) seamos ; d) vengas.'
    }
  ],
  conclusion:
    'Maîtriser « cuando + subjonctif présent » pour exprimer le futur et l’inversion des voyelles (-AR → -e / -ER,-IR → -a) évite la majorité des erreurs de grammaire au second cycle.'
};

const LESSON_4_ESP_2NDE: LessonContent = {
  id: 'esp-2nde-lecon-4',
  number: 'Leçon 4',
  title: 'LOS TIEMPOS COMPUESTOS DEL PASADO Y LA CONCORDANCIA EN LA NARRACIÓN',
  subject: 'Espagnol',
  classLevel: 'Seconde',
  module: 'Chapitre II : Le Mode Subjonctif & Les Récits au Passé',
  level: 'Seconde (L & S)',
  readTime: '24 min',
  description:
    'Formation et emploi du plus-que-parfait (pretérito pluscuamperfecto : había + participe passé) en combinaison avec le passé simple et l’imparfait dans un récit littéraire ou journalistique.',
  introduction:
    'En Seconde, la lecture de récits littéraires et d’articles de presse exige de savoir articuler trois temps du passé : le passé simple (actions principales), l’imparfait (décor et habitudes) et le plus-que-parfait (actions antérieures à un événement passé).',
  sections: [
    {
      title: 'I. EL PRETÉRITO PLUSCUAMPERFECTO (LE PLUS-QUE-PARFAIT)',
      subsections: [
        {
          subtitle: 'A. Formation : Imparfait de HABER + Participe Passé invariable',
          content: [
            'On conjugue HABER à l’imparfait (había, habías, había, habíamos, habíais, habían) + Participe Passé invariable.',
            '• Emploi : Exprime l’antériorité dans le passé. Exemple : Cuando llegué a la estación, el tren ya había salido (Quand je suis arrivé à la gare, le train était déjà parti).'
          ]
        },
        {
          subtitle: 'B. Articulation complète des 3 temps du récit',
          content: [
            '• Décor / Simultanéité : Hacía buen tiempo y la gente paseaba (Imparfait).',
            '• Action principale ponctuelle : De repente, sonó el teléfono (Passé simple).',
            '• Action antérieure déjà accomplie : Mi hermano me anunció que había aprobado su examen (Plus-que-parfait).'
          ]
        }
      ]
    }
  ],
  vocabulary: [
    { word: 'De repente / En aquel momento', definition: 'Tout à coup / À ce moment-là (introduit souvent le passé simple).' },
    { word: 'Ya / Antes de que', definition: 'Déjà / Avant que (souvent associé au plus-que-parfait).' }
  ],
  exercises: [
    {
      question:
        'Exercice 1 : Mettez le verbe à l’imparfait, au passé simple ou au plus-que-parfait : Ayer cuando Aminata (abrir) ___ su mochila, se dio cuenta de que (olvidar) ___ su cuaderno en casa.',
      correction: 'abrió (action ponctuelle datée « ayer »), había olvidado (antériorité : elle l’avait oublié avant d’ouvrir le sac).'
    }
  ],
  conclusion:
    'L’usage juste du plus-que-parfait permet de structurer des récits chronologiques rigoureux sans jamais perdre le lecteur.'
};

const LESSON_5_ESP_2NDE: LessonContent = {
  id: 'esp-2nde-lecon-5',
  number: 'Leçon 5',
  title: 'SOCIEDAD ACTUAL : JUVENTUD, MEDIO AMBIENTE, EDUCACIÓN Y REDES SOCIALES',
  subject: 'Espagnol',
  classLevel: 'Seconde',
  module: 'Chapitre III : Thèmes Contemporains & Méthodologie Lycée',
  level: 'Seconde (L & S)',
  readTime: '24 min',
  description:
    'Dossier lexical et argumentatif sur les thématiques du tronc commun de Seconde : défis de la jeunesse, usage éthique des technologies, protection écologique (reforestation, plastique) et solidarité.',
  introduction:
    'Les thèmes étudiés en Seconde abordent des enjeux concrets pour la jeunesse sénégalaise et hispanophone : la transition écologique, la place du numérique et des réseaux sociaux dans les études, et l’engagement citoyen à l’école et dans le quartier.',
  sections: [
    {
      title: 'I. VOCABULAIRE THÉMATIQUE ET ARGUMENTS STRUCTURÉS',
      subsections: [
        {
          subtitle: 'A. Environnement et Numérique : Lexique bilingue de Seconde',
          content: [
            'Mémorisez ces expressions clés pour vos synthèses et exposés :'
          ],
          table: {
            headers: ['Thème', 'Termes espagnols clés', 'Traduction française'],
            rows: [
              ['Écologie', 'el calentamiento global, la sequía, reciclar, reforestar, las energías renovables', 'le réchauffement climatique, la sécheresse, recycler, reboiser, énergies renouvelables'],
              ['Numérique', 'las redes sociales, la adicción a las pantallas, los datos personales, buscar información', 'les réseaux sociaux, l’addiction aux écrans, les données personnelles, chercher de l’info'],
              ['Jeunesse', 'el compromiso ciudadano, la solidaridad, la formación profesional, la igualdad', 'l’engagement citoyen, la solidarité, la formation professionnelle, l’égalité']
            ]
          }
        }
      ]
    }
  ],
  vocabulary: [
    { word: 'Cuidar el planeta / Ahorrar agua', definition: 'Prendre soin de la planète / Économiser l’eau.' },
    { word: 'El ciberacoso / Las noticias falsas', definition: 'Le cyberharcèlement / Les fausses informations (fake news).' }
  ],
  exercises: [
    {
      question:
        'Exercice 1 (Expression écrite) : Rédigez un paragraphe de 10 lignes sur les avantages et les risques des téléphones portables pour les lycéens.',
      correction:
        'Modèle : Hoy en día, el teléfono móvil forma parte de la vida cotidiana de los estudiantes. Por un lado, es una herramienta muy útil para buscar información académica, usar diccionarios y comunicarse con los compañeros. Sin embargo, su uso excesivo presenta graves riesgos : puede causar distracción en clase, adicción a las redes sociales y falta de sueño. Por consiguiente, es fundamental utilizar las nuevas tecnologías con responsabilidad y equilibrio.'
    }
  ],
  conclusion:
    'En combinant ce lexique contemporain avec le subjonctif et l’impératif, vous exprimez vos opinions sur le monde actuel avec nuance et rigueur.'
};

const LESSON_6_ESP_2NDE: LessonContent = {
  id: 'esp-2nde-lecon-6',
  number: 'Leçon 6',
  title: 'METODOLOGÍA DEL COMENTARIO DE TEXTO Y DEVOIR COMPLET CORRIGÉ (SECONDE)',
  subject: 'Espagnol',
  classLevel: 'Seconde',
  module: 'Chapitre III : Thèmes Contemporains & Méthodologie Lycée',
  level: 'Seconde (L & S)',
  readTime: '26 min',
  description:
    'Méthodologie des devoirs surveillés de Seconde au Sénégal : analyse de texte argumentatif, exercices de réécriture grammaticale et rédaction structurée avec devoir complet corrigé.',
  introduction:
    'En Seconde, l’évaluation évolue vers l’analyse critique de textes de presse ou littéraires plus longs et la capacité à reformuler les idées d’un auteur sans recopier mot pour mot.',
  sections: [
    {
      title: 'I. MÉTHODOLOGIE DES TROIS EXERCICES DU DEVOIR DE LYCÉE',
      subsections: [
        {
          subtitle: 'A. Compréhension, Reformulation et Expression Personnelle',
          content: [
            '1. Présentation et Compréhension : Identifier le thème central (El texto trata de...), les personnages ou acteurs, et justifier chaque réponse Vrai/Faux par une citation exacte entre guillemets accompagnée du numéro de ligne.',
            '2. Compétence linguistique : Transformer des phrases au subjonctif, à l’impératif négatif, au passé composé/indéfini ou remplacer des mots par des pronoms.',
            '3. Essai structuré (120 à 150 mots en Seconde) : Respecter les 3 paragraphes (Introduction présentant la problématique + Développement en 2 parties pour/contre ou causes/solutions + Conclusion personnelle).'
          ]
        }
      ]
    }
  ],
  vocabulary: [
    { word: 'En cuanto a / Respecto a', definition: 'Quant à / En ce qui concerne.' },
    { word: 'Por un lado ... por otro lado', definition: 'D’une part ... d’autre part.' },
    { word: 'Cabe destacar que', definition: 'Il convient de souligner que.' }
  ],
  exercises: [
    {
      question:
        'Devoir d’entraînement Seconde : Transformez : 1) « Te aconsejo estudiar todos los días » → emplez « aconsejar que » + subjonctif. 2) « Dime la verdad » → mettez à la forme négative (tú). 3) « Compré este libro (para / por) mi hermana y pagué 5000 francos (para / por) él. »',
      correction:
        '1) Te aconsejo que estudies todos los días.\n2) No me digas la verdad.\n3) para mi hermana (destinataire) / por él (prix).'
    }
  ],
  conclusion:
    'Cette méthode rigoureuse prépare directement la transition vers la classe de Première et les épreuves du Baccalauréat.'
};

// =========================================================================
// PARTIE B : CLASSE DE PREMIÈRE (NIVEAU B1 — SÉRIES L1, L2 & S)
// =========================================================================

const LESSON_1_ESP_1ERE: LessonContent = {
  id: 'esp-1ere-lecon-1',
  number: 'Leçon 1',
  title: 'EL CONDICIONAL Y LAS ORACIONES CONDICIONALES (HYPOTHÈSES RÉELLES & IRRÉELLES)',
  subject: 'Espagnol',
  classLevel: 'Première',
  module: 'Chapitre I : Syntaxe Complexe & Concordance des Temps',
  level: 'Première (L & S)',
  readTime: '28 min',
  description:
    'Formation du conditionnel présent et passé (avec les 12 radicaux irréguliers), et les 3 types de phrases conditionnelles avec SI (réalité, potentiel/irréel du présent, irréel du passé).',
  introduction:
    'En classe de Première, savoir formuler des hypothèses, imaginer un monde meilleur ou analyser ce qui aurait pu se produire dans l’Histoire est essentiel. Le conditionnel et les propositions hypothétiques introduites par « si » obéissent à des règles strictes de concordance des temps très différentes du français !',
  sections: [
    {
      title: 'I. LE CONDITIONNEL SIMPLE ET LE CONDITIONNEL COMPOSÉ',
      subsections: [
        {
          subtitle: 'A. Formation régulière et radicaux irréguliers',
          content: [
            '1. Conditionnel simple (Condicional simple) : Infinitif complet + terminaisons identiques aux 3 groupes (-ía, -ías, -ía, -íamos, -íais, -ían). Exemple : hablaría, comería, viviría.',
            '2. Irréguliers : Ce sont EXACTEMENT les 12 mêmes radicaux irréguliers qu’au futur simple (tendría, podría, haría, diría, sabría, vendría, saldría, pondría, querría, habría...).',
            '3. Conditionnel composé (Condicional compuesto) : Conditionnel de HABER (habría, habrías...) + participe passé invariable (habría estudiado = j’aurais étudié).'
          ]
        }
      ]
    },
    {
      title: 'II. LES 3 TYPES DE PHRASES HYPOTHÉTIQUES AVEC « SI »',
      subsections: [
        {
          subtitle: 'A. Règle d’or : JAMAIS de futur ni de conditionnel juste après « SI » !',
          content: [
            'Contrairement à certaines erreurs d’élèves, après le « si » de condition (sin accent), on ne met jamais le futur ni le conditionnel :'
          ],
          table: {
            headers: ['Type d’hypothèse', 'Temps après SI', 'Temps dans la principale', 'Exemple complet'],
            rows: [
              ['1. Réalisable (présent/futur)', 'Présent de l’Indicatif', 'Présent, Futur ou Impératif', 'Si estudias mucho, aprobarás el examen.'],
              ['2. Potentielle ou Irréelle du présent', 'IMPARFAIT DU SUBJONCTIF (-ra / -se)', 'Conditionnel Simple', 'Si tuviera (ou tuviese) tiempo, viajaría por todo Senegal.'],
              ['3. Irréelle du passé (regret)', 'PLUS-QUE-PARFAIT DU SUBJONCTIF (hubiera + p.p.)', 'Conditionnel Composé', 'Si hubieras llegado antes, habrías visto al director.']
            ]
          }
        }
      ]
    }
  ],
  vocabulary: [
    { word: 'Si yo fuera presidente / En tu lugar', definition: 'Si j’étais président / À ta place (emploi fréquent de fuera pour le conseil).' },
    { word: 'A condición de que / Siempre que + subj.', definition: 'À condition que / Pourvu que (toujours suivis du subjonctif).' },
    { word: 'Como si + imparfait du subjonctif', definition: 'Comme si (Habla como si lo supiera todo = Il parle comme s’il savait tout).' }
  ],
  exercises: [
    {
      question:
        'Exercice 1 : Conjuguez correctement les verbes dans ces phrases hypothétiques : a) Si mañana (hacer) ___ buen tiempo, iremos a la playa. b) Si todos (proteger) ___ los árboles, habría menos desertificación. c) Si ellos (estudiar) ___ ayer, habrían sacado una buena nota.',
      correction:
        'a) hace (Type 1 : Si + présent indicatif, principal au futur) ;\nb) protegieran / protegiesen (Type 2 : Si + imparfait du subjonctif, principal au conditionnel) ;\nc) hubieran estudiado (Type 3 : Si + plus-que-parfait du subjonctif, principal au conditionnel composé).'
    }
  ],
  conclusion:
    'Retenez le réflexe numéro 1 de Première : après « si » d’hypothèse irréelle, oubliez l’imparfait de l’indicatif français et utilisez l’Imparfait du Subjonctif !'
};

const LESSON_2_ESP_1ERE: LessonContent = {
  id: 'esp-1ere-lecon-2',
  number: 'Leçon 2',
  title: 'EL IMPERFECTO DE SUBJUNTIVO Y LA CONCORDANCIA DE LOS TIEMPOS',
  subject: 'Espagnol',
  classLevel: 'Première',
  module: 'Chapitre I : Syntaxe Complexe & Concordance des Temps',
  level: 'Première (L & S)',
  readTime: '28 min',
  description:
    'Formation infaillible de l’imparfait du subjonctif à partir de la 3ème personne du pluriel du passé simple (-ron → -ra / -se), et tableau complet de la concordance des temps (consecutio temporum).',
  introduction:
    'L’imparfait du subjonctif est l’outil indispensable pour rapporter des souhaits ou des ordres au passé, construire des hypothèses irréelles et comprendre la littérature hispanique. Sa formation est l’une des plus systématiques de toute la conjugaison espagnole.',
  sections: [
    {
      title: 'I. FORMATION DE L’IMPARFAIT DU SUBJONCTIF (-RA OU -SE)',
      subsections: [
        {
          subtitle: 'A. La recette infaillible en 2 étapes (aucune exception !)',
          content: [
            '1. Prenez la 3ème personne du pluriel (ellos) du Passé Simple (Pretérito Indefinido) et enlevez la terminaison -RON : hablaron → habla- ; tuvieron → tuvie- ; fueron → fue- ; dijeron → dije- ; hicieron → hicie-.',
            '2. Ajoutez les terminaisons -ra, -ras, -ra, -ramos (accent écrit obligatoire !), -rais, -ran OU -se, -ses, -se, -semos, -seis, -sen. Les deux séries sont équivalentes (la forme en -ra étant la plus fréquente dans le monde hispanique).',
            '• Exemples : hablar → hablara / hablase ; ser/ir → fuera / fuese ; tener → tuviera / tuviese ; poder → pudiera ; decir → dijera (et non *dijiera !).'
          ]
        }
      ]
    },
    {
      title: 'II. LA CONCORDANCE DES TEMPS (CONSECUTIO TEMPORUM)',
      subsections: [
        {
          subtitle: 'A. Quand passe-t-on du Subjonctif Présent à l’Imparfait du Subjonctif ?',
          content: [
            '1. Verbe principal au Présent, Futur, Passé Composé ou Impératif → Subordonnée au SUBJONCTIF PRÉSENT (ou parfait) : El profesor quiere que leamos el texto.',
            '2. Verbe principal au Passé Simple, Imparfait, Plus-que-parfait ou Conditionnel → Subordonnée à l’IMPARFAIT DU SUBJONCTIF : El profesor quería (ou quiso) que leyéramos el texto ; Me gustaría que vinieras conmigo.'
          ]
        }
      ]
    }
  ],
  vocabulary: [
    { word: 'Quisiera + infinitif ou que + imp. subj.', definition: 'Je voudrais (formule de politesse très élégante).' },
    { word: 'Me gustaría que + imp. subj.', definition: 'J’aimerais que...' },
    { word: 'Antes de que + subjonctif', definition: 'Avant que (toujours suivi du subjonctif, présent ou imparfait selon la concordance).' }
  ],
  exercises: [
    {
      question:
        'Exercice 1 : Mettez ces phrases au passé selon la concordance des temps : a) Mi padre me pide que estudie medicina. (→ pidió). b) Espero que ellos puedan venir. (→ esperaba). c) No creo que sea verdad. (→ creía).',
      correction:
        'a) Mi padre me pidió que estudiara (ou estudiase) medicina.\nb) Esperaba que ellos pudieran (ou pudiesen) venir.\nc) No creía que fuera (ou fuese) verdad.'
    }
  ],
  conclusion:
    'La recette « ellos au Passé Simple sans -ron + -ra/-se » permet de former sans aucune faute 100 % des imparfaits du subjonctif en espagnol.'
};

const LESSON_3_ESP_1ERE: LessonContent = {
  id: 'esp-1ere-lecon-3',
  number: 'Leçon 3',
  title: 'EL ESTILO INDIRECTO Y LA VOZ PASIVA (DISCOURS RAPPORTÉ & VOIX PASSIVE)',
  subject: 'Espagnol',
  classLevel: 'Première',
  module: 'Chapitre II : Transformations Syntaxiques & Périphrases',
  level: 'Première (L & S)',
  readTime: '26 min',
  description:
    'Règles de passage du discours direct au discours indirect au passé (décalage des temps, impératif → que + imparfait du subjonctif, marqueurs spatio-temporels) et voix passive avec SER vs passif réfléchi avec SE.',
  introduction:
    'Dans les exercices de compétence linguistique de Première et de Terminale, savoir transformer une phrase du discours direct au discours indirect (ou inversement) et manier les deux formes du passif espagnol fait partie des compétences clés évaluées.',
  sections: [
    {
      title: 'I. LE DISCOURS INDIRECT (EL ESTILO INDIRECTO)',
      subsections: [
        {
          subtitle: 'A. Les transformations quand le verbe introducteur est au passé (dijo que...)',
          content: [
            '• Présent → Imparfait : « Vivo en Dakar » → Dijo que vivía en Dakar.',
            '• Passé Composé ou Passé Simple → Plus-que-parfait (ou indéfini) : « Ayer fui al cine » → Dijo que el día anterior había ido al cine.',
            '• Futur Simple → Conditionnel Simple : « Vendré mañana » → Dijo que vendría al día siguiente.',
            '• Impératif → Imparfait du Subjonctif (avec pedir/decir/ordenar que) : « ¡Escuchadme! » → Nos pidió que lo escucháramos.',
            '• Adverbes : hoy → aquel día ; ayer → el día anterior ; mañana → al día siguiente ; aquí → allí ; este → aquel.'
          ]
        }
      ]
    },
    {
      title: 'II. LA VOIX PASSIVE : PASSIF AVEC SER VS PASSIF RÉFLÉCHI AVEC SE',
      subsections: [
        {
          subtitle: 'A. Deux manières d’exprimer le passif',
          content: [
            '1. Passif complet avec SER + Participe Passé ACCORDÉ + POR (+ complément d’agent) : La novela fue escrita por un autor senegalés (Le roman a été écrit par un auteur sénégalais). Notez que le participe passé s’accorde avec le sujet après SER !',
            '2. Passif réfléchi (Pasiva refleja : SE + verbe à la 3e personne sg. ou pl.) — utilisé quand on ne précise pas l’agent : En Senegal se hablan muchas lenguas (Au Sénégal, on parle / sont parlées beaucoup de langues) ; Se vende casa / Se venden libros (accord du verbe avec le sujet !).'
          ]
        }
      ]
    }
  ],
  vocabulary: [
    { word: 'Se dice que / Se sabe que', definition: 'On dit que / On sait que (tournures impersonnelles avec SE).' },
    { word: 'Al día siguiente / El día anterior', definition: 'Le lendemain / La veille.' }
  ],
  exercises: [
    {
      question:
        'Exercice 1 : Passez au discours indirect : 1) El profesor nos dijo : « Haréis un examen mañana. » 2) Mamá me pidió : « ¡Limpia tu habitación ahora! »',
      correction:
        '1) El profesor nos dijo que haríamos un examen al día siguiente.\n2) Mamá me pidió que limpiara (ou limpiase) mi habitación en aquel momento.'
    },
    {
      question:
        'Exercice 2 : Mettez au passif avec SER puis au passif réfléchi : « Muchos estudiantes leen este libro. »',
      correction:
        '• Passif avec SER : Este libro es leído por muchos estudiantes.\n• Passif réfléchi (sans agent) : Se lee mucho este libro.'
    }
  ],
  conclusion:
    'N’oubliez jamais l’accord du participe passé avec SER au passif, et pensez au passif réfléchi avec SE dès que l’agent n’est pas mentionné.'
};

const LESSON_4_ESP_1ERE: LessonContent = {
  id: 'esp-1ere-lecon-4',
  number: 'Leçon 4',
  title: 'LAS PERÍFRASIS VERBALES AVANZADAS (NUANCES D’ASPECT & DE DURÉE)',
  subject: 'Espagnol',
  classLevel: 'Première',
  module: 'Chapitre II : Transformations Syntaxiques & Périphrases',
  level: 'Première (L & S)',
  readTime: '22 min',
  description:
    'Maîtriser les périphrases verbales idiomatiques indispensables au lycée : acabar de + inf., volver a + inf., dejar de + inf., ponerse a + inf., llevar + gerundio, seguir/continuar + gerundio, ir a + inf.',
  introduction:
    'La richesse de l’espagnol réside dans ses périphrases verbales (un verbe conjugué + préposition éventuelle + infinitif ou gérondif) qui traduisent avec élégance le début, la durée, la répétition ou la fin récente d’une action.',
  sections: [
    {
      title: 'I. LES PÉRIPHRASES D’INFINITIF ET DE GÉRONDIF',
      subsections: [
        {
          subtitle: 'A. Tableau récapitulatif des 8 périphrases incontournables en Première',
          content: [
            'Remplacez les formulations lourdes par ces tournures authentiques :'
          ],
          table: {
            headers: ['Périphrase espagnole', 'Sens exact en français', 'Exemple en contexte'],
            rows: [
              ['acabar de + infinitif', 'venir de (passé très récent)', 'Acabo de terminar mi comentario de texto.'],
              ['volver a + infinitif', 're-faire (répétition d’une action)', 'Volvió a leer la pregunta para comprenderla mejor.'],
              ['dejar de + infinitif', 'cesser de / arrêter de', 'Debemos dejar de contaminar los océanos.'],
              ['ponerse a / empezar a + inf.', 'se mettre à / commencer à', 'Cuando sonó la campana, se pusieron a trabajar.'],
              ['llevar + durée + gerundio', 'faire [durée] que l’on fait qqch', 'Llevo tres años estudiando español.'],
              ['seguir / continuar + gerundio', 'continuer à faire qqch', 'Aunque es difícil, seguimos luchando.'],
              ['tardar en + infinitif', 'tarder à / mettre du temps à', 'No tardará en llegar.'],
              ['soler + infinitif (présent/imparf.)', 'avoir l’habitude de', 'Solemos reunirnos los sábados.']
            ]
          }
        }
      ]
    }
  ],
  vocabulary: [
    { word: 'Llevar + tiempo + sin + infinitif', definition: 'Ne pas avoir fait qqch depuis [temps] (Llevo dos semanas sin verlo).' },
    { word: 'Estar a punto de + infinitif', definition: 'Être sur le point de.' }
  ],
  exercises: [
    {
      question:
        'Exercice 1 : Traduisez en espagnol à l’aide d’une périphrase verbale : 1) J’étudie l’espagnol depuis trois ans. 2) Il vient de sortir du lycée. 3) Nous avons relu le poème (nous l’avons lu de nouveau). 4) Elle a arrêté de fumer.',
      correction:
        '1) Llevo tres años estudiando español.\n2) Acaba de salir del instituto.\n3) Volvimos a leer el poema.\n4) Dejó de fumar.'
    }
  ],
  conclusion:
    'L’emploi spontané de « llevar + gerundio », « acabar de + inf. » et « volver a + inf. » élève immédiatement le niveau stylistique de vos productions écrites.'
};

const LESSON_5_ESP_1ERE: LessonContent = {
  id: 'esp-1ere-lecon-5',
  number: 'Leçon 5',
  title: 'ÁFRICA Y EL MUNDO HISPÁNICO : GUINEA ECUATORIAL Y LA HERENCIA AFROHISPANA',
  subject: 'Espagnol',
  classLevel: 'Première',
  module: 'Chapitre III : Civilisation Afro-Hispanique & Méthodologie',
  level: 'Première (L & S)',
  readTime: '26 min',
  description:
    'Découverte approfondie de la Guinée Équatoriale (seul État africain hispanophone officiel), de la littérature équato-guinéenne, de la présence afro-descendante en Amérique Latine et des enjeux migratoires et culturels.',
  introduction:
    'Au programme de Première au Sénégal, un axe culturel majeur porte sur le dialogue entre l’Afrique et le monde hispanophone. Peu d’élèves savent qu’il existe un pays d’Afrique où l’espagnol est langue officielle depuis l’époque coloniale : la Guinée Équatoriale, sans oublier les racines africaines profondes présentes à Cuba, en Colombie, au Pérou ou au Brésil/Caraïbes.',
  sections: [
    {
      title: 'I. LA GUINÉE ÉQUATORIALE : PONT AFRICAIN DE LA LANGUE ESPAGNOLE',
      subsections: [
        {
          subtitle: 'A. Histoire, géographie et littérature hispano-africaine',
          content: [
            'Située en Afrique centrale (entre le Cameroun et le Gabon, plus l’île de Bioko où se trouve la capitale Malabo), la Guinée Équatoriale a obtenu son indépendance de l’Espagne le 12 octobre 1968. L’espagnol y coexiste avec le français, le portugais et les langues nationales africaines (fang, bubi, ndowé).',
            'Des écrivains majeurs comme Donato Ndongo-Bidyogo (« Las tinieblas de tu memoria negra ») ou María Nsue Angüe (« Ekomo ») utilisent la langue espagnole pour raconter la mémoire africaine, la condition de la femme et la rencontre entre tradition et modernité.'
          ]
        }
      ]
    },
    {
      title: 'II. LA DIASPORA AFRICAINE EN AMÉRIQUE LATINE ET EN ESPAGNE',
      subsections: [
        {
          subtitle: 'A. L’héritage afro-latino-américain et les défis actuels',
          content: [
            'De Cuba (poésie négriste de Nicolás Guillén : « Songoro cosongo ») à la côte pacifique de Colombie et de l’Équateur, les populations afro-descendantes ont marqué de façon indélébile l’identité latino-américaine : musique, rythmes, spiritualité, gastronomie et combats pour la dignité et l’égalité des droits.',
            'Par ailleurs, les échanges contemporains (coopération universitaire, pêche, sport, migrations entre l’Afrique de l’Ouest — notamment le Sénégal — et l’Espagne via les îles Canaries) soulèvent des questions humaines fondamentales sur les droits humains, l’intégration et le co-développement en Afrique.'
          ]
        }
      ]
    }
  ],
  vocabulary: [
    { word: 'Guinea Ecuatorial (Malabo)', definition: 'Seul pays africain où l’espagnol est la première langue officielle.' },
    { word: 'Los afrodescendientes', definition: 'Les populations d’ascendance africaine en Amérique et dans le monde.' },
    { word: 'La inmigración / El codesarrollo', definition: 'L’immigration / Le co-développement.' },
    { word: 'La identidad cultural / La dignidad', definition: 'L’identité culturelle / La dignité.' }
  ],
  exercises: [
    {
      question:
        'Exercice 1 (Synthèse de civilisation) : En 10 lignes en espagnol, expliquez pourquoi l’espagnol est aussi une langue africaine et ce qu’apporte l’héritage africain à la culture hispanique.',
      correction:
        'Modèle : El español no solo se habla en Europa y América, sino también en África, especialmente en Guinea Ecuatorial, cuya capital es Malabo. Allí, autores como Donato Ndongo y María Nsue escriben obras muy importantes en lengua española sobre las realidades africanas. Además, la herencia africana está muy viva en América Latina, particularmente en Cuba y Colombia, donde la música, las danzas y la poesía de Nicolás Guillén muestran el orgullo de las raíces negras. Por último, los intercambios entre Senegal y España demuestran la necesidad de una cooperación basada en el respeto y el desarrollo mutuo.'
    }
  ],
  conclusion:
    'La thématique afro-hispanique est l’une des plus valorisées aux examens sénégalais : elle relie directement votre identité africaine à la culture du monde hispanophone.'
};

const LESSON_6_ESP_1ERE: LessonContent = {
  id: 'esp-1ere-lecon-6',
  number: 'Leçon 6',
  title: 'METODOLOGÍA DEL ENSAYO ARGUMENTATIVO Y COMENTARIO EN PRIMERA',
  subject: 'Espagnol',
  classLevel: 'Première',
  module: 'Chapitre III : Civilisation Afro-Hispanique & Méthodologie',
  level: 'Première (L & S)',
  readTime: '25 min',
  description:
    'Techniques de rédaction d’un essai argumentatif en Première (150-200 mots), connecteurs de nuance et de concession, et devoir complet corrigé préparant à la classe de Terminale.',
  introduction:
    'En classe de Première, le niveau d’exigence à l’écrit augmente nettement : il ne suffit plus de résumer le texte ou de donner une opinion simple. Le candidat doit construire une véritable argumentation équilibrée en utilisant les connecteurs de cause, d’opposition et de concession.',
  sections: [
    {
      title: 'I. STRUCTURER UN ESSAI ARGUMENTATIF DE PREMIÈRE',
      subsections: [
        {
          subtitle: 'A. Plan dialectique en 4 étapes et arsenal de connecteurs',
          content: [
            '1. Introduction (3 lignes) : Accroche générale sur le thème + annonce du débat ou de la question posée.',
            '2. Thèse / Premier point de vue : En primer lugar, cabe señalar que... Además... (emploi du présent et de ejemplos concretos).',
            '3. Nuance / Antithèse : Sin embargo / No obstante / Aunque (+ subjonctif si fait hypothétique ou concession forte), conviene reconocer que...',
            '4. Conclusion (3 lignes) : Synthèse personnelle équilibrée : En definitiva, pienso que es imprescindible que (+ subjonctif)...'
          ]
        }
      ]
    }
  ],
  vocabulary: [
    { word: 'No obstante / Sin embargo', definition: 'Néanmoins / Cependant.' },
    { word: 'A pesar de (+ nom ou infinitif)', definition: 'Malgré (A pesar de las dificultades...).' },
    { word: 'Puesto que / Ya que', definition: 'Puisque / Étant donné que.' }
  ],
  exercises: [
    {
      question:
        'Exercice 1 : Reliez ces deux idées avec un connecteur d’opposition/concession adapté : « La emigración clandestina parece ofrecer un futuro mejor a algunos jóvenes. Es un viaje extremadamente peligroso en el mar. »',
      correction:
        'Aunque la emigración clandestina parezca ofrecer un futuro mejor a algunos jóvenes, es un viaje extremadamente peligroso en el mar. (Ou : ... Sin embargo, es un viaje...)'
    }
  ],
  conclusion:
    'Une copie de Première qui maîtrise les connecteurs logiques, le subjonctif et le conditionnel prépare déjà une mention au Baccalauréat de Terminale.'
};

// =========================================================================
// PARTIE C : CLASSE DE TERMINALE (NIVEAU B1+ / B2 — EXAMEN DU BACCALAURÉAT)
// =========================================================================

const LESSON_1_ESP_TLE: LessonContent = {
  id: 'esp-tle-lecon-1',
  number: 'Leçon 1',
  title: 'LAS ORACIONES SUBORDINADAS COMPLEJAS (CONCESIVAS, FINALES, TEMPORALES Y CAUSALES)',
  subject: 'Espagnol',
  classLevel: 'Terminale',
  module: 'Chapitre I : Maîtrise Grammaticale du Baccalauréat',
  level: 'Terminale (Bac L & S)',
  readTime: '30 min',
  description:
    'Règles pointues d’emploi de l’indicatif ou du subjonctif dans toutes les subordonnées du Bac : AUNQUE (fait réel vs hypothèse), PARA QUE, ANTES DE QUE, CUANDO, MIENTRAS, COMO (causal), PORQUE vs PUESTO QUE.',
  introduction:
    'À l’épreuve d’Espagnol du Baccalauréat sénégalais (séries L1, L2 et S), la précision syntaxique dans les propositions subordonnées fait la différence entre une copie moyenne et une excellente copie. Le choix entre l’indicatif et le subjonctif derrière les conjonctions comme « aunque », « cuando », « como » ou « de modo que » obéit à des lois sémantiques rigoureuses présentées ici.',
  sections: [
    {
      title: 'I. L’ALTERNANCE INDICATIF / SUBJONCTIF SELON LE SENS',
      subsections: [
        {
          subtitle: 'A. Tableau de synthèse spécial Baccalauréat',
          content: [
            'Maîtrisez parfaitement ces conjonctions très fréquentes dans les exercices de transformation et de traduction du Bac :'
          ],
          table: {
            headers: ['Conjonction', 'Avec Indicatif (fait avéré / réel / habituel)', 'Avec Subjonctif (hypothèse / futur / concession forte)'],
            rows: [
              ['AUNQUE (bien que / même si)', 'Aunque llueve mucho, salgo (= fait réel : il pleut vraiment).', 'Aunque llueva mañana, saldré (= hypothèse / futur : même s’il pleut).'],
              ['CUANDO / EN CUANTO / HASTA QUE', 'Cuando llegué ayer, llovía (passé ou habitude).', 'Cuando llegues mañana, avísame (action future non encore réalisée).'],
              ['DE MODO QUE / DE MANERA QUE', 'Conséquence constatée : Estudió mucho, de modo que aprobó.', 'But recherché : Habla claro de modo que te entiendan.'],
              ['MIENTRAS (pendant que / pourvu que)', 'Simultanéité : Mientras tú lees, yo escribo.', 'Condition (= tant que / pourvu que) : Mientras trabajes, tendrás éxito.']
            ]
          }
        },
        {
          subtitle: 'B. Subordonnées toujours au Subjonctif vs toujours à l’Indicatif',
          content: [
            '• TOUJOURS AU SUBJONCTIF : para que (afin que), a fin de que, sin que (sans que), antes de que (avant que), con tal de que (pourvu que), a menos que (à moins que).',
            '• TOUJOURS À L’INDICATIF : porque (parce que), puesto que / ya que (puisque), como en tête de phrase au sens causal (« comme » = Como estaba enfermo, se quedó en casa), pues (car).'
          ]
        }
      ]
    }
  ],
  vocabulary: [
    { word: 'Aun cuando + indicatif / subjonctif', definition: 'Même quand / Même si.' },
    { word: 'Con el objetivo de que + subjonctif', definition: 'Dans l’objectif que.' },
    { word: 'No porque + subj. ... sino porque + ind.', definition: 'Non pas parce que ... mais parce que (No estudio por miedo, sino porque quiero aprender).' }
  ],
  exercises: [
    {
      question:
        'Exercice 1 (Niveau Bac) : Choisissez entre Indicatif et Subjonctif : a) Aunque ayer (tener) ___ fiebre, fue a trabajar. b) Aunque mañana (hacer) ___ calor, correremos el maratón. c) Te doy este libro para que lo (leer) ___. d) Como no (tener, él) ___ dinero, decidió trabajar antes de viajar.',
      correction:
        'a) tuvo / tenía (fait réel passé → Indicatif) ;\nb) haga (hypothèse future → Subjonctif) ;\nc) leas (para que → toujours Subjonctif) ;\nd) tenía (como causal en tête de phrase → Indicatif).'
    }
  ],
  conclusion:
    'Avant d’écrire un verbe après « aunque » ou « cuando », posez-vous toujours une seule question : le fait est-il déjà réel/habituel (Indicatif) ou futur/hypothétique (Subjonctif) ?'
};

const LESSON_2_ESP_TLE: LessonContent = {
  id: 'esp-tle-lecon-2',
  number: 'Leçon 2',
  title: 'TRADUCCIÓN (VERSIÓN Y TEMA) Y MATICES ESTILÍSTICOS DEL BACHILLERATO',
  subject: 'Espagnol',
  classLevel: 'Terminale',
  module: 'Chapitre I : Maîtrise Grammaticale du Baccalauréat',
  level: 'Terminale (Bac L & S)',
  readTime: '28 min',
  description:
    'Pièges de traduction français ↔ espagnol (faux-amis majeurs, traduction de « ON », de « DONT », du gérondif français « en + -ant », et de « devenir ») pour réussir la version et le thème au Bac.',
  introduction:
    'La traduction (Version : espagnol → français ; Thème : français → espagnol) met en lumière les interférences les plus courantes entre deux langues sœurs. Éviter les calques du français et connaître les équivalents idiomatiques exacts rapporte de précieux points au Baccalauréat.',
  sections: [
    {
      title: 'I. LES GRANDS PIÈGES DE TRADUCTION (FRANÇAIS → ESPAGNOL)',
      subsections: [
        {
          subtitle: 'A. Comment traduire « ON », « DONT » et « DEVENIR » ?',
          content: [
            '1. Traduire « ON » : En espagnol, le pronom « on » n’existe pas ! On le traduit selon le sens par : SE + 3e pers. (généralité : En España se cena tarde), 3e pers. pluriel (quelqu’un d’anonyme : Llaman a la puerta = On frappe à la porte), ou « uno / una » (soi-même : Cuando uno estudia, progresa).',
            '2. Traduire « DONT » : Cuyo / cuya / cuyos / cuyas (qui s’accorde avec le nom QUI SUIT ! Ex: El autor cuya obra leemos = L’auteur dont nous lisons l’œuvre) ou « del cual / de la cual / del que » quand il n’y a pas de possession directe (El problema del que hablamos).',
            '3. Traduire « DEVENIR » : Ponerse + adj. (changement rapide physique/moral : Se puso nervioso), Volverse + adj. (changement durable : Se volvió muy rico), Llegar a ser + nom (aboutissement d’un effort : Llegó a ser médico), Hacerse + profession/idéologie (Se hizo periodista), Convertirse en + nom (transformation : Dakar se convirtió en una metrópoli).'
          ]
        },
        {
          subtitle: 'B. Les Faux-Amis (Falsos Amigos) classiques du Bac',
          content: [
            'Attention à ces pièges récurrents dans les textes de Terminale :'
          ],
          table: {
            headers: ['Mot espagnol', 'Faux sens à éviter', 'Sens réel exact en français'],
            rows: [
              ['embarazada', 'embarrassée', 'enceinte (être gênée = avergonzada / incómoda)'],
              ['soportar', 'supporter (soutenir)', 'supporter / tolérer (soutenir = apoyar)'],
              ['éxito', 'sortie / issue', 'succès, réussite (sortie = salida)'],
              ['largo / ancho', 'large / étroit', 'long (largo) / large (ancho)'],
              ['contestar / recordar', 'contester / raconter', 'répondre (contestar) / se souvenir (recordar)'],
              ['actualmente / realizar', 'actuellement (ok) / réaliser (se rendre compte)', 'realizar = accomplir (se rendre compte = darse cuenta de)']
            ]
          }
        }
      ]
    }
  ],
  vocabulary: [
    { word: 'Cuyo / Cuya / Cuyos / Cuyas', definition: 'Dont (relatif possessif — s’accorde avec le mot qui suit).' },
    { word: 'Llegar a ser / Convertirse en', definition: 'Devenir (par le mérite/effort / se transformer en).' },
    { word: 'Al + infinitif', definition: 'Traduit « en + participe présent » ou « au moment où » : Al verla, sonrió (En la voyant, il sourit).' }
  ],
  exercises: [
    {
      question:
        'Exercice 1 (Thème grammatical Bac) : Traduisez en espagnol : 1) L’écrivain dont nous étudions le roman est célèbre. 2) En étudiant avec sérieux, elle est devenue avocate. 3) On dit que ce film a eu beaucoup de succès.',
      correction:
        '1) El escritor cuya novela estudiamos es famoso (cuya s’accorde au féminin avec novela !).\n2) Estudiando con seriedad, llegó a ser (ou se hizo) abogada.\n3) Se dice que esta película tuvo mucho éxito.'
    }
  ],
  conclusion:
    'La maîtrise des faux-amis et des équivalents de « on », « dont » et « devenir » immunise votre copie contre les gallicismes les plus sanctionnés au Baccalauréat.'
};

const LESSON_3_ESP_TLE: LessonContent = {
  id: 'esp-tle-lecon-3',
  number: 'Leçon 3',
  title: 'DESAFÍOS CONTEMPORÁNEOS : DEMOCRACIA, DESARROLLO, MUJER Y JUVENTUD EN EL MUNDO HISPÁNICO',
  subject: 'Espagnol',
  classLevel: 'Terminale',
  module: 'Chapitre II : Grands Enjeux du Monde Hispanique & Afro-Hispanique',
  level: 'Terminale (Bac L & S)',
  readTime: '28 min',
  description:
    'Thèmes de civilisation du Baccalauréat : transition démocratique en Espagne et en Amérique Latine, égalité femmes-hommes, emploi des jeunes, inégalités sociales et croissance économique.',
  introduction:
    'Les textes proposés au Baccalauréat sénégalais interrogent fréquemment les grandes mutations politiques et sociales des sociétés contemporaines : le rôle moteur des femmes, les aspirations de la jeunesse face au chômage, la défense de la démocratie et la justice sociale.',
  sections: [
    {
      title: 'I. FEMMES, JEUNESSE ET PROGRÈS SOCIAL DANS L’AIRE HISPANIQUE',
      subsections: [
        {
          subtitle: 'A. L’émancipation des femmes et l’engagement de la jeunesse',
          content: [
            'Au cours des dernières décennies, tant en Espagne (depuis la transition démocratique de 1975-1978) qu’en Amérique Latine (Chili, Mexique, Colombie, Costa Rica) et au Sénégal, la place des femmes dans la vie politique, économique et intellectuelle a progressé grâce à l’éducation et aux lois sur la parité.',
            'Toutefois, de nombreux défis persistent : écarts salariaux (la brecha salarial), double journée de travail, lutte contre les violences faites aux femmes (la violencia de género), et accès des jeunes filles rurales à l’éducation supérieure.',
            'Parallèlement, face au chômage des jeunes (el desempleo juvenil) et à la précarité, les jeunes diplômés misent de plus en plus sur l’entrepreneuriat, les métiers du numérique et la participation citoyenne.'
          ]
        }
      ]
    }
  ],
  vocabulary: [
    { word: 'La igualdad de oportunidades / La paridad', definition: 'L’égalité des chances / La parité.' },
    { word: 'La brecha salarial / El techo de cristal', definition: 'L’écart salarial / Le plafond de verre.' },
    { word: 'El emprendimiento juvenil', definition: 'L’entrepreneuriat des jeunes.' },
    { word: 'Los derechos humanos / La justicia social', definition: 'Les droits humains / La justice sociale.' }
  ],
  exercises: [
    {
      question:
        'Exercice 1 (Sujet d’essai Bac) : « La educación de las mujeres es el motor del desarrollo de un país. » Commentez cette affirmation en 12 lignes en espagnol.',
      correction:
        'Modèle : Como decía un famoso proverbio africano, « educar a una mujer es educar a toda una nación ». En efecto, cuando las jóvenes acceden a la escuela y a la universidad, adquieren autonomía económica y participan activamente en el progreso de su sociedad. En Senegal y en los países hispánicos, cada vez más mujeres ocupan puestos de responsabilidad como médicas, ingenieras o ministras. Sin embargo, todavía existen obstáculos como el abandono escolar precoz o las desigualdades salariales. Por lo tanto, los Estados deben garantizar becas y leyes justas para consolidar una verdadera igualdad.'
    }
  ],
  conclusion:
    'Appuyez toujours vos essais du Bac sur des exemples concrets croisant les réalités sénégalaises et celles du monde hispanophone.'
};

const LESSON_4_ESP_TLE: LessonContent = {
  id: 'esp-tle-lecon-4',
  number: 'Leçon 4',
  title: 'LITERATURA HISPANOAMERICANA Y AFROHISPÁNICA (NEGRISMO, REALISMO MÁGICO & COMPROMISO)',
  subject: 'Espagnol',
  classLevel: 'Terminale',
  module: 'Chapitre II : Grands Enjeux du Monde Hispanique & Afro-Hispanique',
  level: 'Terminale (Bac L & S)',
  readTime: '28 min',
  description:
    'Mouvements littéraires majeurs pour le Bac : le réalisme magique (Gabriel García Márquez), la littérature engagée (Pablo Neruda, Miguel Ángel Asturias), la poésie afro-antillaise (Nicolás Guillén) et la voix équato-guinéenne (Donato Ndongo).',
  introduction:
    'De nombreux sujets littéraires au Baccalauréat sont extraits d’œuvres majeures d’auteurs hispano-américains, espagnols et équato-guinéens. Connaître les grands courants littéraires et leurs figures emblématiques permet de contextualiser immédiatement tout extrait proposé à l’examen.',
  sections: [
    {
      title: 'I. LES GRANDS COURANTS LITTÉRAIRES AU PROGRAMME',
      subsections: [
        {
          subtitle: 'A. Du Boom latino-américain au dialogue avec la Négritude',
          content: [
            '1. La poésie afro-antillaise et le Négrisme (Cuba) : Nicolás Guillén (1902-1989) célèbre dans ses poèmes musicaux (« Motivos de son », « El son entero ») la dignité du peuple noir cubain, ses souffrances historiques et sa fraternité avec l’Afrique, en résonance directe avec le mouvement de la Négritude de Léopold Sédar Senghor et Aimé Césaire.',
            '2. Le Réalisme Magique (El Realismo Mágico) : Représenté par le prix Nobel colombien Gabriel García Márquez (« Cien años de soledad »), ce courant mêle naturellement le merveilleux et le quotidien le plus réaliste pour exprimer la complexité de l’Amérique Latine.',
            '3. La littérature hispano-africaine engagée : En Guinée Équatoriale, Donato Ndongo, Justo Bolekia Boleká ou Trifonia Melibea Obono dénoncent l’injustice, défendent la mémoire orale africaine et interrogent les identités postcoloniales.'
          ]
        }
      ]
    }
  ],
  vocabulary: [
    { word: 'El compromiso literario', definition: 'L’engagement littéraire (un escritor comprometido).' },
    { word: 'La denuncia social', definition: 'La dénonciation sociale.' },
    { word: 'El realismo mágico', definition: 'Le réalisme magique (fusion du réel et du merveilleux).' },
    { word: 'La identidad / Las raíces', definition: 'L’identité / Les racines.' }
  ],
  exercises: [
    {
      question:
        'Exercice 1 : Comparez brièvement en espagnol l’engagement de Nicolás Guillén à Cuba et celui des poètes sénégalais de la Négritude.',
      correction:
        'Tanto Nicolás Guillén en Cuba como Léopold Sédar Senghor en Senegal utilizaron la poesía para reivindicar el orgullo de la identidad negra y denunciar el racismo y la opresión colonial. Ambos integraron el ritmo musical de los tambores y la tradición oral africana en sus versos.'
    }
  ],
  conclusion:
    'Citer pertinemment un auteur comme Nicolás Guillén, Gabriel García Márquez ou Donato Ndongo apporte une réelle profondeur culturelle à vos dissertations du Baccalauréat.'
};

const LESSON_5_ESP_TLE: LessonContent = {
  id: 'esp-tle-lecon-5',
  number: 'Leçon 5',
  title: 'ECOLOGÍA, GLOBALIZACIÓN, MIGRACIONES Y SOLIDARIDAD INTERNACIONAL',
  subject: 'Espagnol',
  classLevel: 'Terminale',
  module: 'Chapitre III : Transition Écologique & Méthodologie Baccalauréat',
  level: 'Terminale (Bac L & S)',
  readTime: '26 min',
  description:
    'Analyse des enjeux mondiaux au Bac : mondialisation économique et culturelle, développement durable, transition énergétique (solaire en Afrique et en Espagne), migrations et coopération Sud-Sud.',
  introduction:
    'Les thèmes globaux (mondialisation, crise climatique, migrations et coopération internationale) occupent une place centrale dans les sujets de Terminale, tant en série L qu’en série S.',
  sections: [
    {
      title: 'I. MONDIALISATION ET DÉVELOPPEMENT DURABLE',
      subsections: [
        {
          subtitle: 'A. Arguments clés et lexique B2 de Terminale',
          content: [
            '1. La Mondialisation (La Globalización) : Elle facilite les échanges commerciaux, la diffusion scientifique et la communication instantanée, mais accentue parfois l’uniformisation culturelle et les inégalités entre le Nord et le Sud.',
            '2. La Transition Écologique : L’Espagne est leader européen en énergie éolienne et solaire ; au Sénégal, des projets d’énergie solaire et de reboisement (la Gran Muralla Verde) montrent que l’écologie est indissociable du développement économique durable.',
            '3. Migrations et Coopération : Face aux drames de l’émigration clandestine, la solution durable repose sur la création d’emplois locaux, la valorisation des compétences des jeunes et des accords de coopération équitables.'
          ]
        }
      ]
    }
  ],
  vocabulary: [
    { word: 'El desarrollo sostenible', definition: 'Le développement durable.' },
    { word: 'La fuga de cerebros', definition: 'La fuite des cerveaux (départ des cadres et diplômés).' },
    { word: 'La cooperación Sur-Sur', definition: 'La coopération Sud-Sud (entre pays africains et latino-américains).' }
  ],
  exercises: [
    {
      question:
        'Exercice 1 : Formulez 3 propositions concrètes en espagnol pour freiner la fuite des cerveaux et encourager les jeunes à bâtir l’avenir en Afrique.',
      correction:
        '1) Invertir en la investigación científica, las universidades y la formación profesional.\n2) Facilitar el acceso al crédito para los jóvenes emprendedores africanos.\n3) Garantizar salarios dignos y transparencia en el mercado laboral.'
    }
  ],
  conclusion:
    'Maîtriser les arguments économiques, écologiques et humains en espagnol vous permet d’aborder tout sujet de synthèse au Baccalauréat.'
};

const LESSON_6_ESP_TLE: LessonContent = {
  id: 'esp-tle-lecon-6',
  number: 'Leçon 6',
  title: 'METODOLOGÍA INTEGRAL DEL BACHILLERATO Y SUJETO BAC BLANC CORREGIDO',
  subject: 'Espagnol',
  classLevel: 'Terminale',
  module: 'Chapitre III : Transition Écologique & Méthodologie Baccalauréat',
  level: 'Terminale (Bac L & S)',
  readTime: '32 min',
  description:
    'Méthode officielle complète de l’épreuve d’Espagnol du Baccalauréat (Office du Baccalauréat du Sénégal) : Compréhension, Compétence linguistique, Version/Thème, Essai argumenté (200-250 mots) + Sujet Bac Blanc intégral corrigé.',
  introduction:
    'Cette dernière leçon rassemble la méthodologie officielle de l’épreuve d’Espagnol au Baccalauréat au Sénégal (LV1/LV2, séries L1, L2 et S) ainsi qu’un sujet de Bac Blanc complet accompagné de son corrigé détaillé pour vous entraîner dans les conditions réelles de l’examen.',
  sections: [
    {
      title: 'I. ORGANISATION DE L’ÉPREUVE DU BACCALAURÉAT ET GESTION DU TEMPS',
      subsections: [
        {
          subtitle: 'A. Répartition des points et stratégie en 3 heures (ou 2 heures selon série)',
          content: [
            '1. Comprensión del texto : Lire le texte trois fois (globale, repérage des idées, vérification des détails). Ne jamais recopier de longs passages pour répondre aux questions ouvertes : reformuler avec vos propres mots.',
            '2. Competencia lingüística : Relire attentivement les temps demandés, vérifier la concordance (présent → subjonctif présent ; passé → imparfait du subjonctif), les pronoms et les prépositions.',
            '3. Expresión escrita (200 à 250 mots) : Toujours bâtir un plan au brouillon (Introduction – 2 paragraphes argumentés avec exemples précis – Conclusion), vérifier l’orthographe, les accents écrits (tildes) et l’accord des verbes.'
          ]
        }
      ]
    },
    {
      title: 'II. SUJET BAC BLANC COMPLET AVEC CORRIGÉ OFFICIEL',
      subsections: [
        {
          subtitle: 'A. Texte support et consignes complètes du Bac Blanc',
          content: [
            'Texto : « Durante mucho tiempo, numerosos jóvenes africanos creyeron que el éxito solo se encontraba lejos de su tierra natal. Sin embargo, hoy emerge una nueva generación consciente de las inmensas riquezas de su continente. En Dakar, Bogotá o Madrid, jóvenes emprendedores crean proyectos agrícolas, tecnológicos y ecológicos para transformar sus comunidades. Aunque el camino exige esfuerzo y apoyo institucional, demuestran cada día que el futuro se construye aquí. »',
            'Épreuve : I. Comprensión : 1) ¿Cuál es la idea principal del texto? 2) Verdadero o Falso (justificar) : « Todos los jóvenes siguen pensando que el éxito solo existe en el extranjero. » II. Lengua : 1) Passez au passé : « Aunque el camino exige esfuerzo, demuestran que... » (→ exigiera / demostraban). 2) Traduisez la phrase : « C’est une génération dont les projets transforment la société. » III. Ensayo (180-220 mots) : Comment la jeunesse sénégalaise peut-elle contribuer au développement durable du pays ?'
          ]
        }
      ]
    }
  ],
  vocabulary: [
    { word: 'Cabe destacar / Conviene subrayar que', definition: 'Il convient de souligner que.' },
    { word: 'A modo de conclusión / En resumidas cuentas', definition: 'En guise de conclusion / En somme.' },
    { word: 'Fomentar / Impulsar', definition: 'Encourager / Donner une impulsion à.' }
  ],
  exercises: [
    {
      question:
        'Corrigé intégral du Sujet Bac Blanc ci-dessus (Parties I, II et III) : comparez votre production au corrigé modèle.',
      correction:
        'I. COMPRENSIÓN :\n1) El texto trata del cambio de mentalidad de la nueva generación de jóvenes africanos que apuestan por el emprendimiento local en lugar de emigrar.\n2) FALSO. Justificación : « Sin embargo, hoy emerge una nueva generación consciente de las inmensas riquezas de su continente. »\n\nII. COMPETENCIA LINGÜÍSTICA :\n1) Aunque el camino exigió / exigía esfuerzo, demostraban (ou demostraron) que el futuro se construía allí.\n2) « Es una generación cuyos proyectos transforman la sociedad. » (cuyos s’accorde au masculin pluriel avec proyectos).\n\nIII. ENSAYO MODELO :\nHoy en día, el desarrollo de Senegal depende en gran medida de la creatividad y el compromiso de su juventud. En un contexto marcado por el desempleo y el cambio climático, es urgente valorar las soluciones locales.\nEn primer lugar, los jóvenes senegaleses pueden apostar por la innovación tecnológica y la agricultura sostenible. En lugar de arriesgar sus vidas en el mar, muchos graduados crean empresas dedicadas a las energías renovables, al reciclaje o a la transformación de productos locales como el mijo o el mango. Estas iniciativas generan empleo y reducen la dependencia del exterior.\nPor otra parte, la educación y la formación profesional desempeñan un papel decisivo. Para que estos proyectos tengan éxito, es imprescindible que el Estado facilite créditos accesibles y mejore las infraestructuras rurales.\nEn conclusión, cuando la juventud recibe formación y confianza, se convierte en el verdadero motor de un desarrollo justo, soberano y duradero para todo el país.'
    }
  ],
  conclusion:
    'Félicitations ! En maîtrisant ces 6 modules de Terminale — de la syntaxe avancée des subordonnées aux enjeux du monde afro-hispanique et à la méthodologie du Bac — vous êtes parfaitement prêt(e) pour réussir votre Baccalauréat d’Espagnol.'
};

export const ESPAGNOL_2NDE_PARTS = [
  { id: 'all', label: 'Toutes les leçons (1 à 6)', count: '6' },
  { id: 'chap-1', label: 'Chapitre I • Ser/Estar, Por/Para & Impératif (L1-L2)', count: '2' },
  { id: 'chap-2', label: 'Chapitre II • Subjonctif Présent & Passé Composé/PQP (L3-L4)', count: '2' },
  { id: 'chap-3', label: 'Chapitre III • Société Contemporaine & Méthodologie (L5-L6)', count: '2' }
];

export const ESPAGNOL_1ERE_PARTS = [
  { id: 'all', label: 'Toutes les leçons (1 à 6)', count: '6' },
  { id: 'chap-1', label: 'Chapitre I • Conditionnel, Hypothèses & Concordance (L1-L2)', count: '2' },
  { id: 'chap-2', label: 'Chapitre II • Discours Indirect, Passif & Périphrases (L3-L4)', count: '2' },
  { id: 'chap-3', label: 'Chapitre III • Monde Afro-Hispanique & Essai (L5-L6)', count: '2' }
];

export const ESPAGNOL_TLE_PARTS = [
  { id: 'all', label: 'Toutes les leçons du Bac (1 à 6)', count: '6' },
  { id: 'chap-1', label: 'Chapitre I • Subordonnées & Traduction Bac (L1-L2)', count: '2' },
  { id: 'chap-2', label: 'Chapitre II • Société, Femmes & Littérature (L3-L4)', count: '2' },
  { id: 'chap-3', label: 'Chapitre III • Écologie, Mondialisation & Bac Blanc (L5-L6)', count: '2' }
];

export const COURSES_ESPAGNOL_2NDE: ContentData[] = [
  {
    id: 'esp-2nde-lecon-1',
    title: 'LEÇON 1 : PROFUNDIZACIÓN DE SER Y ESTAR + POR Y PARA',
    type: 'cours',
    badge: 'Chapitre I • Grammaire Approfondie',
    description:
      'Nuances de sens avec SER et ESTAR (listo, bueno, malo, rico...) et maîtrise complète de l’opposition POR vs PARA.',
    lessonData: LESSON_1_ESP_2NDE
  },
  {
    id: 'esp-2nde-lecon-2',
    title: 'LEÇON 2 : EL IMPERATIVO AFIRMATIVO Y NEGATIVO + PRONOMBRES',
    type: 'cours',
    badge: 'Chapitre I • Impératif & Enclise',
    description:
      'Impératif positif et ses 8 irréguliers, impératif négatif au subjonctif et règle enclise/proclise des pronoms (¡Dímelo! / ¡No me lo digas!).',
    lessonData: LESSON_2_ESP_2NDE
  },
  {
    id: 'esp-2nde-lecon-3',
    title: 'LEÇON 3 : EL PRESENTE DE SUBJUNTIVO (FORMACIÓN Y USOS)',
    type: 'cours',
    badge: 'Chapitre II • Subjonctif Présent',
    description:
      'Formation du subjonctif présent, irréguliers DISHES et règle essentielle de « cuando + subjonctif » pour le futur.',
    lessonData: LESSON_3_ESP_2NDE
  },
  {
    id: 'esp-2nde-lecon-4',
    title: 'LEÇON 4 : PLUSCUAMPERFECTO Y CONCORDANCIA EN EL RELATO',
    type: 'cours',
    badge: 'Chapitre II • Récits au Passé',
    description:
      'Formation et emploi du plus-que-parfait (había + p.p.) articulé avec l’imparfait et le passé simple.',
    lessonData: LESSON_4_ESP_2NDE
  },
  {
    id: 'esp-2nde-lecon-5',
    title: 'LEÇON 5 : SOCIEDAD ACTUAL : JUVENTUD, ECOLOGÍA Y REDES SOCIALES',
    type: 'cours',
    badge: 'Chapitre III • Thèmes de Société',
    description:
      'Lexique et argumentation sur la transition écologique, les réseaux sociaux, l’éducation et la citoyenneté.',
    lessonData: LESSON_5_ESP_2NDE
  },
  {
    id: 'esp-2nde-lecon-6',
    title: 'LEÇON 6 : METODOLOGÍA DEL COMENTARIO Y DEVOIR CORRIGÉ (2NDE)',
    type: 'cours',
    badge: 'Chapitre III • Méthodologie Lycée',
    description:
      'Méthode de compréhension, reformulation et essai guidé de niveau Seconde (L & S) avec exercices corrigés.',
    lessonData: LESSON_6_ESP_2NDE
  }
];

export const COURSES_ESPAGNOL_1ERE: ContentData[] = [
  {
    id: 'esp-1ere-lecon-1',
    title: 'LEÇON 1 : EL CONDICIONAL Y LAS ORACIONES HIPOTÉTICAS CON SI',
    type: 'cours',
    badge: 'Chapitre I • Conditionnel & Hypothèses',
    description:
      'Conditionnel simple/composé et les 3 types d’hypothèses avec SI (réalité, irréel du présent avec imparfait du subjonctif, irréel du passé).',
    lessonData: LESSON_1_ESP_1ERE
  },
  {
    id: 'esp-1ere-lecon-2',
    title: 'LEÇON 2 : IMPERFECTO DE SUBJUNTIVO Y CONCORDANCIA DE TIEMPOS',
    type: 'cours',
    badge: 'Chapitre I • Concordance des Temps',
    description:
      'Formation systématique de l’imparfait du subjonctif (-ra/-se) et maîtrise complète de la consecutio temporum.',
    lessonData: LESSON_2_ESP_1ERE
  },
  {
    id: 'esp-1ere-lecon-3',
    title: 'LEÇON 3 : ESTILO INDIRECTO Y VOZ PASIVA (SER VS PASIVA REFLEJA)',
    type: 'cours',
    badge: 'Chapitre II • Transformations Syntaxiques',
    description:
      'Passage complet au discours rapporté au passé et contraste entre voix passive avec SER et passif réfléchi avec SE.',
    lessonData: LESSON_3_ESP_1ERE
  },
  {
    id: 'esp-1ere-lecon-4',
    title: 'LEÇON 4 : LAS PERÍFRASIS VERBALES AVANZADAS',
    type: 'cours',
    badge: 'Chapitre II • Périphrases Verbales',
    description:
      'Maîtrise des 8 périphrases idiomatiques majeures (acabar de, volver a, dejar de, ponerse a, llevar + gerundio, seguir + gerundio).',
    lessonData: LESSON_4_ESP_1ERE
  },
  {
    id: 'esp-1ere-lecon-5',
    title: 'LEÇON 5 : GUINEA ECUATORIAL Y LA HERENCIA AFROHISPANA',
    type: 'cours',
    badge: 'Chapitre III • Monde Afro-Hispanique',
    description:
      'Histoire et littérature de Guinée Équatoriale (Donato Ndongo, María Nsue) et présence afro-descendante en Amérique Latine.',
    lessonData: LESSON_5_ESP_1ERE
  },
  {
    id: 'esp-1ere-lecon-6',
    title: 'LEÇON 6 : METODOLOGÍA DEL ENSAYO ARGUMENTATIVO EN PRIMERA',
    type: 'cours',
    badge: 'Chapitre III • Méthodologie & Essai',
    description:
      'Structuration d’un essai dialectique en Première avec connecteurs de concession, d’opposition et d’argumentation.',
    lessonData: LESSON_6_ESP_1ERE
  }
];

export const COURSES_ESPAGNOL_TLE: ContentData[] = [
  {
    id: 'esp-tle-lecon-1',
    title: 'LEÇON 1 : ORACIONES SUBORDINADAS COMPLEJAS (INDICATIVO / SUBJUNTIVO)',
    type: 'cours',
    badge: 'Chapitre I • Syntaxe du Baccalauréat',
    description:
      'Alternance indicatif/subjonctif après aunque, cuando, mientras, de modo que, para que et como causal.',
    lessonData: LESSON_1_ESP_TLE
  },
  {
    id: 'esp-tle-lecon-2',
    title: 'LEÇON 2 : TRADUCCIÓN (VERSIÓN / TEMA) Y FALSOS AMIGOS DEL BAC',
    type: 'cours',
    badge: 'Chapitre I • Traduction & Stylistique',
    description:
      'Traduire « ON », « DONT » (cuyo/a), « DEVENIR », « en + -ant » (al + inf.) et éviter les faux-amis classiques du Bac.',
    lessonData: LESSON_2_ESP_TLE
  },
  {
    id: 'esp-tle-lecon-3',
    title: 'LEÇON 3 : DEMOCRACIA, DESARROLLO, MUJER Y JUVENTUD',
    type: 'cours',
    badge: 'Chapitre II • Enjeux Contemporains',
    description:
      'Dossier complet sur la démocratie, la parité femmes-hommes, l’emploi des jeunes et l’entrepreneuriat en Afrique et en Ibéro-Amérique.',
    lessonData: LESSON_3_ESP_TLE
  },
  {
    id: 'esp-tle-lecon-4',
    title: 'LEÇON 4 : LITERATURA HISPANOAMERICANA Y AFROHISPÁNICA',
    type: 'cours',
    badge: 'Chapitre II • Littérature & Négritude',
    description:
      'Nicolás Guillén, Gabriel García Márquez (réalisme magique), Pablo Neruda et écrivains équato-guinéens.',
    lessonData: LESSON_4_ESP_TLE
  },
  {
    id: 'esp-tle-lecon-5',
    title: 'LEÇON 5 : ECOLOGÍA, GLOBALIZACIÓN, MIGRACIONES Y COOPERACIÓN',
    type: 'cours',
    badge: 'Chapitre III • Transition & Mondialisation',
    description:
      'Développement durable, énergies renouvelables, fuite des cerveaux, migrations et coopération Sud-Sud.',
    lessonData: LESSON_5_ESP_TLE
  },
  {
    id: 'esp-tle-lecon-6',
    title: 'LEÇON 6 : METODOLOGÍA DEL BACHILLERATO Y SUJETO BAC BLANC CORREGIDO',
    type: 'cours',
    badge: 'Chapitre III • Sujet Bac Blanc Corrigé',
    description:
      'Stratégie complète de l’épreuve du Baccalauréat sénégalais (compréhension, langue, traduction, essai) + Bac Blanc corrigé.',
    lessonData: LESSON_6_ESP_TLE
  }
];
