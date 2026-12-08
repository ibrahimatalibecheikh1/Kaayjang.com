// =========================================================================
// ANNEXE OFFICIELLE ANGLAIS (5ÈME À TERMINALE) :
// 1. PLUS DE 100 VERBES RÉGULIERS ANGLAIS (120 VERBES ESSENTIELS A → Z)
// 2. PLUS DE 100 VERBES IRRÉGULIERS ANGLAIS (120 VERBES INDISPENSABLES A → W)
// Conformes au programme sénégalais du Collège (5e-3e BFEM) et du Lycée (2nde-Tle Bac)
// =========================================================================

import { ContentData, LessonContent } from './courses';

export function buildRegularVerbsLesson(classLevel: string, idPrefix: string): LessonContent {
  return {
    id: `${idPrefix}-verbes-reguliers`,
    number: 'Annexe Verbes 1',
    title: 'LES VERBES RÉGULIERS ANGLAIS (+120 VERBES ESSENTIELS, RÈGLES & PRONONCIATION)',
    subject: 'Anglais',
    classLevel,
    module: 'Grammaire & Conjugaison • Liste Complète des Verbes Réguliers',
    level: classLevel,
    readTime: '30 min',
    description:
      'Répertoire intégral de 120 verbes réguliers anglais indispensables (de A à Z), avec les 4 règles d’orthographe du suffixe -ed, les 3 prononciations phonétiques (/t/, /d/, /ɪd/), la traduction française et des exercices corrigés.',
    introduction:
      'En anglais, la grande majorité des verbes sont dits « réguliers » parce qu’ils forment leur Prétérit (Simple Past) et leur Participe Passé (Past Participle, utilisé dans le Present Perfect, le Past Perfect et la Voix Passive) en ajoutant simplement la terminaison -ed (ou -d) à leur base verbale. Maîtriser plus de 100 verbes réguliers courants avec leur orthographe exacte et leur prononciation phonétique (/t/, /d/ ou /ɪd/) est indispensable dès la classe de 5ème et constitue un atout majeur aux épreuves du BFEM et du Baccalauréat au Sénégal.',
    sections: [
      {
        title: 'I. RÈGLES D’ORTHOGRAPHE POUR AJOUTER -ED SANS ERREUR',
        subsections: [
          {
            subtitle: 'A. Les 4 règles fondamentales de formation du Prétérit et du Participe Passé',
            content: [
              '1. Règle générale (Base verbale + -ed) : On ajoute directement -ed à la fin du verbe. Exemple : work → worked ; play → played ; listen → listened.',
              '2. Verbes terminés par un -e muet : On ajoute uniquement -d pour éviter le double « e ». Exemple : live → lived ; love → loved ; decide → decided ; arrive → arrived.',
              '3. Verbes terminés par Consonne + y : Le « y » se transforme en « i » avant d’ajouter -ed (-ied). Exemple : study → studied ; try → tried ; carry → carried ; cry → cried. Attention : Si le « y » est précédé d’une voyelle (a, e, o, u), le « y » reste inchangé : play → played ; stay → stayed ; enjoy → enjoyed.',
              '4. Règle CVC (Consonne – Voyelle – Consonne) : Si un verbe d’une syllabe (ou accentué sur la dernière syllabe) se termine par une seule consonne précédée d’une seule voyelle courte, on double la consonne finale avant d’ajouter -ed. Exemple : stop → stopped ; plan → planned ; prefer → preferred ; travel → travelled (GB) / traveled (US). Attention : On ne double jamais « w », « x » ou « y » (fix → fixed ; show → showed).'
            ]
          }
        ]
      },
      {
        title: 'II. PRONONCIATION PHONÉTIQUE DE LA TERMINAISON -ED (ÉPREUVE DU BAC & BFEM)',
        subsections: [
          {
            subtitle: 'A. Les 3 prononciations exactes : /ɪd/, /t/ et /d/',
            content: [
              'Même si la terminaison s’écrit toujours -ed, elle se prononce de trois manières différentes selon le dernier SON du verbe à l’infinitif (et non selon la dernière lettre écrite) :',
              '1. Prononciation /ɪd/ (ajout d’une syllabe) : Uniquement lorsque la base verbale se termine par le son /t/ ou /d/. Exemples : want → wanted (/ˈwɒntɪd/), decide → decided (/dɪˈsaɪdɪd/), wait → waited, need → needed.',
              '2. Prononciation /t/ (son sourd) : Lorsque le verbe se termine par une consonne sourde (/p/, /k/, /f/, /s/, /ʃ/ « sh », /tʃ/ « ch », /ks/ « x »). Exemples : stop → stopped (/stɒpt/), work → worked (/wɜːkt/), watch → watched (/wɒtʃt/), wash → washed (/wɒʃt/), laugh → laughed (/lɑːft/).',
              '3. Prononciation /d/ (son sonore) : Pour tous les autres sons finaux (voyelles et consonnes sonores comme /b/, /g/, /v/, /z/, /l/, /m/, /n/, /r/, /dʒ/). Exemples : play → played (/pleɪd/), clean → cleaned (/kliːnd/), live → lived (/lɪvd/), call → called (/kɔːld/).'
            ],
            table: {
              headers: ['Terminaison phonétique finale', 'Son de -ed', 'Exemples types', 'Pièges à éviter'],
              rows: [
                ['Sons /t/ ou /d/', '/ɪd/ (syllabe en plus)', 'wanted, needed, decided, started, visited', 'Ne jamais prononcer /ɪd/ pour worked ou played !'],
                ['Sons sourds /p, k, f, s, ʃ, tʃ, ks/', '/t/', 'helped, asked, coughed, passed, finished, watched, fixed', 'laugh (/lɑːf/) finit par le son /f/ → laughed (/lɑːft/)'],
                ['Voyelles et sons sonores /b, g, v, l, m, n, r, z, dʒ/', '/d/', 'answered, arrived, called, cleaned, loved, opened, stayed', 'use (/juːz/) finit par le son /z/ → used (/juːzd/)']
              ]
            }
          }
        ]
      },
      {
        title: 'III. RÉPERTOIRE COMPLET : 120 VERBES RÉGULIERS ANGLAIS (DE A À Z)',
        subsections: [
          {
            subtitle: 'A. Verbes réguliers 1 à 30 (Lettre A à C)',
            content: [
              'Voici les 30 premiers verbes réguliers essentiels classés par ordre alphabétique, avec leur Prétérit, leur Participe Passé, la prononciation de -ed et leur traduction en français.'
            ],
            table: {
              headers: ['N°', 'Base Verbale', 'Prétérit (-ed)', 'Participe Passé', 'Son -ed', 'Traduction en français'],
              rows: [
                ['1', 'accept', 'accepted', 'accepted', '/ɪd/', 'accepter'],
                ['2', 'achieve', 'achieved', 'achieved', '/d/', 'accomplir, réussir'],
                ['3', 'act', 'acted', 'acted', '/ɪd/', 'agir, jouer un rôle'],
                ['4', 'add', 'added', 'added', '/ɪd/', 'ajouter'],
                ['5', 'admire', 'admired', 'admired', '/d/', 'admirer'],
                ['6', 'admit', 'admitted', 'admitted', '/ɪd/', 'admettre (CVC)'],
                ['7', 'advise', 'advised', 'advised', '/d/', 'conseiller'],
                ['8', 'agree', 'agreed', 'agreed', '/d/', 'être d’accord'],
                ['9', 'allow', 'allowed', 'allowed', '/d/', 'permettre, autoriser'],
                ['10', 'answer', 'answered', 'answered', '/d/', 'répondre'],
                ['11', 'appear', 'appeared', 'appeared', '/d/', 'apparaître'],
                ['12', 'apply', 'applied', 'applied', '/d/', 'postuler, appliquer (-y → -ied)'],
                ['13', 'argue', 'argued', 'argued', '/d/', 'argumenter, se disputer'],
                ['14', 'arrange', 'arranged', 'arranged', '/d/', 'organiser, arranger'],
                ['15', 'arrive', 'arrived', 'arrived', '/d/', 'arriver'],
                ['16', 'ask', 'asked', 'asked', '/t/', 'demander'],
                ['17', 'attack', 'attacked', 'attacked', '/t/', 'attaquer'],
                ['18', 'attend', 'attended', 'attended', '/ɪd/', 'assister à, fréquenter'],
                ['19', 'avoid', 'avoided', 'avoided', '/ɪd/', 'éviter'],
                ['20', 'bake', 'baked', 'baked', '/t/', 'cuire au four'],
                ['21', 'beg', 'begged', 'begged', '/d/', 'supplier, mendier (CVC)'],
                ['22', 'behave', 'behaved', 'behaved', '/d/', 'se comporter'],
                ['23', 'believe', 'believed', 'believed', '/d/', 'croire'],
                ['24', 'belong', 'belonged', 'belonged', '/d/', 'appartenir à'],
                ['25', 'blame', 'blamed', 'blamed', '/d/', 'blâmer, reprocher'],
                ['26', 'borrow', 'borrowed', 'borrowed', '/d/', 'emprunter'],
                ['27', 'call', 'called', 'called', '/d/', 'appeler'],
                ['28', 'care', 'cared', 'cared', '/d/', 'se soucier, prendre soin'],
                ['29', 'carry', 'carried', 'carried', '/d/', 'porter (-y → -ied)'],
                ['30', 'celebrate', 'celebrated', 'celebrated', '/ɪd/', 'célébrer']
              ]
            }
          },
          {
            subtitle: 'B. Verbes réguliers 31 à 60 (Lettre C à H)',
            content: [
              'Suite du répertoire officiel : verbes courants de la vie scolaire, de la communication et de la vie quotidienne.'
            ],
            table: {
              headers: ['N°', 'Base Verbale', 'Prétérit (-ed)', 'Participe Passé', 'Son -ed', 'Traduction en français'],
              rows: [
                ['31', 'change', 'changed', 'changed', '/d/', 'changer'],
                ['32', 'check', 'checked', 'checked', '/t/', 'vérifier'],
                ['33', 'clean', 'cleaned', 'cleaned', '/d/', 'nettoyer'],
                ['34', 'climb', 'climbed', 'climbed', '/d/', 'grimper, escalader'],
                ['35', 'close', 'closed', 'closed', '/d/', 'fermer'],
                ['36', 'collect', 'collected', 'collected', '/ɪd/', 'collecter, rassembler'],
                ['37', 'compare', 'compared', 'compared', '/d/', 'comparer'],
                ['38', 'complain', 'complained', 'complained', '/d/', 'se plaindre'],
                ['39', 'complete', 'completed', 'completed', '/ɪd/', 'compléter, achever'],
                ['40', 'confirm', 'confirmed', 'confirmed', '/d/', 'confirmer'],
                ['41', 'consider', 'considered', 'considered', '/d/', 'considérer, réfléchir à'],
                ['42', 'continue', 'continued', 'continued', '/d/', 'continuer'],
                ['43', 'cook', 'cooked', 'cooked', '/t/', 'cuisiner'],
                ['44', 'copy', 'copied', 'copied', '/d/', 'copier (-y → -ied)'],
                ['45', 'count', 'counted', 'counted', '/ɪd/', 'compter'],
                ['46', 'cover', 'covered', 'covered', '/d/', 'couvrir'],
                ['47', 'create', 'created', 'created', '/ɪd/', 'créer'],
                ['48', 'cross', 'crossed', 'crossed', '/t/', 'traverser'],
                ['49', 'cry', 'cried', 'cried', '/d/', 'pleurer, crier (-y → -ied)'],
                ['50', 'dance', 'danced', 'danced', '/t/', 'danser'],
                ['51', 'decide', 'decided', 'decided', '/ɪd/', 'décider'],
                ['52', 'deliver', 'delivered', 'delivered', '/d/', 'livrer'],
                ['53', 'describe', 'described', 'described', '/d/', 'décrire'],
                ['54', 'destroy', 'destroyed', 'destroyed', '/d/', 'détruire'],
                ['55', 'develop', 'developed', 'developed', '/t/', 'développer'],
                ['56', 'die', 'died', 'died', '/d/', 'mourir'],
                ['57', 'discover', 'discovered', 'discovered', '/d/', 'découvrir'],
                ['58', 'discuss', 'discussed', 'discussed', '/t/', 'discuter de'],
                ['59', 'divide', 'divided', 'divided', '/ɪd/', 'diviser'],
                ['60', 'drop', 'dropped', 'dropped', '/t/', 'laisser tomber (CVC)']
              ]
            }
          },
          {
            subtitle: 'C. Verbes réguliers 61 à 90 (Lettre E à P)',
            content: [
              'Verbes d’action, d’apprentissage et d’expression écrite très fréquents dans les textes d’examen.'
            ],
            table: {
              headers: ['N°', 'Base Verbale', 'Prétérit (-ed)', 'Participe Passé', 'Son -ed', 'Traduction en français'],
              rows: [
                ['61', 'earn', 'earned', 'earned', '/d/', 'gagner (sa vie / un salaire)'],
                ['62', 'educate', 'educated', 'educated', '/ɪd/', 'éduquer, instruire'],
                ['63', 'encourage', 'encouraged', 'encouraged', '/d/', 'encourager'],
                ['64', 'end', 'ended', 'ended', '/ɪd/', 'terminer, finir'],
                ['65', 'enjoy', 'enjoyed', 'enjoyed', '/d/', 'apprécier, aimer'],
                ['66', 'enter', 'entered', 'entered', '/d/', 'entrer dans'],
                ['67', 'escape', 'escaped', 'escaped', '/t/', 's’échapper'],
                ['68', 'explain', 'explained', 'explained', '/d/', 'expliquer'],
                ['69', 'fail', 'failed', 'failed', '/d/', 'échouer'],
                ['70', 'finish', 'finished', 'finished', '/t/', 'finir'],
                ['71', 'fix', 'fixed', 'fixed', '/t/', 'réparer, fixer'],
                ['72', 'follow', 'followed', 'followed', '/d/', 'suivre'],
                ['73', 'guess', 'guessed', 'guessed', '/t/', 'deviner'],
                ['74', 'happen', 'happened', 'happened', '/d/', 'arriver, se produire'],
                ['75', 'hate', 'hated', 'hated', '/ɪd/', 'détester'],
                ['76', 'help', 'helped', 'helped', '/t/', 'aider'],
                ['77', 'hope', 'hoped', 'hoped', '/t/', 'espérer'],
                ['78', 'hug', 'hugged', 'hugged', '/d/', 'serrer dans ses bras (CVC)'],
                ['79', 'hurry', 'hurried', 'hurried', '/d/', 'se dépêcher (-y → -ied)'],
                ['80', 'imagine', 'imagined', 'imagined', '/d/', 'imaginer'],
                ['81', 'improve', 'improved', 'improved', '/d/', 'améliorer'],
                ['82', 'include', 'included', 'included', '/ɪd/', 'inclure'],
                ['83', 'increase', 'increased', 'increased', '/t/', 'augmenter'],
                ['84', 'inform', 'informed', 'informed', '/d/', 'informer'],
                ['85', 'invite', 'invited', 'invited', '/ɪd/', 'inviter'],
                ['86', 'join', 'joined', 'joined', '/d/', 'rejoindre'],
                ['87', 'jump', 'jumped', 'jumped', '/t/', 'sauter'],
                ['88', 'kick', 'kicked', 'kicked', '/t/', 'donner un coup de pied'],
                ['89', 'kill', 'killed', 'killed', '/d/', 'tuer'],
                ['90', 'kiss', 'kissed', 'kissed', '/t/', 'embrasser']
              ]
            }
          },
          {
            subtitle: 'D. Verbes réguliers 91 à 120 (Lettre L à W)',
            content: [
              'Dernière série de 30 verbes réguliers indispensables pour atteindre plus de 120 verbes maîtrisés de la 5ème à la Terminale.'
            ],
            table: {
              headers: ['N°', 'Base Verbale', 'Prétérit (-ed)', 'Participe Passé', 'Son -ed', 'Traduction en français'],
              rows: [
                ['91', 'laugh', 'laughed', 'laughed', '/t/', 'rire'],
                ['92', 'like', 'liked', 'liked', '/t/', 'aimer bien'],
                ['93', 'listen', 'listened', 'listened', '/d/', 'écouter'],
                ['94', 'live', 'lived', 'lived', '/d/', 'vivre, habiter'],
                ['95', 'look', 'looked', 'looked', '/t/', 'regarder, avoir l’air'],
                ['96', 'love', 'loved', 'loved', '/d/', 'aimer'],
                ['97', 'manage', 'managed', 'managed', '/d/', 'gérer, réussir à'],
                ['98', 'marry', 'married', 'married', '/d/', 'épouser (-y → -ied)'],
                ['99', 'miss', 'missed', 'missed', '/t/', 'manquer, rater'],
                ['100', 'move', 'moved', 'moved', '/d/', 'bouger, déménager'],
                ['101', 'need', 'needed', 'needed', '/ɪd/', 'avoir besoin de'],
                ['102', 'notice', 'noticed', 'noticed', '/t/', 'remarquer'],
                ['103', 'open', 'opened', 'opened', '/d/', 'ouvrir'],
                ['104', 'order', 'ordered', 'ordered', '/d/', 'commander, ordonner'],
                ['105', 'organize', 'organized', 'organized', '/d/', 'organiser'],
                ['106', 'pass', 'passed', 'passed', '/t/', 'réussir un examen / passer'],
                ['107', 'plan', 'planned', 'planned', '/d/', 'planifier (CVC)'],
                ['108', 'play', 'played', 'played', '/d/', 'jouer'],
                ['109', 'prefer', 'preferred', 'preferred', '/d/', 'préférer (CVC)'],
                ['110', 'prepare', 'prepared', 'prepared', '/d/', 'préparer'],
                ['111', 'promise', 'promised', 'promised', '/t/', 'promettre'],
                ['112', 'protect', 'protected', 'protected', '/ɪd/', 'protéger'],
                ['113', 'remember', 'remembered', 'remembered', '/d/', 'se souvenir de'],
                ['114', 'repair', 'repaired', 'repaired', '/d/', 'réparer'],
                ['115', 'start', 'started', 'started', '/ɪd/', 'commencer'],
                ['116', 'stay', 'stayed', 'stayed', '/d/', 'rester'],
                ['117', 'stop', 'stopped', 'stopped', '/t/', 'arrêter (CVC)'],
                ['118', 'study', 'studied', 'studied', '/d/', 'étudier (-y → -ied)'],
                ['119', 'talk', 'talked', 'talked', '/t/', 'parler, bavarder'],
                ['120', 'work', 'worked', 'worked', '/t/', 'travailler']
              ]
            }
          }
        ]
      }
    ],
    vocabulary: [
      { word: 'Regular verb', definition: 'Verbe régulier formant son prétérit et son participe passé avec le suffixe -ed.' },
      { word: 'Base form (BV)', definition: 'Base verbale, forme de l’infinitif sans « to » (ex: work, study, play).' },
      { word: 'Simple Past', definition: 'Prétérit simple : temps d’une action passée, datée et achevée.' },
      { word: 'Past Participle', definition: 'Participe passé : 3ème colonne utilisée avec have/has (Present Perfect) ou be (Voix Passive).' },
      { word: 'Voiceless sound', definition: 'Consonne sourde (/p, k, f, s, ʃ, tʃ/) entraînant la prononciation /t/ de -ed.' }
    ],
    exercises: [
      {
        question:
          'Exercice 1 (Orthographe du Prétérit) : Mettez les verbes réguliers entre parenthèses au Simple Past : a) Yesterday, Fatou (study) ___ her English lesson for two hours. b) The bus (stop) ___ in front of the school. c) We (enjoy) ___ the cultural festival in Saint-Louis. d) They (decide) ___ to clean the classroom.',
        correction:
          'a) studied (consonne + y → -ied) ; b) stopped (CVC → doublement du « p ») ; c) enjoyed (voyelle + y → on garde le « y ») ; d) decided (se termine déjà par -e → ajout de -d).'
      },
      {
        question:
          'Exercice 2 (Phonologie du -ed — Format BFEM & Bac) : Classez les verbes suivants selon la prononciation de leur terminaison -ed (/t/, /d/ ou /ɪd/) : washed, waited, played, asked, needed, cleaned, laughed, invited.',
        correction:
          '• /t/ : washed, asked, laughed (sons sourds /ʃ/, /k/, /f/)\n• /d/ : played, cleaned (voyelle et consonne sonore /n/)\n• /ɪd/ : waited, needed, invited (bases terminées par les sons /t/ ou /d/).'
      },
      {
        question:
          'Exercice 3 (Traduction & Emploi en contexte) : Traduisez en anglais au Prétérit : 1) Ils ont visité l’île de Gorée la semaine dernière. 2) Le professeur a expliqué la règle patiemment. 3) Moussa a réussi son examen.',
        correction:
          '1) They visited Gorée Island last week.\n2) The teacher explained the rule patiently.\n3) Moussa passed his exam. (Attention au faux-ami : « to pass an exam » = réussir un examen, et non simplement « passer » !).'
      }
    ],
    conclusion:
      'La maîtrise des 120 verbes réguliers ci-dessus garantit une base solide en anglais pour toute la scolarité (de la 5ème à la Terminale). En appliquant systématiquement les 4 règles d’orthographe (-d, -ed, -ied, CVC) et les 3 sons de -ed (/t/, /d/, /ɪd/), vous évitez les fautes d’orthographe les plus pénalisées en rédaction et réussissez à coup sûr les questions de phonologie aux examens nationaux.'
  };
}

export function buildIrregularVerbsLesson(classLevel: string, idPrefix: string): LessonContent {
  return {
    id: `${idPrefix}-verbes-irreguliers`,
    number: 'Annexe Verbes 2',
    title: 'LES VERBES IRRÉGULIERS ANGLAIS (+120 VERBES INDISPENSABLES DE A À W)',
    subject: 'Anglais',
    classLevel,
    module: 'Grammaire & Conjugaison • Liste Complète des Verbes Irréguliers',
    level: classLevel,
    readTime: '35 min',
    description:
      'Liste exhaustive et structurée de 120 verbes irréguliers anglais essentiels (Base verbale, Simple Past, Past Participle, Traduction), regroupés par familles mnémotechniques et suivis d’exercices corrigés pour le BFEM et le Bac.',
    introduction:
      'Contrairement aux verbes réguliers qui prennent -ed, les verbes irréguliers anglais modifient leur radical ou leur terminaison au Prétérit (2ème colonne) et au Participe Passé (3ème colonne). Bien qu’ils soient moins nombreux, ils représentent près de 70 % des verbes les plus employés dans la conversation courante et dans les textes du BFEM et du Baccalauréat (be, have, do, go, make, take, speak, write, etc.). Cette leçon rassemble 120 verbes irréguliers indispensables de A à W ainsi qu’une méthode de mémorisation par familles.',
    sections: [
      {
        title: 'I. MÉTHODE MNÉMOTECHNIQUE : LES 5 FAMILLES DE VERBES IRRÉGULIERS',
        subsections: [
          {
            subtitle: 'A. Comprendre les régularités cachées dans les verbes irréguliers',
            content: [
              'Apprendre 120 verbes irréguliers devient deux fois plus rapide lorsqu’on repère les 5 grandes familles logiques :',
              '1. Les verbes invariables (AAA — 3 colonnes identiques) : bet-bet-bet, cost-cost-cost, cut-cut-cut, hit-hit-hit, hurt-hurt-hurt, let-let-let, put-put-put, quit-quit-quit, read-read-read (/riːd/ → /red/ → /red/), set-set-set, shut-shut-shut, spread-spread-spread.',
              '2. Le Prétérit et le Participe Passé identiques (ABB) : build-built-built, buy-bought-bought, catch-caught-caught, feel-felt-felt, find-found-found, keep-kept-kept, leave-left-left, send-sent-sent, sleep-slept-slept, teach-taught-taught, tell-told-told, think-thought-thought.',
              '3. La série vocalique I – A – U (ABC musicale) : begin-began-begun, drink-drank-drunk, ring-rang-rung, run-ran-run (exception u-a-u), sing-sang-sung, sink-sank-sunk, swim-swam-swum.',
              '4. Les Participes Passés en -EN ou -N (ABC) : break-broke-broken, choose-chose-chosen, drive-drove-driven, eat-ate-eaten, fall-fell-fallen, forget-forgot-forgotten, give-gave-given, know-knew-known, see-saw-seen, speak-spoke-spoken, steal-stole-stolen, take-took-taken, write-wrote-written.',
              '5. La Base Verbale et le Participe Passé identiques (ABA) : become-became-become, come-came-come, overcome-overcame-overcome, run-ran-run.'
            ]
          }
        ]
      },
      {
        title: 'II. GRAND TABLEAU INTÉGRAL : 120 VERBES IRRÉGULIERS ANGLAIS (DE A À W)',
        subsections: [
          {
            subtitle: 'A. Verbes irréguliers 1 à 30 (arise → drive)',
            content: [
              'Première tranche alphabétique : 30 verbes irréguliers fondamentaux avec leurs 3 formes et traductions précises.'
            ],
            table: {
              headers: ['N°', 'Base Verbale', 'Simple Past (Prétérit)', 'Past Participle', 'Traduction en français'],
              rows: [
                ['1', 'arise', 'arose', 'arisen', 'survenir, se lever'],
                ['2', 'awake', 'awoke', 'awoken', 'se réveiller'],
                ['3', 'be', 'was / were', 'been', 'être'],
                ['4', 'bear', 'bore', 'borne', 'supporter, porter'],
                ['5', 'beat', 'beat', 'beaten', 'battre, vaincre'],
                ['6', 'become', 'became', 'become', 'devenir'],
                ['7', 'begin', 'began', 'begun', 'commencer'],
                ['8', 'bend', 'bent', 'bent', 'plier, courber'],
                ['9', 'bet', 'bet', 'bet', 'parier'],
                ['10', 'bind', 'bound', 'bound', 'lier, attacher'],
                ['11', 'bite', 'bit', 'bitten', 'mordre'],
                ['12', 'bleed', 'bled', 'bled', 'saigner'],
                ['13', 'blow', 'blew', 'blown', 'souffler'],
                ['14', 'break', 'broke', 'broken', 'casser, briser'],
                ['15', 'breed', 'bred', 'bred', 'élever (des animaux)'],
                ['16', 'bring', 'brought', 'brought', 'apporter'],
                ['17', 'broadcast', 'broadcast', 'broadcast', 'diffuser (radio/TV)'],
                ['18', 'build', 'built', 'built', 'construire'],
                ['19', 'burn', 'burnt / burned', 'burnt / burned', 'brûler'],
                ['20', 'burst', 'burst', 'burst', 'éclater'],
                ['21', 'buy', 'bought', 'bought', 'acheter'],
                ['22', 'cast', 'cast', 'cast', 'jeter, lancer'],
                ['23', 'catch', 'caught', 'caught', 'attraper'],
                ['24', 'choose', 'chose', 'chosen', 'choisir'],
                ['25', 'cling', 'clung', 'clung', 's’accrocher à'],
                ['26', 'come', 'came', 'come', 'venir'],
                ['27', 'cost', 'cost', 'cost', 'coûter'],
                ['28', 'creep', 'crept', 'crept', 'ramper'],
                ['29', 'cut', 'cut', 'cut', 'couper'],
                ['30', 'deal', 'dealt', 'dealt', 'distribuer, traiter de']
              ]
            }
          },
          {
            subtitle: 'B. Verbes irréguliers 31 à 60 (dig → hold)',
            content: [
              'Deuxième tranche alphabétique : 30 verbes essentiels incluant les verbes d’action, de perception et de mouvement.'
            ],
            table: {
              headers: ['N°', 'Base Verbale', 'Simple Past (Prétérit)', 'Past Participle', 'Traduction en français'],
              rows: [
                ['31', 'dig', 'dug', 'dug', 'creuser'],
                ['32', 'do', 'did', 'done', 'faire'],
                ['33', 'draw', 'drew', 'drawn', 'dessiner, tirer'],
                ['34', 'dream', 'dreamt / dreamed', 'dreamt / dreamed', 'rêver'],
                ['35', 'drink', 'drank', 'drunk', 'boire'],
                ['36', 'drive', 'drove', 'driven', 'conduire'],
                ['37', 'eat', 'ate', 'eaten', 'manger'],
                ['38', 'fall', 'fell', 'fallen', 'tomber'],
                ['39', 'feed', 'fed', 'fed', 'nourrir'],
                ['40', 'feel', 'felt', 'felt', 'ressentir, se sentir'],
                ['41', 'fight', 'fought', 'fought', 'se battre, lutter'],
                ['42', 'find', 'found', 'found', 'trouver'],
                ['43', 'flee', 'fled', 'fled', 'fuir'],
                ['44', 'fly', 'flew', 'flown', 'voler (dans les airs)'],
                ['45', 'forbid', 'forbade', 'forbidden', 'interdire'],
                ['46', 'forget', 'forgot', 'forgotten', 'oublier'],
                ['47', 'forgive', 'forgave', 'forgiven', 'pardonner'],
                ['48', 'freeze', 'froze', 'frozen', 'geler'],
                ['49', 'get', 'got', 'got / gotten', 'obtenir, devenir'],
                ['50', 'give', 'gave', 'given', 'donner'],
                ['51', 'go', 'went', 'gone', 'aller'],
                ['52', 'grow', 'grew', 'grown', 'grandir, cultiver'],
                ['53', 'hang', 'hung', 'hung', 'pendre, accrocher'],
                ['54', 'have', 'had', 'had', 'avoir'],
                ['55', 'hear', 'heard', 'heard', 'entendre'],
                ['56', 'hide', 'hid', 'hidden', 'cacher, se cacher'],
                ['57', 'hit', 'hit', 'hit', 'frapper'],
                ['58', 'hold', 'held', 'held', 'tenir'],
                ['59', 'hurt', 'hurt', 'hurt', 'blesser, faire mal'],
                ['60', 'keep', 'kept', 'kept', 'garder']
              ]
            }
          },
          {
            subtitle: 'C. Verbes irréguliers 61 à 90 (kneel → shine)',
            content: [
              'Troisième tranche alphabétique : 30 verbes fréquents dans les textes littéraires, économiques et scientifiques.'
            ],
            table: {
              headers: ['N°', 'Base Verbale', 'Simple Past (Prétérit)', 'Past Participle', 'Traduction en français'],
              rows: [
                ['61', 'kneel', 'knelt', 'knelt', 's’agenouiller'],
                ['62', 'know', 'knew', 'known', 'savoir, connaître'],
                ['63', 'lay', 'laid', 'laid', 'poser à plat, pondre'],
                ['64', 'lead', 'led', 'led', 'mener, diriger'],
                ['65', 'lean', 'leant / leaned', 'leant / leaned', 's’appuyer, se pencher'],
                ['66', 'learn', 'learnt / learned', 'learnt / learned', 'apprendre'],
                ['67', 'leave', 'left', 'left', 'quitter, partir, laisser'],
                ['68', 'lend', 'lent', 'lent', 'prêter'],
                ['69', 'let', 'let', 'let', 'laisser, permettre'],
                ['70', 'lie', 'lay', 'lain', 'être allongé, se trouver'],
                ['71', 'light', 'lit / lighted', 'lit / lighted', 'allumer, éclairer'],
                ['72', 'lose', 'lost', 'lost', 'perdre'],
                ['73', 'make', 'made', 'made', 'faire, fabriquer'],
                ['74', 'mean', 'meant', 'meant', 'signifier, vouloir dire'],
                ['75', 'meet', 'met', 'met', 'rencontrer'],
                ['76', 'overcome', 'overcame', 'overcome', 'surmonter, vaincre'],
                ['77', 'pay', 'paid', 'paid', 'payer'],
                ['78', 'put', 'put', 'put', 'mettre, poser'],
                ['79', 'quit', 'quit', 'quit', 'quitter, abandonner'],
                ['80', 'read', 'read (/red/)', 'read (/red/)', 'lire'],
                ['81', 'ride', 'rode', 'ridden', 'monter (vélo, cheval)'],
                ['82', 'ring', 'rang', 'rung', 'sonner, téléphoner'],
                ['83', 'rise', 'rose', 'risen', 's’élever, se lever'],
                ['84', 'run', 'ran', 'run', 'courir, gérer'],
                ['85', 'say', 'said', 'said', 'dire'],
                ['86', 'see', 'saw', 'seen', 'voir'],
                ['87', 'seek', 'sought', 'sought', 'chercher'],
                ['88', 'sell', 'sold', 'sold', 'vendre'],
                ['89', 'send', 'sent', 'sent', 'envoyer'],
                ['90', 'set', 'set', 'set', 'fixer, régler, poser']
              ]
            }
          },
          {
            subtitle: 'D. Verbes irréguliers 91 à 120 (shake → write)',
            content: [
              'Quatrième tranche alphabétique : 30 derniers verbes irréguliers pour compléter votre répertoire complet de 120 verbes irréguliers.'
            ],
            table: {
              headers: ['N°', 'Base Verbale', 'Simple Past (Prétérit)', 'Past Participle', 'Traduction en français'],
              rows: [
                ['91', 'shake', 'shook', 'shaken', 'secouer, serrer (la main)'],
                ['92', 'shine', 'shone', 'shone', 'briller'],
                ['93', 'shoot', 'shot', 'shot', 'tirer (arme / ballon)'],
                ['94', 'show', 'showed', 'shown', 'montrer'],
                ['95', 'shut', 'shut', 'shut', 'fermer'],
                ['96', 'sing', 'sang', 'sung', 'chanter'],
                ['97', 'sink', 'sank', 'sunk', 'couler (bateau), s’enfoncer'],
                ['98', 'sit', 'sat', 'sat', 's’asseoir, être assis'],
                ['99', 'sleep', 'slept', 'slept', 'dormir'],
                ['100', 'slide', 'slid', 'slid', 'glisser'],
                ['101', 'smell', 'smelt / smelled', 'smelt / smelled', 'sentir (une odeur)'],
                ['102', 'speak', 'spoke', 'spoken', 'parler'],
                ['103', 'spend', 'spent', 'spent', 'dépenser, passer (du temps)'],
                ['104', 'spread', 'spread', 'spread', 'répandre, diffuser'],
                ['105', 'stand', 'stood', 'stood', 'être debout, se tenir'],
                ['106', 'steal', 'stole', 'stolen', 'voler (dérober)'],
                ['107', 'stick', 'stuck', 'stuck', 'coller, rester coincé'],
                ['108', 'strike', 'struck', 'struck', 'frapper, faire grève'],
                ['109', 'swear', 'swore', 'sworn', 'jurer'],
                ['110', 'sweep', 'swept', 'swept', 'balayer'],
                ['111', 'swim', 'swam', 'swum', 'nager'],
                ['112', 'take', 'took', 'taken', 'prendre'],
                ['113', 'teach', 'taught', 'taught', 'enseigner'],
                ['114', 'tear', 'tore', 'torn', 'déchirer'],
                ['115', 'tell', 'told', 'told', 'raconter, dire à qqn'],
                ['116', 'think', 'thought', 'thought', 'penser'],
                ['117', 'throw', 'threw', 'thrown', 'jeter, lancer'],
                ['118', 'understand', 'understood', 'understood', 'comprendre'],
                ['119', 'wake', 'woke', 'woken', 'se réveiller'],
                ['120', 'write', 'wrote', 'written', 'écrire']
              ]
            }
          }
        ]
      },
      {
        title: 'III. PIÈGES CLASSIQUES AUX EXAMENS (BFEM & BACCALAURÉAT)',
        subsections: [
          {
            subtitle: 'A. Paires souvent confondues par les élèves',
            content: [
              '1. Fall (fell, fallen = tomber) vs Feel (felt, felt = ressentir) : Attention à ne pas confondre « He fell down » (il est tombé) et « He felt happy » (il s’est senti heureux).',
              '2. Find (found, found = trouver) vs Found (founded, founded = fonder [régulier !]) : Léopold Sédar Senghor et ses compagnons n’ont pas « found » mais « founded » (fondé) un mouvement.',
              '3. Lie (lay, lain = être allongé) vs Lay (laid, laid = poser quelque chose / pondre) vs Lie (lied, lied = mentir [régulier !]).',
              '4. Lend (lent, lent = prêter à quelqu’un) vs Borrow (borrowed, borrowed = emprunter à quelqu’un).',
              '5. Teach (taught, taught = enseigner) vs Learn (learnt, learnt = apprendre).'
            ]
          }
        ]
      }
    ],
    vocabulary: [
      { word: 'Simple Past (V2)', definition: 'Deuxième colonne des verbes irréguliers : s’utilise dans les phrases affirmatives au passé (I wrote a letter).' },
      { word: 'Past Participle (V3)', definition: 'Troisième colonne : s’utilise après have/has/had (She has written) et après be au passif (The book was written).' },
      { word: 'Did + Base Verbale', definition: 'À la forme négative et interrogative au Prétérit, on utilise « did / didn’t » + Base Verbale (1ère colonne), jamais V2 ! Ex: Did you go? / I didn’t go.' },
      { word: 'Auxiliary verb', definition: 'Verbe auxiliaire (be, have, do) qui sert à construire les temps, les négations et les questions.' }
    ],
    exercises: [
      {
        question:
          'Exercice 1 (Compléter les 3 colonnes) : Complétez les formes manquantes : a) speak / ___ / ___ ; b) ___ / taught / ___ ; c) ___ / ___ / written ; d) know / ___ / ___ ; e) choose / ___ / ___.',
        correction:
          'a) speak / spoke / spoken\nb) teach / taught / taught\nc) write / wrote / written\nd) know / knew / known\ne) choose / chose / chosen'
      },
      {
        question:
          'Exercice 2 (Conjugaison en contexte — Prétérit ou Present Perfect) : Mettez les verbes entre parenthèses au temps correct : 1) Yesterday, Aliou (buy) ___ a new English dictionary. 2) Have you ever (see) ___ the Pink Lake (Lac Rose)? 3) She didn’t (go) ___ to school because she (feel) ___ sick. 4) This poem was (write) ___ by Birago Diop.',
        correction:
          '1) bought (Simple Past car « yesterday »)\n2) seen (Present Perfect : Have + Past Participle)\n3) go / felt (après « didn’t », on emploie toujours la Base Verbale « go » ; puis Simple Past « felt »)\n4) written (Voix passive : was + Past Participle).'
      },
      {
        question:
          'Exercice 3 (Éviter les pièges) : Choisissez le bon verbe : 1) My friend (borrowed / lent) me his pen during the exam. 2) Cheikh Anta Diop (found / founded) an important research laboratory. 3) The little boy (felt / fell) off his bicycle.',
        correction:
          '1) lent (prêter à quelqu’un : My friend lent me his pen).\n2) founded (fonder — verbe régulier).\n3) fell (tomber — prétérit de fall).'
      }
    ],
    conclusion:
      'Connaître sur le bout des doigts ces 120 verbes irréguliers dans leurs trois formes (Base Verbale, Prétérit et Participe Passé) transforme immédiatement la qualité de votre expression écrite et orale en anglais. Révisez-les par familles de 10 à 15 verbes chaque semaine en les utilisant dans de vraies phrases complètes.'
  };
}

export function buildAnglaisVerbItems(classLevel: string, idPrefix: string, badge: string): ContentData[] {
  const regularLesson = buildRegularVerbsLesson(classLevel, idPrefix);
  const irregularLesson = buildIrregularVerbsLesson(classLevel, idPrefix);

  return [
    {
      id: `${idPrefix}-verbes-reguliers`,
      title: 'ANNEXE 1 : +120 VERBES RÉGULIERS ANGLAIS (RÈGLES -ED, PRONONCIATION & TABLEAU A-Z)',
      type: 'cours',
      badge,
      description:
        'Répertoire complet de 120 verbes réguliers anglais indispensables (de A à Z) avec les 4 règles d’orthographe (-ed, -d, -ied, CVC), les 3 sons phonétiques (/t/, /d/, /ɪd/), traduction française et exercices corrigés.',
      lessonData: regularLesson
    },
    {
      id: `${idPrefix}-verbes-irreguliers`,
      title: 'ANNEXE 2 : +120 VERBES IRRÉGULIERS ANGLAIS (3 COLONNES, FAMILLES & PIÈGES)',
      type: 'cours',
      badge,
      description:
        'Tableau complet de 120 verbes irréguliers indispensables (Base verbale, Simple Past, Past Participle, Traduction française), méthode de mémorisation par familles mnémotechniques et exercices corrigés BFEM/Bac.',
      lessonData: irregularLesson
    }
  ];
}
