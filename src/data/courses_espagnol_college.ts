// =========================================================================
// COURS INTÉGRAUX D'ESPAGNOL — COLLÈGE (CLASSES DE 4ÈME & 3ÈME / BFEM)
// Programme officiel de la République du Sénégal (Langue Vivante 2 - LV2)
// Leçons exhaustives sans résumé, adaptées au niveau exact de chaque classe
// =========================================================================

import { ContentData, LessonContent } from './courses';

// =========================================================================
// PARTIE A : CLASSE DE 4ÈME (NIVEAU A1 — INITIATION & BASES FONDAMENTALES)
// =========================================================================

const LESSON_1_ESP_4EME: LessonContent = {
  id: 'esp-4eme-lecon-1',
  number: 'Leçon 1',
  title: 'EL ALFABETO, LA PRONUNCIACIÓN Y LA ACENTUACIÓN (ALPHABET, PHONÉTIQUE & ACCENTUATION)',
  subject: 'Espagnol',
  classLevel: '4ème',
  module: 'Chapitre I : Bases & Communication',
  level: '4ème (Initiation LV2)',
  readTime: '22 min',
  description:
    'L’alphabet espagnol (27 lettres), prononciation des voyelles pures, consonnes spécifiques (ñ, ll, rr, j, g, c, z, v/b, h muet), et les 3 règles d’or de l’accentuation tonique et de l’accent écrit (tilde).',
  introduction:
    'L’espagnol (el español ou el castellano) est une langue romane parlée par plus de 500 millions de personnes dans le monde (Espagne, Amérique Latine et Guinée Équatoriale en Afrique). Pour un élève sénégalais qui débute l’espagnol en classe de 4ème, la grande nouvelle est que l’espagnol est une langue phonétique transparente : on prononce presque toutes les lettres telles qu’elles s’écrivent ! Cette première leçon pose les fondations indispensables de la prononciation et de l’accentuation.',
  sections: [
    {
      title: 'I. L’ALPHABET ESPAGNOL ET LES VOYELLES',
      subsections: [
        {
          subtitle: 'A. Les 5 voyelles pures et invariables',
          content: [
            'En espagnol, il n’y a ni voyelles nasales (comme an, on, un en français) ni « u » français (/y/) ni « e » muet à la fin des mots. Chaque voyelle se prononce toujours clairement :',
            '• A = [a] comme dans papa (casa = maison).',
            '• E = [é] fermé ou [è] net, jamais muet (leche = lait, café = café).',
            '• I = [i] (amigo = ami).',
            '• O = [o] ouvert ou fermé, jamais « ou » (ojo = œil).',
            '• U = [ou] comme dans « cou » (lunes = lundi). Attention : le « u » est muet dans les combinaisons gue, gui, que, qui (guerra = guèrra, queso = késo), sauf s’il porte un tréma ü (pingüino = pingouino).'
          ]
        },
        {
          subtitle: 'B. Les consonnes spécifiques et sons particuliers',
          content: [
            'Certaines consonnes espagnoles ont une prononciation bien précise à maîtriser dès le premier cours :'
          ],
          table: {
            headers: ['Lettre / Digramme', 'Prononciation exacte', 'Exemples espagnols', 'Traduction'],
            rows: [
              ['Ñ / ñ', 'Son « gn » comme dans « montagne »', 'España, niño, mañana', 'Espagne, enfant, demain'],
              ['J / j', 'Son raclé du fond de la gorge (« jota »)', 'jamás, joven, reloj', 'jamais, jeune, montre'],
              ['G / g (+ e, i)', 'Même son « jota » raclé devant e et i', 'gente, girasol', 'gens, tournesol'],
              ['G / g (+ a, o, u)', 'Son dur « g » comme dans « gare »', 'gato, goma, guapo', 'chat, gomme, beau'],
              ['C / c (+ e, i) & Z', 'Son « th » anglais (Espagne) ou « s » (Am. Latine)', 'cero, cine, zapato', 'zéro, cinéma, chaussure'],
              ['C / c (+ a, o, u)', 'Son « k » comme dans « carte »', 'casa, coche, cuaderno', 'maison, voiture, cahier'],
              ['LL / ll', 'Son « y » doux (como « yaourt »)', 'llamar, calle, lluvia', 'appeler, rue, pluie'],
              ['CH / ch', 'Son « tch » comme dans « match »', 'muchacho, noche, leche', 'garçon, nuit, lait'],
              ['R / RR', '« rr » très roulé ; « r » fort en début de mot', 'perro (chien), pero (mais), rosa', 'chien / mais / rose'],
              ['H / h', 'Toujours muet, ne se prononce jamais', 'hola, hermano, hora', 'bonjour, frère, heure'],
              ['V / v et B / b', 'Prononcés de façon quasi identique (b doux)', 'vaca, vivir, bueno', 'vache, vivre, bon']
            ]
          }
        }
      ]
    },
    {
      title: 'II. LES RÈGLES DE L’ACCENT TONIQUE ET DE LA TILDE (ACCENT ÉCRIT)',
      subsections: [
        {
          subtitle: 'A. Où placer la voix ? Les 3 règles d’or',
          content: [
            'En espagnol, il n’existe qu’un seul accent écrit : l’accent aigu (´), appelé tilde. Pour savoir quelle syllabe on doit accentuer avec la voix :',
            '1. Règle 1 (Mots terminés par voyelle, N ou S) : L’accent tonique tombe naturellement sur l’avant-dernière syllabe (mots graves / llanos). Pas d’accent écrit. Exemples : CA-sa, a-MI-go, ha-BLAN, LI-bros.',
            '2. Règle 2 (Mots terminés par une consonne autre que N ou S) : L’accent tonique tombe sur la dernière syllabe (mots aigus / agudos). Pas d’accent écrit. Exemples : ha-BLAR, ciu-DAD, re-LOJ, pa-PEL.',
            '3. Règle 3 (Exceptions = Accent écrit obligatoire !) : Tout mot qui ne suit pas ces deux règles porte obligatoirement un accent écrit (tilde) sur la syllabe qu’il faut prononcer plus fort. Exemples : ca-FÉ, canción, música, árbol, Dakar → SeneGAlés / inglés.'
          ]
        },
        {
          subtitle: 'B. La ponctuation spécifique espagnole',
          content: [
            'L’espagnol utilise toujours un point d’interrogation inversé (¿) au début de la question et un point d’exclamation inversé (¡) au début de l’exclamation :',
            '• ¿Cómo te llamas? (Comment t’appelles-tu ?)',
            '• ¡Buenos días! (Bonjour !)'
          ]
        }
      ]
    }
  ],
  vocabulary: [
    { word: 'El alfabeto / El abecedario', definition: 'L’alphabet espagnol (27 lettres).' },
    { word: 'La tilde', definition: 'L’accent écrit aigu (´) ou la vague sur la lettre ñ.' },
    { word: 'La vocal / La consonante', definition: 'La voyelle / La consonne.' },
    { word: 'La sílaba tónica', definition: 'La syllabe prononcée avec le plus d’intensité dans un mot.' }
  ],
  exercises: [
    {
      question:
        'Exercice 1 (Prononciation) : Comment prononce-t-on les mots suivants en espagnol ? Expliquez la règle : a) hola, b) calle, c) queso, d) español, e) reloj.',
      correction:
        'a) « ola » (le h est muet) ; b) « cayé » (ll = son y) ; c) « késo » (qu = son k, u muet) ; d) « espagnol » (ñ = gn) ; e) « réloj » (j = son raclé de la gorge, accent sur la dernière syllabe car terminé par j).'
    },
    {
      question:
        'Exercice 2 (Accentuation) : Indiquez la syllabe tonique des mots suivants : 1) profesor, 2) ventana, 3) teléfono, 4) canción.',
      correction:
        '1) pro-fe-SOR (finit par r ≠ n/s → dernière syllabe) ;\n2) ven-TA-na (finit par voyelle → avant-dernière syllabe) ;\n3) te-LÉ-fo-no (porte une tilde sur le é) ;\n4) can-CIÓN (porte une tilde sur le ó).'
    }
  ],
  conclusion:
    'Avec ces règles simples de prononciation et d’accentuation, vous pouvez désormais lire à haute voix n’importe quel texte espagnol sans hésiter. N’oubliez jamais la ponctuation double (¿...? et ¡...!) dans tous vos devoirs écrits.'
};

const LESSON_2_ESP_4EME: LessonContent = {
  id: 'esp-4eme-lecon-2',
  number: 'Leçon 2',
  title: 'SALUDAR, PRESENTARSE, LOS NÚMEROS Y LA HORA (SALUER, SE PRÉSENTER, NOMBRES & HEURE)',
  subject: 'Espagnol',
  classLevel: '4ème',
  module: 'Chapitre I : Bases & Communication',
  level: '4ème (Initiation LV2)',
  readTime: '24 min',
  description:
    'Formules de salutation selon le moment de la journée, tutoiement (tú) et vouvoiement (usted), se présenter en contexte sénégalais, jours de la semaine, mois, nombres de 0 à 1000 et dire l’heure.',
  introduction:
    'La première compétence attendue en classe de 4ème est de savoir entrer en contact avec un interlocuteur hispanophone : saluer poliment selon l’heure, demander des nouvelles, se présenter (nom, âge, nationalité, ville au Sénégal) et maîtriser les nombres et l’heure pour situer ses activités quotidiennes.',
  sections: [
    {
      title: 'I. SALUER, PRENDRE CONGÉ ET SE PRÉSENTER',
      subsections: [
        {
          subtitle: 'A. Les salutations selon le moment de la journée',
          content: [
            '• ¡Hola! : Salut / Bonjour (à toute heure, familier ou neutre).',
            '• ¡Buenos días! : Bonjour (le matin jusqu’à 13h-14h).',
            '• ¡Buenas tardes! : Bonjour / Bon après-midi (de 14h au coucher du soleil).',
            '• ¡Buenas noches! : Bonsoir / Bonne nuit (dès la tombée de la nuit).',
            '• ¿Qué tal? / ¿Cómo estás? (tú) / ¿Cómo está usted? (vouvoiement) : Comment vas-tu / allez-vous ?',
            '• Muy bien, gracias, ¿y tú? / ¿y usted? : Très bien merci, et toi / vous ?',
            '• ¡Adiós! / ¡Hasta luego! / ¡Hasta mañana! : Au revoir ! / À tout à l’heure ! / À demain !'
          ]
        },
        {
          subtitle: 'B. Dialogue de présentation complet (Dakar – Madrid)',
          content: [
            '— ¡Buenos días! Me llamo Moussa Diop. Tengo trece años, soy senegalés y vivo en Thiès. ¿Y tú, cómo te llamas?',
            '— ¡Hola, Moussa! Encantada. Yo me llamo Lucía, soy española de Sevilla. Soy estudiante de español y francés.',
            '— ¡Mucho gusto, Lucía! (Enchanté !)'
          ]
        }
      ]
    },
    {
      title: 'II. LES NOMBRES (0 À 1000), LES JOURS, LES MOIS ET L’HEURE',
      subsections: [
        {
          subtitle: 'A. Les nombres cardinaux essentiels',
          content: [
            'Les nombres de 0 à 15 sont uniques, de 16 à 29 s’écrivent en un seul mot (dieciséis, veintiuno), puis à partir de 31 on relie dizaine et unité par « y » (treinta y uno, cuarenta y cinco).'
          ],
          table: {
            headers: ['0 à 10', '11 à 20', 'Dizaines (20 à 90)', 'Centaines (100 à 1000)'],
            rows: [
              ['0 cero, 1 uno, 2 dos', '11 once, 12 doce', '20 veinte, 30 treinta', '100 cien / ciento uno'],
              ['3 tres, 4 cuatro, 5 cinco', '13 trece, 14 catorce', '40 cuarenta, 50 cincuenta', '200 doscientos, 300 trescientos'],
              ['6 seis, 7 siete, 8 ocho', '15 quince, 16 dieciséis', '60 sesenta, 70 setenta', '500 quinientos (irrégulier !)'],
              ['9 nueve, 10 diez', '17 diecisiete... 20 veinte', '80 ochenta, 90 noventa', '700 setecientos, 900 novecientos, 1000 mil']
            ]
          }
        },
        {
          subtitle: 'B. Demander et dire l’heure',
          content: [
            '• Question : ¿Qué hora es? (Quelle heure est-il ?)',
            '• Pour 1h : Es la una (en punto). (Verbe au singulier !)',
            '• De 2h à 12h : Son las dos / Son las ocho... (Verbe au pluriel !)',
            '• Minutes : « y cuarto » (et quart), « y media » (et demie), « menos cuarto » (moins le quart). Exemple : 8h15 = Son las ocho y cuarto ; 9h45 = Son las diez menos cuarto.'
          ]
        }
      ]
    }
  ],
  vocabulary: [
    { word: 'Los días de la semana', definition: 'lunes, martes, miércoles, jueves, viernes, sábado, domingo (tous masculins : el lunes).' },
    { word: 'Los meses del año', definition: 'enero, febrero, marzo, abril, mayo, junio, julio, agosto, septiembre, octubre, noviembre, diciembre.' },
    { word: 'Encantado / Encantada', definition: 'Enchanté(e) — s’accorde selon le genre de la personne qui parle.' },
    { word: 'Tengo ... años', definition: 'J’ai ... ans (en espagnol on utilise le verbe TENER = avoir, comme en français).' }
  ],
  exercises: [
    {
      question:
        'Exercice 1 : Écrivez en toutes lettres en espagnol : a) 15, b) 24, c) 48, d) 500, e) 14h30, f) 1h15.',
      correction:
        'a) quince ; b) veinticuatro ; c) cuarenta y ocho ; d) quinientos ; e) Son las dos y media de la tarde ; f) Es la una y cuarto.'
    },
    {
      question:
        'Exercice 2 : Rédigez 4 phrases pour vous présenter en espagnol (prénom, âge, nationalité, ville).',
      correction:
        '¡Hola! Me llamo Aminata Ndiaye. Tengo trece años. Soy senegalesa y vivo en Saint-Louis. Estudio en el colegio en cuarto año (4ème).'
    }
  ],
  conclusion:
    'En maîtrisant les salutations, la présentation personnelle, les nombres et l’heure, vous possédez déjà les clés d’une première conversation authentique en espagnol.'
};

const LESSON_3_ESP_4EME: LessonContent = {
  id: 'esp-4eme-lecon-3',
  number: 'Leçon 3',
  title: 'EL GÉNERO, EL NÚMERO, LOS ARTÍCULOS Y LOS PRONOMBRES PERSONALES',
  subject: 'Espagnol',
  classLevel: '4ème',
  module: 'Chapitre II : Structures Nominales & Verbes de Base',
  level: '4ème (Initiation LV2)',
  readTime: '22 min',
  description:
    'Formation du féminin et du pluriel des noms et adjectifs, articles définis et indéfinis, contractions al/del, et système complet des pronoms personnels sujets (tú vs usted, vosotros vs ustedes).',
  introduction:
    'Pour construire des phrases grammaticalement justes en espagnol, il est indispensable de savoir accorder les articles, les noms et les adjectifs en genre (masculin/féminin) et en nombre (singulier/pluriel), ainsi que d’employer correctement les pronoms personnels sujets, notamment la différence de politesse propre au monde hispanique.',
  sections: [
    {
      title: 'I. GENRE, NOMBRE ET ARTICLES',
      subsections: [
        {
          subtitle: 'A. Masculin / Féminin et Pluriel',
          content: [
            '1. Le genre : En général, les mots terminés par -o sont masculins (el libro, el chico) et ceux terminés par -a sont féminins (la casa, la chica). Exceptions célèbres à retenir : el día (le jour), el mapa (la carte), el problema (le problème) sont masculins ; la mano (la main), la foto, la moto sont féminins.',
            '2. Le pluriel : Mot terminé par voyelle → + -s (el libro → los libros). Mot terminé par consonne → + -es (la ciudad → las ciudades ; el profesor → los profesores). Mot terminé par -z → -ces (el lápiz → los lápices).'
          ]
        },
        {
          subtitle: 'B. Les Articles Définis, Indéfinis et Contractions',
          content: [
            '• Définis : el (masc. sg.), la (fém. sg.), los (masc. pl.), las (fém. pl.). Exemple : el cuaderno / los cuadernos.',
            '• Indéfinis : un (masc. sg.), una (fém. sg.), unos (des, masc. pl.), unas (des, fém. pl.).',
            '• Les 2 contractions obligatoires : a + el = AL (Voy al colegio = Je vais au collège) ; de + el = DEL (El libro del alumno = Le livre de l’élève).'
          ]
        }
      ]
    },
    {
      title: 'II. LES PRONOMS PERSONNELS SUJETS',
      subsections: [
        {
          subtitle: 'A. Tableau complet et nuances tú / usted / vosotros / ustedes',
          content: [
            'En espagnol, comme les terminaisons verbales indiquent clairement la personne, le pronom sujet est souvent omis (on dit « Hablo español » plutôt que « Yo hablo español »), sauf pour insister ou lever une ambiguïté (él / ella / usted).'
          ],
          table: {
            headers: ['Personne', 'Pronom espagnol', 'Traduction & Emploi exact'],
            rows: [
              ['1ère sg.', 'yo', 'je'],
              ['2ème sg. familier', 'tú', 'tu (ami, camarade, famille)'],
              ['2ème sg. politesse', 'usted (Vd.)', 'vous de politesse (une seule personne : professeur, aîné) + verbe à la 3e sg. !'],
              ['3ème sg.', 'él / ella', 'il / elle'],
              ['1ère pl.', 'nosotros / nosotras', 'nous (masculin ou mixte / uniquement féminin)'],
              ['2ème pl. familier', 'vosotros / vosotras', 'vous (plusieurs amis en Espagne)'],
              ['2ème pl. politesse', 'ustedes (Vds.)', 'vous (plusieurs personnes avec respect ; utilisé pour tout pluriel en Am. Latine) + verbe à la 3e pl. !'],
              ['3ème pl.', 'ellos / ellas', 'ils / elles']
            ]
          }
        }
      ]
    }
  ],
  vocabulary: [
    { word: 'El lápiz / los lápices', definition: 'Le crayon / les crayons (z devient c devant es).' },
    { word: 'El colegio / el instituto', definition: 'Le collège / le lycée.' },
    { word: 'El bolígrafo / el cuaderno', definition: 'Le stylo / le cahier.' },
    { word: 'Usted / Ustedes', definition: 'Formes de vouvoiement singulier et pluriel (toujours avec la conjugaison de la 3ème personne).' }
  ],
  exercises: [
    {
      question:
        'Exercice 1 : Mettez au pluriel : a) el alumno inteligente, b) la luz azul, c) un profesor simpático, d) una ciudad grande.',
      correction:
        'a) los alumnos inteligentes ; b) las luces azules (z → c devant -es) ; c) unos profesores simpáticos ; d) unas ciudades grandes.'
    },
    {
      question:
        'Exercice 2 : Choisissez entre « tú » et « usted » : 1) Tu parles à ton meilleur ami Abdou. 2) Tu parles à ton professeur d’espagnol. 3) Tu parles au directeur du collège.',
      correction: '1) tú ; 2) usted ; 3) usted.'
    }
  ],
  conclusion:
    'Retenez bien que « usted » s’accorde grammaticalement à la 3ème personne du singulier et « ustedes » à la 3ème personne du pluriel, et n’oubliez jamais les contractions « al » et « del ».'
};

const LESSON_4_ESP_4EME: LessonContent = {
  id: 'esp-4eme-lecon-4',
  number: 'Leçon 4',
  title: 'LOS VERBOS FUNDAMENTALES : SER, ESTAR, TENER Y HAY',
  subject: 'Espagnol',
  classLevel: '4ème',
  module: 'Chapitre II : Structures Nominales & Verbes de Base',
  level: '4ème (Initiation LV2)',
  readTime: '26 min',
  description:
    'Conjugaison complète au présent de SER (être essentiel), ESTAR (être situé / état passager), TENER (avoir / âge / possession) et HAY (il y a) avec leurs emplois précis et contrastés.',
  introduction:
    'L’une des grandes particularités de la langue espagnole est de posséder deux verbes pour traduire le verbe français « être » : SER et ESTAR. Les confondre change complètement le sens d’une phrase ! Cette leçon présente la conjugaison et les règles précises d’emploi de SER, ESTAR, TENER et du verbe impersonnel HAY.',
  sections: [
    {
      title: 'I. CONJUGAISON AU PRÉSENT DE L’INDICATIF',
      subsections: [
        {
          subtitle: 'A. Tableaux de conjugaison de SER, ESTAR et TENER',
          content: [
            'Ces trois verbes sont irréguliers et doivent être connus par cœur dès la classe de 4ème :'
          ],
          table: {
            headers: ['Pronom', 'SER (être)', 'ESTAR (être)', 'TENER (avoir)'],
            rows: [
              ['yo', 'soy', 'estoy', 'tengo'],
              ['tú', 'eres', 'estás', 'tienes'],
              ['él / ella / usted', 'es', 'está', 'tiene'],
              ['nosotros / as', 'somos', 'estamos', 'tenemos'],
              ['vosotros / as', 'sois', 'estáis', 'tenéis'],
              ['ellos / ellas / ustedes', 'son', 'están', 'tienen']
            ]
          }
        }
      ]
    },
    {
      title: 'II. QUAND UTILISER SER VS ESTAR ? ET TENER VS HAY ?',
      subsections: [
        {
          subtitle: 'A. Règle claire entre SER et ESTAR',
          content: [
            '1. On emploie SER pour l’identité, l’essence et ce qui définit : nationalité (Soy senegalés), profession (Mi padre es médico), caractère/description durable (La clase es grande), matière (La mesa es de madera), heure et date (Son las diez ; Hoy es lunes).',
            '2. On emploie ESTAR pour la localisation géographique dans l’espace (Dakar está en Senegal ; El libro está en la mesa) et pour un état physique ou moral passager (Estoy cansado = Je suis fatigué ; Estamos contentos ; La puerta está abierta).'
          ]
        },
        {
          subtitle: 'B. TENER (avoir) et HAY (il y a)',
          content: [
            '• TENER exprime la possession (Tengo dos hermanos), l’âge (Tiene catorce años) et certaines sensations (tener hambre = avoir faim, tener sed = avoir soif, tener frío/calor = avoir froid/chaud).',
            '• HAY (du verbe haber) est invariable et signifie « il y a » au singulier comme au pluriel, toujours suivi d’un article indéfini, d’un nombre ou sans article : Hay un alumno en el patio ; Hay treinta sillas en el aula (et jamais *hay los...).'
          ]
        }
      ]
    }
  ],
  vocabulary: [
    { word: 'Estar cansado / contento / triste', definition: 'Être fatigué / content / triste (état passager → ESTAR).' },
    { word: 'Ser alto / inteligente / trabajador', definition: 'Être grand / intelligent / travailleur (caractéristique → SER).' },
    { word: 'Tener hambre / sed / sueño', definition: 'Avoir faim / soif / sommeil.' },
    { word: 'El aula / el patio', definition: 'La salle de classe / la cour de récréation.' }
  ],
  exercises: [
    {
      question:
        'Exercice 1 : Complétez avec SER ou ESTAR conjugué : a) Saint-Louis ___ en el norte de Senegal. b) Nosotros ___ alumnos de cuarto año. c) Hoy mamá ___ enferma. d) ¿De dónde ___ tú?',
      correction:
        'a) está (localisation géographique) ; b) somos (identité/statut) ; c) está (état de santé passager) ; d) eres (origine).'
    },
    {
      question:
        'Exercice 2 : Complétez avec TENER ou HAY : a) En mi mochila ___ cuatro libros. b) ¿Cuántos años ___ tu hermano? c) En el colegio ___ veinte aulas.',
      correction: 'a) hay (ou tengo si sujet yo, ici après « en mi mochila » → hay) ; b) tiene ; c) hay.'
    }
  ],
  conclusion:
    'Pour ne jamais confondre SER et ESTAR, retenez la formule mnémotechnique : SER = Identité & Définition (Qui ? Quoi ? De quoi ?) ; ESTAR = Lieu & État momentané (Où ? Comment ?).'
};

const LESSON_5_ESP_4EME: LessonContent = {
  id: 'esp-4eme-lecon-5',
  number: 'Leçon 5',
  title: 'EL PRESENTE DE INDICATIVO : VERBOS REGULARES Y VERBOS CON DIPTONGO',
  subject: 'Espagnol',
  classLevel: '4ème',
  module: 'Chapitre III : Conjugaison & Vie Quotidienne',
  level: '4ème (Initiation LV2)',
  readTime: '28 min',
  description:
    'Les 3 groupes de verbes espagnols (-AR, -ER, -IR) au présent de l’indicatif, la règle du « soulier » pour les verbes à diphtongue (e→ie, o→ue, u→ue) et les verbes à affaiblissement (e→i).',
  introduction:
    'En espagnol, tous les infinitifs se terminent par -AR (1er groupe, ex: hablar), -ER (2ème groupe, ex: comer) ou -IR (3ème groupe, ex: vivir). Savoir conjuguer ces trois groupes au présent de l’indicatif et maîtriser le mécanisme des verbes à diphtongue permet d’exprimer toutes les actions du quotidien.',
  sections: [
    {
      title: 'I. LES 3 GROUPES RÉGULIERS AU PRÉSENT DE L’INDICATIF',
      subsections: [
        {
          subtitle: 'A. Terminaisons régulières : HABLAR, COMER, VIVIR',
          content: [
            'Pour conjuguer un verbe régulier au présent, on supprime la terminaison de l’infinitif (-ar, -er, -ir) pour obtenir le radical, puis on ajoute les terminaisons suivantes :'
          ],
          table: {
            headers: ['Pronom', '1er groupe (-AR) : HABLAR', '2ème groupe (-ER) : COMER', '3ème groupe (-IR) : VIVIR'],
            rows: [
              ['yo', 'habl-o', 'com-o', 'viv-o'],
              ['tú', 'habl-as', 'com-es', 'viv-es'],
              ['él / ella / usted', 'habl-a', 'com-e', 'viv-e'],
              ['nosotros / as', 'habl-amos', 'com-emos', 'viv-imos'],
              ['vosotros / as', 'habl-áis', 'com-éis', 'viv-ís'],
              ['ellos / ellas / ustedes', 'habl-an', 'com-en', 'viv-en']
            ]
          }
        }
      ]
    },
    {
      title: 'II. VERBES À DIPHTONGUE ET VERBES À AFFAIBLISSEMENT (LA RÈGLE DU SOULIER)',
      subsections: [
        {
          subtitle: 'A. La règle d’or : nosotros et vosotros ne changent JAMAIS !',
          content: [
            'Dans un verbe à diphtongue ou à affaiblissement, la voyelle du radical se transforme aux 1ère, 2ème, 3ème personnes du singulier et à la 3ème du pluriel (les formes qui forment un « soulier » dans le tableau), mais reste INTACTE à nosotros et vosotros.',
            '1. Diphtongue E → IE : pensar (penser → pienso, piensas, piensa, pensamos, pensáis, piensan), querer (vouloir → quiero...), empezar (commencer → empiezo...), entender (comprendre → entiendo...).',
            '2. Diphtongue O → UE (et U → UE) : poder (pouvoir → puedo, puedes, puede, podemos, podéis, pueden), dormir (dormir → duermo...), volver (revenir → vuelvo...), jugar (jouer → juego, juegas, juega, jugamos, jugáis, juegan).',
            '3. Affaiblissement E → I (verbes en -IR uniquement) : pedir (demander → pido, pides, pide, pedimos, pedís, piden), repetir (répéter → repito...), servir (servir → sirvo...).'
          ]
        }
      ]
    }
  ],
  vocabulary: [
    { word: 'Hablar / Escuchar / Leer / Escribir', definition: 'Parler / Écouter / Lire / Écrire.' },
    { word: 'Querer (e→ie) / Poder (o→ue)', definition: 'Vouloir, aimer / Pouvoir.' },
    { word: 'Jugar al fútbol (u→ue)', definition: 'Jouer au football.' },
    { word: 'Pedir ayuda (e→i)', definition: 'Demander de l’aide.' }
  ],
  exercises: [
    {
      question:
        'Exercice 1 : Conjuguez au présent : a) Yo (hablar) ___ español con mi amiga. b) Nosotros (comer) ___ arroz con pescado (ceebu jën). c) Ellos (vivir) ___ en Ziguinchor. d) Tú (escribir) ___ una carta.',
      correction: 'a) hablo ; b) comemos ; c) viven ; d) escribes.'
    },
    {
      question:
        'Exercice 2 : Conjuguez ces verbes à diphtongue / affaiblissement : a) Yo (querer) ___ aprender. b) Nosotros (poder) ___ salir ahora. c) Los niños (jugar) ___ en el patio. d) Ella (pedir) ___ un libro.',
      correction:
        'a) quiero ; b) podemos (pas de diphtongue à nosotros !) ; c) juegan ; d) pide.'
    }
  ],
  conclusion:
    'La règle du soulier (1, 2, 3, 6 diphtonguent ; nosotros et vosotros restent réguliers) est l’une des clés les plus rentables de toute la conjugaison espagnole.'
};

const LESSON_6_ESP_4EME: LessonContent = {
  id: 'esp-4eme-lecon-6',
  number: 'Leçon 6',
  title: 'LA FAMILIA, LA ESCUELA Y EL VERBO GUSTAR (FAMILLE, ÉCOLE & EXPRESSION DES GOÛTS)',
  subject: 'Espagnol',
  classLevel: '4ème',
  module: 'Chapitre III : Conjugaison & Vie Quotidienne',
  level: '4ème (Initiation LV2)',
  readTime: '24 min',
  description:
    'Lexique de la famille, des pièces de la maison, des matières scolaires, et fonctionnement grammatical particulier du verbe GUSTAR (aimer / plaire à) + rédaction complète de 4ème.',
  introduction:
    'Pour parler de sa vie de collégien(ne), il faut connaître le vocabulaire de la famille, de la maison et de l’école, et savoir dire ce que l’on aime ou n’aime pas. En espagnol, le verbe GUSTAR obéit à une construction inversée (comme « plaire à » en français) qu’il est essentiel de maîtriser parfaitement.',
  sections: [
    {
      title: 'I. VOCABULAIRE DE LA FAMILLE ET DU COLLÈGE',
      subsections: [
        {
          subtitle: 'A. La famille et la vie scolaire',
          content: [
            'Apprenez par cœur les noms de parenté et les matières scolaires utiles pour vos rédactions :'
          ],
          table: {
            headers: ['La Familia', 'Traduction', 'La Escuela y Las Asignaturas', 'Traduction'],
            rows: [
              ['los padres / el padre / la madre', 'les parents / le père / la mère', 'el profesor / el alumno', 'le professeur / l’élève'],
              ['el hermano / la hermana', 'le frère / la sœur', 'las matemáticas / las ciencias', 'les mathématiques / les sciences'],
              ['el abuelo / la abuela', 'le grand-père / la grand-mère', 'el francés / el inglés / el español', 'le français / l’anglais / l’espagnol'],
              ['el tío / la tía / el primo', 'l’oncle / la tante / le cousin', 'la historia y la geografía', 'l’histoire et la géographie'],
              ['el hijo / la hija', 'le fils / la fille', 'el horario / los deberes', 'l’emploi du temps / les devoirs']
            ]
          }
        }
      ]
    },
    {
      title: 'II. EXPRIMER SES GOÛTS AVEC GUSTAR ET ENCANTAR',
      subsections: [
        {
          subtitle: 'A. Mécanisme : « A mí me gusta... / A mí me gustan... »',
          content: [
            'En espagnol, GUSTAR ne se conjugue pas comme « aimer », mais comme « plaire à ». Ce qui plaît devient le sujet du verbe :',
            '1. Construction : (A mí) me / (A ti) te / (A él-ella-usted) le / (A nosotros) nos / (A vosotros) os / (A ellos-ustedes) les + GUSTA (singulier ou infinitif) ou GUSTAN (pluriel).',
            '2. Singulier ou verbe à l’infinitif → GUSTA : Me gusta el español (J’aime l’espagnol) ; Nos gusta estudiar juntos (Nous aimons étudier ensemble).',
            '3. Nom au pluriel → GUSTAN : Me gustan las matemáticas (J’aime les mathématiques) ; ¿Te gustan los deportes? (Aimes-tu les sports ?).',
            '4. Forme négative : On place simplement « NO » devant le pronom : No me gusta la lluvia (Je n’aime pas la pluie).'
          ]
        }
      ]
    }
  ],
  vocabulary: [
    { word: 'Encantar', definition: 'Adorer (fonctionne exactement comme gustar : Me encanta la música).' },
    { word: 'Mucho / Un poco / Nada', definition: 'Beaucoup / Un peu / Pas du tout (No me gusta nada).' },
    { word: 'Mi / Mis, Tu / Tus, Su / Sus', definition: 'Adjectifs possessifs : mon/mes, ton/tes, son/ses.' },
    { word: 'También / Tampoco', definition: 'Moi aussi (A mí también) / Moi non plus (A mí tampoco).' }
  ],
  exercises: [
    {
      question:
        'Exercice 1 : Complétez avec GUSTA ou GUSTAN et le bon pronom (me, te, le, nos, les) : a) A mí ___ ___ mucho la música africana. b) A mis hermanos ___ ___ los videojuegos. c) ¿A ti ___ ___ estudiar la historia? d) A nosotros no ___ ___ los exámenes difíciles.',
      correction:
        'a) me gusta (singulier) ; b) les gustan (pluriel : los videojuegos) ; c) te gusta (verbe à l’infinitif) ; d) nos gustan (pluriel : los exámenes).'
    },
    {
      question:
        'Exercice 2 (Expression écrite guidée) : Rédigez un paragraphe de 6 à 8 lignes présentant votre famille, votre collège et vos matières préférées.',
      correction:
        'Ejemplo modelo : Hola, me llamo Mariama Fall y tengo catorce años. Vivo en Kaolack con mi familia. Somos cinco personas en casa : mis padres, mis dos hermanos y yo. Mi padre es comerciante y mi madre es enfermera. Estudio en un colegio público muy grande. Me gustan mucho el español y las ciencias naturales, pero no me gustan nada las matemáticas. Por la tarde, hago mis deberes y escucho música.'
    }
  ],
  conclusion:
    'Avec la maîtrise des présentations, de SER/ESTAR/TENER/HAY, du présent régulier et à diphtongue et du verbe GUSTAR, vous avez accompli avec succès l’intégralité du socle grammatical de la classe de 4ème !'
};

// =========================================================================
// PARTIE B : CLASSE DE 3ÈME (NIVEAU A2 — CONSOLIDATION & PRÉPARATION BFEM)
// =========================================================================

const LESSON_1_ESP_3EME: LessonContent = {
  id: 'esp-3eme-lecon-1',
  number: 'Leçon 1',
  title: 'EL GERUNDIO (ESTAR + GERUNDIO), EL FUTURO PRÓXIMO Y EL FUTURO SIMPLE',
  subject: 'Espagnol',
  classLevel: '3ème',
  module: 'Chapitre I : Actions en Cours & Expression du Futur',
  level: '3ème (Préparation BFEM)',
  readTime: '25 min',
  description:
    'Exprimer l’action en train de se dérouler avec ESTAR + Gérondif, le futur proche avec IR A + infinitif, et le futur simple de l’indicatif (verbes réguliers et les 12 irréguliers majeurs du BFEM).',
  introduction:
    'En classe de 3ème (année du BFEM), l’élève consolide la maîtrise des temps verbaux pour décrire une scène vivante (action en train de se faire) et formuler des projets ou prévisions dans l’avenir. Cette leçon rassemble toutes les règles du gérondif, du futur proche et du futur simple.',
  sections: [
    {
      title: 'I. L’ACTION EN COURS : ESTAR + GERUNDIO',
      subsections: [
        {
          subtitle: 'A. Formation régulière et irrégulière du gérondif',
          content: [
            'Pour exprimer une action en train de se dérouler maintenant (équivalent de « être en train de »), on emploie : ESTAR conjugué + Gérondif invariable :',
            '• Verbes en -AR → radical + -ando (hablar → hablando ; estudiar → estudiando).',
            '• Verbes en -ER / -IR → radical + -iendo (comer → comiendo ; vivir → viviendo).',
            '• Gérondifs irréguliers fréquents : leer → leyendo, oír → oyendo, dormir → durmiendo, pedir → pidiendo, decir → diciendo, venir → viniendo, ir → yendo.',
            '• Exemple : En este momento, los alumnos de tercero están preparando el examen del BFEM.'
          ]
        }
      ]
    },
    {
      title: 'II. EXPRIMER LE FUTUR : FUTUR PROCHE ET FUTUR SIMPLE',
      subsections: [
        {
          subtitle: 'A. Le Futur Proche : IR A + Infinitif',
          content: [
            'On conjugue le verbe IR (aller : voy, vas, va, vamos, vais, van) + a + infinitif. Exemple : Esta tarde voy a repasar mi lección de español (Cet après-midi, je vais réviser ma leçon d’espagnol).'
          ]
        },
        {
          subtitle: 'B. Le Futur Simple de l’Indicatif (Réguliers et Irréguliers)',
          content: [
            'Grande facilité du futur simple espagnol : les terminaisons sont IDENTIQUES pour les 3 groupes (-AR, -ER, -IR) et s’ajoutent directement à l’INFINITIF COMPLET : -é, -ás, -á, -emos, -éis, -án (ex: hablaré, comerás, vivirá).',
            'Attention aux 12 radicaux irréguliers essentiels pour le BFEM :'
          ],
          table: {
            headers: ['Infinitif', 'Radical futur', 'Exemple (1ère pers. sg.)', 'Traduction'],
            rows: [
              ['tener / poner / venir / salir / valer', 'tendr- / pondr- / vendr- / saldr- / valdr-', 'tendré, saldré', 'j’aurai, je sortirai'],
              ['poder / saber / caber / haber', 'podr- / sabr- / cabr- / habr-', 'podré, sabré, habrá', 'je pourrai, je saurai, il y aura'],
              ['hacer / decir / querer', 'har- / dir- / querr-', 'haré, diré, querré', 'je ferai, je dirai, je voudrai']
            ]
          }
        }
      ]
    }
  ],
  vocabulary: [
    { word: 'Ahora mismo / En este momento', definition: 'En ce moment même (déclencheur de estar + gérondif).' },
    { word: 'Mañana / El año próximo / Dentro de dos días', definition: 'Demain / L’année prochaine / Dans deux jours (marqueurs du futur).' },
    { word: 'El porvenir / El futuro', definition: 'L’avenir / Le futur.' }
  ],
  exercises: [
    {
      question:
        'Exercice 1 : Mettez au gérondif (estar + gerundio) : a) Ahora yo (leer) ___ un libro interesante. b) ¿Qué (hacer, tú) ___? c) Los niños (dormir) ___ en la habitación.',
      correction: 'a) estoy leyendo ; b) estás haciendo ; c) están durmiendo.'
    },
    {
      question:
        'Exercice 2 : Mettez au futur simple : a) El año que viene nosotros (tener) ___ éxito en el instituto. b) Mañana ellos (hacer) ___ un viaje a Gorée. c) Tú (poder) ___ hablar español muy bien.',
      correction: 'a) tendremos ; b) harán ; c) podrás.'
    }
  ],
  conclusion:
    'En distinguant l’action présente en cours (estar + gérondif), l’intention immédiate (ir a + inf.) et la projection future (futur simple avec ses 12 irréguliers), vous structurez solidement vos récits au BFEM.'
};

const LESSON_2_ESP_3EME: LessonContent = {
  id: 'esp-3eme-lecon-2',
  number: 'Leçon 2',
  title: 'LA OBLIGACIÓN (TENER QUE / HAY QUE), LA COMPARACIÓN Y EL SUPERLATIVO',
  subject: 'Espagnol',
  classLevel: '3ème',
  module: 'Chapitre I : Actions en Cours & Expression du Futur',
  level: '3ème (Préparation BFEM)',
  readTime: '22 min',
  description:
    'Exprimer l’obligation personnelle (tener que, deber) et impersonnelle (hay que), maîtriser les comparatifs de supériorité, d’égalité et d’infériorité ainsi que les superlatifs relatifs et absolus (-ísimo).',
  introduction:
    'Dans l’épreuve de compétence linguistique et d’essai du BFEM, il est fréquemment demandé aux candidats d’exprimer ce qu’il faut faire pour résoudre un problème de société (environnement, éducation, santé) et de comparer des situations. Cette leçon détaille les outils exacts de l’obligation et de la comparaison.',
  sections: [
    {
      title: 'I. L’OBLIGATION PERSONNELLE ET IMPERSONNELLE',
      subsections: [
        {
          subtitle: 'A. Choisir entre HAY QUE, TENER QUE et DEBER',
          content: [
            '1. Obligation impersonnelle (« Il faut... » pour tout le monde) : HAY QUE + Infinitif (toujours invariable au présent : hay que). Exemple : Hay que proteger el medio ambiente (Il faut protéger l’environnement).',
            '2. Obligation personnelle (« Devoir / Avoir à... » pour un sujet précis) : TENER QUE + Infinitif (le plus courant) ou DEBER + Infinitif (devoir moral). Exemples : Tenemos que estudiar todos los días ; Debéis respetar a los mayores.'
          ]
        }
      ]
    },
    {
      title: 'II. LES COMPARATIFS ET LES SUPERLATIFS',
      subsections: [
        {
          subtitle: 'A. Comparatifs réguliers et irréguliers',
          content: [
            '• Supériorité : más + adjectif/adverbe/nom + que (Dakar es más grande que Saint-Louis).',
            '• Infériorité : menos + adjectif/adverbe/nom + que.',
            '• Égalité : tan + adjectif/adverbe + como (aussi... que) ; tanto/a/os/as + nom + como (autant de... que). Attention à l’accord de tanto avec le nom !',
            '• 4 Comparatifs irréguliers indispensables : bueno → mejor (meilleur), malo → peor (pire), grande → mayor (plus âgé / supérieur), pequeño → menor (plus jeune / moindre).'
          ]
        },
        {
          subtitle: 'B. Le Superlatif relatif et absolu',
          content: [
            '• Relatif : el/la/los/las + más (ou menos) + adjectif + de (Touba es una de las ciudades más pobladas de Senegal). Notez l’emploi de « de » et non « en » après un superlatif !',
            '• Absolu (« très ... ») : muy + adjectif OU adjectif + -ísimo/a/os/as (grandísimo, rapidísimo, riquísimo [c → qu], larguísimo [g → gu]).'
          ]
        }
      ]
    }
  ],
  vocabulary: [
    { word: 'Hay que + infinitivo', definition: 'Il faut + infinitif (règle générale impersonnelle).' },
    { word: 'Tener que + infinitivo', definition: 'Devoir / Avoir l’obligation de (sujet personnel).' },
    { word: 'Tan ... como / Tanto ... como', definition: 'Aussi ... que (adjectif) / Autant de ... que (nom).' },
    { word: 'Mejor / Peor', definition: 'Meilleur / Pire (ne jamais dire *más bueno ou *más malo).' }
  ],
  exercises: [
    {
      question:
        'Exercice 1 : Traduisez en espagnol : a) Il faut planter des arbres pour lutter contre la désertification. b) Les élèves doivent arriver à l’heure.',
      correction:
        'a) Hay que plantar árboles para luchar contra la desertificación.\nb) Los alumnos tienen que (ou deben) llegar a tiempo.'
    },
    {
      question:
        'Exercice 2 : Complétez avec les comparatifs corrects : a) El tren es ___ rápido ___ el autobús. b) En este colegio hay ___ chicas ___ chicos (égalité). c) Tu trabajo es ___ (meilleur) que el mío.',
      correction:
        'a) más rápido que ; b) tantas chicas como chicos (accord féminin pluriel avec chicas) ; c) mejor.'
    }
  ],
  conclusion:
    'Retenez particulièrement le piège classique du BFEM : « tan » devant un adjectif mais « tanto/a/os/as » devant un nom, et l’emploi obligatoire de « de » après un superlatif relatif.'
};

const LESSON_3_ESP_3EME: LessonContent = {
  id: 'esp-3eme-lecon-3',
  number: 'Leçon 3',
  title: 'EL PRETÉRITO PERFECTO COMPUESTO (LE PASSÉ COMPOSÉ ESPAGNOL)',
  subject: 'Espagnol',
  classLevel: '3ème',
  module: 'Chapitre II : Les Temps du Passé',
  level: '3ème (Préparation BFEM)',
  readTime: '24 min',
  description:
    'Formation unique avec l’auxiliaire HABER + participe passé invariable, liste des 10 participes passés irréguliers majeurs, et marqueurs temporels du passé proche (hoy, esta semana, ya, todavía no).',
  introduction:
    'Pour raconter un événement qui vient de se passer ou qui garde un lien direct avec le présent (aujourd’hui, cette semaine, cette année, déjà, pas encore), l’espagnol utilise le Pretérito Perfecto Compuesto. Contrairement au français, il se construit avec un seul et unique auxiliaire : HABER.',
  sections: [
    {
      title: 'I. FORMATION DU PASSÉ COMPOSÉ ESPAGNOL',
      subsections: [
        {
          subtitle: 'A. Règle d’or : Auxiliaire HABER uniquement + Participe Passé INVARIABLE',
          content: [
            '1. Conjugaison de l’auxiliaire HABER au présent : he, has, ha, hemos, habéis, han.',
            '2. Formation du participe passé régulier : verbes en -AR → -ado (hablado) ; verbes en -ER/-IR → -ido (comido, vivido).',
            '3. Deux différences capitales avec le français : L’auxiliaire « être » (ser) ne s’utilise JAMAIS au passé composé (on dit : He ido al mercado, He llegado tarde), et le participe passé ne s’accorde JAMAIS ni en genre ni en nombre (Ella ha salido ; Nosotros hemos comido).',
            '4. Ne jamais séparer l’auxiliaire du participe passé par un adverbe : Ya he terminado (et non *he ya terminado).'
          ]
        },
        {
          subtitle: 'B. Les 10 Participes Passés Irréguliers indispensables au BFEM',
          content: [
            'Voici les participes passés irréguliers les plus testés aux examens :'
          ],
          table: {
            headers: ['Infinitif', 'Participe Passé Irrégulier', 'Traduction', 'Exemple complet'],
            rows: [
              ['abrir / cubrir', 'abierto / cubierto', 'ouvert / couvert', '¿Has abierto la ventana?'],
              ['decir / hacer', 'dicho / hecho', 'dit / fait', 'No hemos hecho los ejercicios todavía.'],
              ['escribir / describir', 'escrito / descrito', 'écrit / décrit', 'Mariama ha escrito una carta.'],
              ['morir / volver', 'muerto / vuelto', 'mort / revenu', 'Mis tíos han vuelto de Ziguinchor.'],
              ['poner / ver / romper', 'puesto / visto / roto', 'mis / vu / cassé', 'Hemos visto la película ; se ha roto.']
            ]
          }
        }
      ]
    },
    {
      title: 'II. QUAND EMPLOYER LE PASSÉ COMPOSÉ ?',
      subsections: [
        {
          subtitle: 'A. Les marqueurs temporels reliés au présent',
          content: [
            '• Hoy (aujourd’hui), esta mañana (ce matin), esta semana (cette semaine), este mes, este año.',
            '• Ya (déjà), todavía no (pas encore), nunca (jamais), alguna vez (déjà / une fois dans sa vie), últimamente (récemment).'
          ]
        }
      ]
    }
  ],
  vocabulary: [
    { word: 'Hoy / Esta semana / Este año', definition: 'Aujourd’hui / Cette semaine / Cette année (temps non encore écoulé).' },
    { word: 'Ya / Todavía no', definition: 'Déjà / Pas encore.' },
    { word: 'Alguna vez / Nunca', definition: 'Une fois / Jamais (dans l’expérience vécue jusqu’à maintenant).' }
  ],
  exercises: [
    {
      question:
        'Exercice 1 : Conjuguez au Pretérito Perfecto Compuesto : a) Hoy nosotros (ver) ___ a nuestro profesor. b) ¿Ya (escribir, tú) ___ la redacción? c) Ellas (llegar) ___ temprano esta mañana. d) Yo no (hacer) ___ nada malo.',
      correction:
        'a) hemos visto ; b) has escrito ; c) han llegado (invariable, pas de -s ni de -a !) ; d) he hecho.'
    }
  ],
  conclusion:
    'Souvenez-vous des deux règles absolues : toujours HABER (jamais ser/estar) et participe passé toujours invariable en -o.'
};

const LESSON_4_ESP_3EME: LessonContent = {
  id: 'esp-3eme-lecon-4',
  number: 'Leçon 4',
  title: 'EL PRETÉRITO INDEFINIDO Y EL PRETÉRITO IMPERFECTO (PASSÉ SIMPLE & IMPARFAIT)',
  subject: 'Espagnol',
  classLevel: '3ème',
  module: 'Chapitre II : Les Temps du Passé',
  level: '3ème (Préparation BFEM)',
  readTime: '30 min',
  description:
    'Conjugaison du passé simple espagnol (réguliers et grands irréguliers : ser/ir, tener, estar, hacer, decir, poder, venir), conjugaison de l’imparfait (et ses 3 seuls irréguliers !), et distinction dans un récit du BFEM.',
  introduction:
    'En espagnol, lorsque l’événement est totalement révolu dans le passé (ayer, el año pasado, en 1960), on n’utilise pas le passé composé, mais le Passé Simple (Pretérito Indefinido), combiné avec l’Imparfait (Pretérito Imperfecto) pour les descriptions et les habitudes passées. C’est le point de grammaire central du BFEM.',
  sections: [
    {
      title: 'I. EL PRETÉRITO INDEFINIDO (LE PASSÉ SIMPLE)',
      subsections: [
        {
          subtitle: 'A. Verbes réguliers (-AR vs -ER / -IR)',
          content: [
            '• 1er groupe (-AR), ex: hablar → hablé, hablaste, habló, hablamos, hablasteis, hablaron.',
            '• 2e et 3e groupes (-ER / -IR), ex: comer / vivir → comí, comiste, comió, comimos, comisteis, comieron. Attention à l’accent écrit à la 1ère et à la 3ème personne du singulier !'
          ]
        },
        {
          subtitle: 'B. Les grands irréguliers du Pretérito Indefinido',
          content: [
            'Les irréguliers forts prennent tous les mêmes terminaisons sans accent écrit (-e, -iste, -o, -imos, -isteis, -ieron / -eron) sur un radical spécial :'
          ],
          table: {
            headers: ['Verbe', 'Radical irrégulier', 'Conjugaison complète au Passé Simple'],
            rows: [
              ['ser (être) & ir (aller)', 'fu- (identiques !)', 'fui, fuiste, fue, fuimos, fuisteis, fueron'],
              ['tener / estar / andar', 'tuv- / estuv- / anduv-', 'tuve, tuviste, tuvo, tuvimos, tuvisteis, tuvieron'],
              ['hacer / poder / poner / saber', 'hic- (hizo) / pud- / pus- / sup-', 'hice, hiciste, hizo, hicimos, hicisteis, hicieron'],
              ['venir / querer', 'vin- / quis-', 'vine, viniste, vino, vinimos, vinisteis, vinieron'],
              ['decir / traer', 'dij- / traj- (+ -eron)', 'dije, dijiste, dijo, dijimos, dijisteis, dijeron']
            ]
          }
        }
      ]
    },
    {
      title: 'II. EL PRETÉRITO IMPERFECTO (L’IMPARFAIT) ET SA DISTINCTION',
      subsections: [
        {
          subtitle: 'A. Conjugaison régulière et les 3 SEULS irréguliers de toute la langue !',
          content: [
            '• Verbes en -AR (hablar) : hablaba, hablabas, hablaba, hablábamos, hablabais, hablaban.',
            '• Verbes en -ER/-IR (comer/vivir) : comía, comías, comía, comíamos, comíais, comían.',
            '• Les 3 seuls irréguliers de l’imparfait en espagnol : SER (era, eras, era, éramos, erais, eran), IR (iba, ibas, iba, íbamos, ibais, iban), VER (veía, veías, veía, veíamos, veíais, veían).',
            '• Emploi contrasté : L’imparfait décrit le décor, l’âge, la météo ou les habitudes répétées (Cuando era pequeño, jugaba todos los días), tandis que le passé simple exprime l’action ponctuelle qui fait avancer l’histoire (Ayer visité la isla de Gorée).'
          ]
        }
      ]
    }
  ],
  vocabulary: [
    { word: 'Ayer / Anteayer / Anoche', definition: 'Hier / Avant-hier / Hier soir (marqueurs du Passé Simple).' },
    { word: 'El mes pasado / Hace dos años', definition: 'Le mois dernier / Il y a deux ans (Passé Simple).' },
    { word: 'Antes / Todos los días / Mientras', definition: 'Autrefois / Tous les jours / Pendant que (marqueurs de l’Imparfait).' }
  ],
  exercises: [
    {
      question:
        'Exercice 1 : Conjuguez au Pretérito Indefinido (Passé simple) : a) Ayer yo (ir) ___ al mercado con mi madre. b) En 1960 Senegal (obtener → obtuvo) su independencia y Léopold Sédar Senghor (ser) ___ el primer presidente. c) Ellos no (poder) ___ venir ayer.',
      correction: 'a) fui ; b) fue ; c) pudieron.'
    },
    {
      question:
        'Exercice 2 : Choisissez entre Passé Simple et Imparfait : Cuando nosotros (ser) ___ pequeños, siempre (ir) ___ al pueblo en agosto, pero el año pasado (quedarse) ___ en Dakar.',
      correction:
        'éramos (description/état durable dans le passé), íbamos (habitude), nos quedamos (événement ponctuel daté « el año pasado »).'
    }
  ],
  conclusion:
    'Dès qu’un événement est situé dans un passé achevé (ayer, la semana pasada, en 2020), réflexe immédiat : Pretérito Indefinido ! Pour les habitudes et descriptions passées, utilisez l’Imparfait.'
};

const LESSON_5_ESP_3EME: LessonContent = {
  id: 'esp-3eme-lecon-5',
  number: 'Leçon 5',
  title: 'EL MUNDO HISPÁNICO : ESPAÑA, AMÉRICA LATINA Y LA CULTURA',
  subject: 'Espagnol',
  classLevel: '3ème',
  module: 'Chapitre III : Civilisation Hispanique & Méthodologie BFEM',
  level: '3ème (Préparation BFEM)',
  readTime: '22 min',
  description:
    'Géographie culturelle de l’Espagne (communautés autonomes, langues co-officielles) et de l’Amérique Latine (Mexique, Argentine, Pérou, Colombie, Cuba), traditions et points communs avec la culture sénégalaise.',
  introduction:
    'Apprendre l’espagnol au Sénégal, ce n’est pas seulement maîtriser la grammaire : c’est découvrir un monde immense s’étendant sur quatre continents (Europe, Amériques, et même Afrique avec la Guinée Équatoriale). Cette leçon de civilisation donne les repères culturels et le vocabulaire indispensables pour comprendre les textes du BFEM.',
  sections: [
    {
      title: 'I. L’ESPAGNE : DIVERSITÉ GÉOGRAPHIQUE ET CULTURELLE',
      subsections: [
        {
          subtitle: 'A. Repères géographiques et traditions espagnoles',
          content: [
            'L’Espagne (capitale Madrid) occupe la majeure partie de la péninsule Ibérique. C’est une monarchie parlementaire divisée en 17 Communautés Autonomes (Andalucía, Cataluña, País Vasco, Galicia...). En plus du castillan (espagnol officiel), on y parle d’autres langues régionales comme le catalan, le basque et le galicien.',
            'Traditions célèbres : Le flamenco en Andalousie, le Camino de Santiago, la gastronomie méditerranéenne (la paella, la tortilla de patatas, el gazpacho) et le rythme de vie convivial (la sobremesa, la tertulia).'
          ]
        }
      ]
    },
    {
      title: 'II. L’AMÉRIQUE LATINE ET L’HÉRITAGE AFRICAIN',
      subsections: [
        {
          subtitle: 'A. Les 19 pays hispanophones d’Amérique et les liens avec l’Afrique',
          content: [
            'Du Mexique jusqu’à l’Argentine et au Chili, en passant par les Caraïbes (Cuba, République Dominicaine, Porto Rico) et les Andes (Pérou, Colombie, Bolivie), l’espagnol est parlé par plus de 400 millions de Latino-Américains.',
            'Le métissage culturel (mestizaje) : La culture latino-américaine est née de la rencontre entre les peuples autochtones (Mayas, Aztèques, Incas), les Européens et les millions d’Africains déportés lors de la traite atlantique. Cette racine africaine vit aujourd’hui dans la musique (salsa, cumbia, rumba cubana), la danse et la solidarité communautaire proche de la Teranga sénégalaise.'
          ]
        }
      ]
    }
  ],
  vocabulary: [
    { word: 'El mestizaje cultural', definition: 'Le métissage culturel entre peuples autochtones, africains et européens.' },
    { word: 'Las costumbres / Las tradiciones', definition: 'Les coutumes / Les traditions.' },
    { word: 'La convivencia / La hospitalidad', definition: 'Le vivre-ensemble / L’hospitalité (la Teranga).' },
    { word: 'Hispanohablante', definition: 'Hispanophone (qui parle espagnol).' }
  ],
  exercises: [
    {
      question:
        'Exercice 1 (Questions de civilisation BFEM) : 1) Citez trois pays hispanophones d’Amérique Latine et leurs capitales. 2) Quel est le lien culturel historique entre l’Afrique de l’Ouest et des pays comme Cuba ou la Colombie ?',
      correction:
        '1) México (Ciudad de México), Argentina (Buenos Aires), Perú (Lima), Colombia (Bogotá), Cuba (La Habana).\n2) L’héritage afro-descendant issu de l’histoire atlantique, très visible dans la musique (salsa, rumba), la gastronomie et les traditions.'
    }
  ],
  conclusion:
    'Connaître la diversité du monde hispanique et son héritage africain enrichit vos commentaires de texte et vos rédactions au BFEM.'
};

const LESSON_6_ESP_3EME: LessonContent = {
  id: 'esp-3eme-lecon-6',
  number: 'Leçon 6',
  title: 'METODOLOGÍA DEL EXAMEN BFEM Y SUJETO TIPO CORREGIDO',
  subject: 'Espagnol',
  classLevel: '3ème',
  module: 'Chapitre III : Civilisation Hispanique & Méthodologie BFEM',
  level: '3ème (Préparation BFEM)',
  readTime: '28 min',
  description:
    'Structure officielle de l’épreuve d’Espagnol au BFEM au Sénégal : Compréhension de texte, Compétence linguistique (grammaire et vocabulaire), Essai/Rédaction guidée, et sujet complet corrigé.',
  introduction:
    'Réussir l’épreuve d’Espagnol au BFEM repose autant sur les connaissances de grammaire et de vocabulaire que sur la méthode d’examen. Cette leçon finale présente point par point la structure officielle de l’épreuve au Sénégal, suivie d’un sujet type entièrement corrigé.',
  sections: [
    {
      title: 'I. ARCHITECTURE DE L’ÉPREUVE D’ESPAGNOL AU BFEM',
      subsections: [
        {
          subtitle: 'A. Les trois parties évaluées et comment éviter les fautes',
          content: [
            '1. Comprensión del texto (Compréhension — 6 à 8 points) : Réponses Vrai/Faux (Verdadero / Falso) avec justification obligatoire citée entre guillemets du texte, questions ouvertes (reformuler avec ses propres mots sans recopier aveuglément) et recherche de synonymes/antonymes.',
            '2. Competencia lingüística (Langue — 6 à 7 points) : Conjugaison aux temps du programme (présent, passé composé, passé simple, imparfait, futur), transformation au pluriel ou négatif, emploi de ser/estar, por/para, gustar ou prépositions.',
            '3. Expresión escrita / Ensayo (Rédaction — 5 à 6 points) : Rédiger 8 à 12 lignes structurées avec introduction brève, développement organisé avec des connecteurs (primero, además, sin embargo, por eso, finalmente) et conclusion.'
          ]
        }
      ]
    },
    {
      title: 'II. SUJET TYPE BFEM COMPLET AVEC CORRIGÉ MODÈLE',
      subsections: [
        {
          subtitle: 'A. Texte support et questions d’entraînement',
          content: [
            'Texto : « Cada mañana, Salif se levanta a las seis y media para ir al colegio. El año pasado estudió mucho y obtuvo muy buenas notas. Hoy en día, quiere ayudar a sus compañeros porque piensa que la educación es el mejor camino para desarrollar África. Además, los fines de semana participa en campañas para plantar árboles en su barrio. »',
            'Questions : 1) Verdadero o falso : Salif se levanta tarde por la mañana. Justifique con el texto. 2) Mettez la phrase suivante au futur simple : « Salif ayuda a sus compañeros y planta árboles. » 3) Rédigez 6 lignes sur l’importance de l’école et de l’environnement.'
          ]
        }
      ]
    }
  ],
  vocabulary: [
    { word: 'En primer lugar / Además / Sin embargo', definition: 'En premier lieu / De plus / Cependant (connecteurs pour la rédaction).' },
    { word: 'En conclusión / Para terminar', definition: 'En conclusion / Pour terminer.' },
    { word: 'Según el texto / El autor afirma que', definition: 'Selon le texte / L’auteur affirme que.' }
  ],
  exercises: [
    {
      question:
        'Correction complète du Sujet Type BFEM ci-dessus (Questions 1, 2 et 3) — Rédigez vos réponses avant de consulter le corrigé.',
      correction:
        '1) FALSO. Justificación : « Cada mañana, Salif se levanta a las seis y media para ir al colegio. »\n2) Futur simple : « Salif ayudará a sus compañeros y plantará árboles. »\n3) Modèle d’expression écrite : « En mi opinión, la educación es muy importante para el futuro de los jóvenes senegaleses. Primero, gracias al colegio aprendemos a leer, escribir y reflexionar. Además, una buena formación permite encontrar un trabajo útil para la sociedad. Sin embargo, también debemos proteger el medio ambiente. Por eso, hay que plantar árboles y mantener limpias nuestras escuelas. En conclusión, estudiar y cuidar la naturaleza son dos deberes esenciales. »'
    }
  ],
  conclusion:
    'Vous disposez désormais de toutes les bases grammaticales, lexicales et méthodologiques pour aborder l’épreuve d’Espagnol du BFEM avec sérénité et viser une excellente note.'
};

export const ESPAGNOL_4EME_PARTS = [
  { id: 'all', label: 'Toutes les leçons (1 à 6)', count: '6' },
  { id: 'chap-1', label: 'Chapitre I • Bases & Communication (L1-L2)', count: '2' },
  { id: 'chap-2', label: 'Chapitre II • Noms, Articles & Ser/Estar (L3-L4)', count: '2' },
  { id: 'chap-3', label: 'Chapitre III • Présent, Diphtongues & Goûts (L5-L6)', count: '2' }
];

export const ESPAGNOL_3EME_PARTS = [
  { id: 'all', label: 'Toutes les leçons BFEM (1 à 6)', count: '6' },
  { id: 'chap-1', label: 'Chapitre I • Gérondif, Futur, Obligation & Comparaison (L1-L2)', count: '2' },
  { id: 'chap-2', label: 'Chapitre II • Temps du Passé (L3-L4)', count: '2' },
  { id: 'chap-3', label: 'Chapitre III • Culture Hispanique & Méthodologie BFEM (L5-L6)', count: '2' }
];

export const COURSES_ESPAGNOL_4EME: ContentData[] = [
  {
    id: 'esp-4eme-lecon-1',
    title: 'LEÇON 1 : EL ALFABETO, LA PRONUNCIACIÓN Y LA ACENTUACIÓN',
    type: 'cours',
    badge: 'Chapitre I • Bases & Communication',
    description:
      'Alphabet espagnol, voyelles pures, consonnes spécifiques (ñ, ll, j, g, c, z, rr, h muet), règles de l’accent tonique et emploi de la tilde et de la ponctuation double (¿? / ¡!).',
    lessonData: LESSON_1_ESP_4EME
  },
  {
    id: 'esp-4eme-lecon-2',
    title: 'LEÇON 2 : SALUDAR, PRESENTARSE, LOS NÚMEROS Y LA HORA',
    type: 'cours',
    badge: 'Chapitre I • Bases & Communication',
    description:
      'Salutations (Buenos días, Buenas tardes, Buenas noches), présentations personnelles complètes, jours, mois, nombres cardinaux de 0 à 1000 et lecture de l’heure.',
    lessonData: LESSON_2_ESP_4EME
  },
  {
    id: 'esp-4eme-lecon-3',
    title: 'LEÇON 3 : EL GÉNERO, EL NÚMERO, LOS ARTÍCULOS Y LOS PRONOMBRES',
    type: 'cours',
    badge: 'Chapitre II • Noms & Articles',
    description:
      'Accord en genre et en nombre, articles définis/indéfinis, contractions al et del, et distinction tú / usted / vosotros / ustedes.',
    lessonData: LESSON_3_ESP_4EME
  },
  {
    id: 'esp-4eme-lecon-4',
    title: 'LEÇON 4 : LOS VERBOS FUNDAMENTALES : SER, ESTAR, TENER Y HAY',
    type: 'cours',
    badge: 'Chapitre II • Verbes de Base',
    description:
      'Conjugaison complète au présent et emplois contrastés entre SER (identité, essence) et ESTAR (lieu, état passager), TENER et HAY (il y a).',
    lessonData: LESSON_4_ESP_4EME
  },
  {
    id: 'esp-4eme-lecon-5',
    title: 'LEÇON 5 : EL PRESENTE DE INDICATIVO (REGULARES, DIPTONGOS & E→I)',
    type: 'cours',
    badge: 'Chapitre III • Conjugaison Présent',
    description:
      'Les 3 groupes réguliers (-AR, -ER, -IR), verbes à diphtongue (e→ie, o→ue, u→ue), verbes à affaiblissement (e→i) et règle du soulier.',
    lessonData: LESSON_5_ESP_4EME
  },
  {
    id: 'esp-4eme-lecon-6',
    title: 'LEÇON 6 : LA FAMILIA, LA ESCUELA Y EL VERBO GUSTAR',
    type: 'cours',
    badge: 'Chapitre III • Vie Quotidienne & Goûts',
    description:
      'Vocabulaire de la famille, des études et du quotidien ; maîtrise du verbe GUSTAR (gusta / gustan) et ENCANTAR avec exercices corrigés.',
    lessonData: LESSON_6_ESP_4EME
  }
];

export const COURSES_ESPAGNOL_3EME: ContentData[] = [
  {
    id: 'esp-3eme-lecon-1',
    title: 'LEÇON 1 : ESTAR + GERUNDIO, FUTURO PRÓXIMO Y FUTURO SIMPLE',
    type: 'cours',
    badge: 'Chapitre I • Gérondif & Futur',
    description:
      'Action en cours (estar + gérondif), futur proche (ir a + inf.) et futur simple avec les 12 radicaux irréguliers essentiels du BFEM.',
    lessonData: LESSON_1_ESP_3EME
  },
  {
    id: 'esp-3eme-lecon-2',
    title: 'LEÇON 2 : OBLIGACIÓN (HAY QUE / TENER QUE), COMPARATIVOS Y SUPERLATIVOS',
    type: 'cours',
    badge: 'Chapitre I • Obligation & Comparaison',
    description:
      'Exprimer ce qu’il faut faire (hay que, tener que, deber), comparer (más/menos/tan/tanto... como, mejor/peor) et former les superlatifs (-ísimo).',
    lessonData: LESSON_2_ESP_3EME
  },
  {
    id: 'esp-3eme-lecon-3',
    title: 'LEÇON 3 : EL PRETÉRITO PERFECTO COMPUESTO (PASSÉ COMPOSÉ)',
    type: 'cours',
    badge: 'Chapitre II • Temps du Passé',
    description:
      'Auxiliaire HABER + participe passé invariable, les 10 participes passés irréguliers du BFEM et marqueurs d’actualité (hoy, ya, todavía no).',
    lessonData: LESSON_3_ESP_3EME
  },
  {
    id: 'esp-3eme-lecon-4',
    title: 'LEÇON 4 : PRETÉRITO INDEFINIDO E IMPERFECTO (PASSÉ SIMPLE & IMPARFAIT)',
    type: 'cours',
    badge: 'Chapitre II • Temps du Passé',
    description:
      'Conjugaison régulière et irrégulière du Passé Simple (fui, tuve, hice, pude, dije), Imparfait et choix exact dans les récits au BFEM.',
    lessonData: LESSON_4_ESP_3EME
  },
  {
    id: 'esp-3eme-lecon-5',
    title: 'LEÇON 5 : EL MUNDO HISPÁNICO : ESPAÑA, AMÉRICA LATINA Y CULTURA',
    type: 'cours',
    badge: 'Chapitre III • Civilisation & Culture',
    description:
      'Diversité de l’Espagne, Amérique Latine hispanophone, métissage culturel et héritage africain dans la musique et les sociétés hispaniques.',
    lessonData: LESSON_5_ESP_3EME
  },
  {
    id: 'esp-3eme-lecon-6',
    title: 'LEÇON 6 : METODOLOGÍA DEL EXAMEN BFEM Y SUJETO TIPO CORREGIDO',
    type: 'cours',
    badge: 'Chapitre III • Méthodologie BFEM',
    description:
      'Méthode officielle de l’épreuve d’Espagnol au BFEM (compréhension, compétence linguistique, essai) et sujet complet avec corrigé.',
    lessonData: LESSON_6_ESP_3EME
  }
];
