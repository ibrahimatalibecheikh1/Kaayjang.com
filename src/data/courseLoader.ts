import type { LessonContent } from './courses';

export interface ContentData {
  id: string;
  title: string;
  type: 'cours' | 'ressource';
  description?: string;
  badge?: string;
  link?: string;
  content?: string;
  lessonData?: LessonContent;
  series?: string;
  subject?: string;
  class?: string;
  partId?: string;
  duration?: string;
  diagram?: any;
}

export interface CourseLoadMeta {
  parts?: any[];
  partsAlt?: any[];
  tabs?: any[];
}

export interface CourseLoadResult {
  items: ContentData[];
  meta: CourseLoadMeta;
}

export interface CourseSubTabs {
  svt1ereTab: string;
  svtTleTab: string;
  math1ereTab: string;
  mathTleTab: string;
  pcTleTab: string;
}

const cache = new Map<string, CourseLoadResult>();

export async function loadCoursesForSelection(
  subject: string,
  className: string,
  series: string | null,
  subTabs: CourseSubTabs
): Promise<CourseLoadResult> {
  const key = `${subject}|${className}|${series || ''}|${subTabs.svt1ereTab}|${subTabs.svtTleTab}|${subTabs.math1ereTab}|${subTabs.mathTleTab}|${subTabs.pcTleTab}`;
  const cached = cache.get(key);
  if (cached) return cached;

  let result: CourseLoadResult | null = null;

  // SVT
  if (subject === 'SVT' && className === '6ème') {
    const m = await import('./courses');
    result = {
      meta: {},
      items: [
        { id: 'lecon-1', title: 'LEÇON 1 : LES COMPOSANTES DE NOTRE CADRE DE VIE', type: 'cours', badge: 'Texte intégral officiel', description: "Introduction aux milieux de vie (rural et urbain), analyse des composantes biologique (biocénose) et physique (biotope), schéma structural et outils d'observation.", lessonData: m.LESSON_1_SVT_6EME },
        { id: 'lecon-2', title: 'LEÇON 2 : LES RELATIONS ENTRE LES ÊTRES VIVANTS ET LEUR MILIEU', type: 'cours', badge: 'Texte intégral officiel', description: 'Relations alimentaires (chaînes et réseaux trophiques), symbiose (arachide-rhizobium), commensalisme, parasitisme et adaptations au climat du Sénégal (baobab, palétuvier).', lessonData: m.LESSON_2_SVT_6EME },
        { id: 'lecon-3', title: 'LEÇON 3 : LA PROTECTION DE NOTRE CADRE DE VIE', type: 'cours', badge: 'Texte intégral officiel', description: "Ce qui abîme notre cadre de vie (déchets abandonnés, pollutions de l'air et de l'eau, nuisances sonores), les gestes de l'élève éco-citoyen, le rôle des communes et de l'État, et l'importance pour la santé et le bien-être.", lessonData: m.LESSON_3_SVT_6EME },
        { id: 'lecon-4', title: 'LEÇON 4 : LES RELATIONS ENTRE LES ÊTRES VIVANTS ET LEUR MILIEU DE VIE', type: 'cours', badge: 'Texte intégral officiel', description: "Composantes d'un milieu (biocénose et biotope), relations biotiques (nutrition avec producteurs, consommateurs et décomposeurs, support/habitat, transport de pollen/graines), et influences physiques (eau, lumière, racines anti-érosion).", lessonData: m.LESSON_4_SVT_6EME },
        { id: 'lecon-5', title: "LEÇON 5 : LE PEUPLEMENT D'UN MILIEU AU COURS DES SAISONS", type: 'cours', badge: 'Texte intégral officiel', description: 'Comportement des animaux (migration, hibernation, formes de résistance et métamorphoses), comportement des végétaux (plantes vivaces avec perte des feuilles et organes souterrains, plantes annuelles survivant par graines).', lessonData: m.LESSON_5_SVT_6EME },
        { id: 'lecon-6', title: "LEÇON 6 : L'ORIGINE DE LA MATIÈRE VIVANTE DES ÊTRES VIVANTS", type: 'cours', badge: 'Texte intégral officiel', description: 'Producteurs primaires autotrophes (photosynthèse, eau, sels minéraux, CO₂ et soleil), producteurs secondaires hétérotrophes (phytophages, zoophages), et rôle du recyclage de la matière par les décomposeurs du sol.', lessonData: m.LESSON_6_SVT_6EME },
        { id: 'lecon-7', title: 'LEÇON 7 : LES COMPOSANTS DES ÊTRES VIVANTS', type: 'cours', badge: 'Texte intégral officiel', description: "Composants chimiques (minéraux : eau et sels ; organiques : glucides, lipides, protides, acides nucléiques), structure cellulaire (procaryotes et eucaryotes), niveaux d'organisation (cellule, tissu, organe, système, organisme) et spécificités des règnes.", lessonData: m.LESSON_7_SVT_6EME },
        { id: 'lecon-8', title: 'LEÇON 8 : LA NUTRITION CHEZ LES ANIMAUX', type: 'cours', badge: 'Texte intégral officiel', description: "Modes d'alimentation (herbivores, carnivores, omnivores, détritivores, parasites), étapes de la nutrition (ingestion, digestion mécanique/chimique, absorption, assimilation, égestion) et adaptations de l'appareil digestif.", lessonData: m.LESSON_8_SVT_6EME },
        { id: 'lecon-9', title: 'LEÇON 9 : LA NUTRITION CHEZ LES PLANTES', type: 'cours', badge: 'Texte intégral officiel', description: 'Nutrition autotrophe, éléments minéraux (poils absorbants) et CO₂ (stomates), photosynthèse (chloroplastes), circulation des sèves (xylème et phloème), réserves d’amidon et modes particuliers (parasites, carnivores).', lessonData: m.LESSON_9_SVT_6EME },
        { id: 'lecon-10', title: 'LEÇON 10 : LA REPRODUCTION CHEZ LES ÊTRES VIVANTS', type: 'cours', badge: 'Texte intégral officiel', description: 'Reproduction asexuée (scissiparité, bourgeonnement, fragmentation, sporulation, multiplication végétative) et reproduction sexuée (gamétogenèse, fécondation interne/externe, oviparité, viviparité, pollinisation) avec tableau comparatif.', lessonData: m.LESSON_10_SVT_6EME },
        { id: 'lecon-11', title: 'LEÇON 11 : LA CLASSIFICATION DES ÊTRES VIVANTS', type: 'cours', badge: 'Texte intégral officiel', description: 'Nomenclature binomiale de Linné, les 5 grands règnes (Monères, Protistes, Champignons, Végétaux, Animaux), les 7 niveaux hiérarchiques et critères distinctifs animaux vs végétaux.', lessonData: m.LESSON_11_SVT_6EME },
        { id: 'pdf-lecon-1', title: 'Fiche de cours PDF : Leçon 1 - Cadre de vie', type: 'ressource', badge: 'Format PDF imprimable', description: 'Support de cours complet à emporter hors-ligne pour réviser sans connexion.', link: '#' },
        { id: 'pdf-lecon-2', title: 'Fiche de cours PDF : Leçon 2 - Relations & Milieu', type: 'ressource', badge: 'Format PDF imprimable', description: 'Schémas complets des chaînes trophiques et adaptations des espèces au Sénégal.', link: '#' },
        { id: 'pdf-lecon-3', title: 'Fiche de cours PDF : Leçon 3 - Protection du cadre de vie', type: 'ressource', badge: 'Format PDF imprimable', description: "Fiche de synthèse éco-citoyenne, prévention du paludisme et respect de l'environnement.", link: '#' },
        { id: 'pdf-lecon-4', title: 'Fiche de cours PDF : Leçon 4 - Relations & Milieu de vie', type: 'ressource', badge: 'Format PDF imprimable', description: 'Chaînes alimentaires, relations biotiques, facteurs physiques et rôle anti-érosion.', link: '#' },
        { id: 'pdf-lecon-5', title: 'Fiche de cours PDF : Leçon 5 - Peuplement au cours des saisons', type: 'ressource', badge: 'Format PDF imprimable', description: 'Fiche de révision sur la migration, hibernation, plantes vivaces (bourgeons/bulbes) et annuelles.', link: '#' },
        { id: 'pdf-lecon-6', title: 'Fiche de cours PDF : Leçon 6 - Origine de la matière vivante', type: 'ressource', badge: 'Format PDF imprimable', description: 'Photosynthèse, autotrophie végétale, hétérotrophie animale et grand cycle de la matière.', link: '#' },
        { id: 'pdf-lecon-7', title: 'Fiche de cours PDF : Leçon 7 - Les composants des êtres vivants', type: 'ressource', badge: 'Format PDF imprimable', description: "Composants minéraux/organiques, cellule procaryote/eucaryote et niveaux d'organisation.", link: '#' },
        { id: 'pdf-lecon-8', title: 'Fiche de cours PDF : Leçon 8 - La nutrition chez les animaux', type: 'ressource', badge: 'Format PDF imprimable', description: 'Régimes alimentaires, étapes de digestion mécanique/chimique et adaptations anatomiques comparées.', link: '#' },
        { id: 'pdf-lecon-9', title: 'Fiche de cours PDF : Leçon 9 - La nutrition chez les plantes', type: 'ressource', badge: 'Format PDF imprimable', description: 'Nutrition autotrophe, bilan de la photosynthèse, sèves montante/descendante et stockage d’amidon.', link: '#' },
        { id: 'pdf-lecon-10', title: 'Fiche de cours PDF : Leçon 10 - La reproduction chez les êtres vivants', type: 'ressource', badge: 'Format PDF imprimable', description: 'Reproduction asexuée et sexuée, modes comparés, tableau synthétique et importance biologique.', link: '#' },
        { id: 'pdf-lecon-11', title: 'Fiche de cours PDF : Leçon 11 - La classification des êtres vivants', type: 'ressource', badge: 'Format PDF imprimable', description: 'Règles de Linné, caractéristiques des 5 règnes, 7 niveaux taxinomiques et clés de détermination.', link: '#' },
        { id: 'pdf-exercices-1', title: "Exercices et Schémas d'évaluation - Leçon 1", type: 'ressource', badge: 'Évaluation & corrigé', description: 'Questions de révision sur le biotope, la biocénose et identification des milieux au Sénégal.', link: '#' },
        { id: 'pdf-exercices-2', title: 'Exercices et Réseau trophique - Leçon 2', type: 'ressource', badge: 'Évaluation & corrigé', description: 'Exercices pratiques sur la chaîne alimentaire en savane et les symbioses végétales.', link: '#' },
        { id: 'pdf-exercices-3', title: 'Exercices et Gestes éco-citoyens - Leçon 3', type: 'ressource', badge: 'Évaluation & corrigé', description: "Études de cas sur les déchets, l'hygiène publique et les actions citoyennes au collège.", link: '#' },
        { id: 'pdf-exercices-4', title: 'Exercices et Relations biotiques - Leçon 4', type: 'ressource', badge: 'Évaluation & corrigé', description: 'Analyse de chaînes de nutrition (producteurs/consommateurs) et adaptations au biotope.', link: '#' },
        { id: 'pdf-exercices-5', title: 'Exercices et Saisons - Leçon 5', type: 'ressource', badge: 'Évaluation & corrigé', description: 'Classer les espèces selon leur adaptation (migration, hibernation, graines ou bourgeons).', link: '#' },
        { id: 'pdf-exercices-6', title: 'Exercices et Producteurs de matière - Leçon 6', type: 'ressource', badge: 'Évaluation & corrigé', description: 'Schématisation de la photosynthèse, régime phytophage/zoophage et recyclage par la litière.', link: '#' },
        { id: 'pdf-exercices-7', title: 'Exercices et Organisation du vivant - Leçon 7', type: 'ressource', badge: 'Évaluation & corrigé', description: 'Questions sur la matière minérale/organique, comparaison cellule animale/végétale et niveaux du vivant.', link: '#' },
        { id: 'pdf-exercices-8', title: 'Exercices et Appareil digestif - Leçon 8', type: 'ressource', badge: 'Évaluation & corrigé', description: 'Classification des régimes alimentaires, schéma de l’appareil digestif et transformation des nutriments.', link: '#' },
        { id: 'pdf-exercices-9', title: 'Exercices et Nutrition autotrophe - Leçon 9', type: 'ressource', badge: 'Évaluation & corrigé', description: 'Équation de la photosynthèse, sèves (xylème/phloème), poils absorbants et réserves d’amidon.', link: '#' },
        { id: 'pdf-exercices-10', title: 'Exercices et Reproduction comparée - Leçon 10', type: 'ressource', badge: 'Évaluation & corrigé', description: 'QCM et exercices sur la reproduction asexuée (scissiparité, bouturage) et sexuée (fécondation, oviparité, pollinisation).', link: '#' },
        { id: 'pdf-exercices-11', title: 'Exercices et Classification phylogénétique - Leçon 11', type: 'ressource', badge: 'Évaluation & corrigé', description: 'Exercices sur les 5 règnes, classement taxinomique de l’être humain, nom binomial et distinction animaux/végétaux.', link: '#' },
      ],
    };
  } else if (subject === 'SVT' && className === '5ème') {
    const m = await import('./courses_5eme_svt_index');
    result = { items: m.COURSES_SVT_5EME, meta: { parts: m.SVT_5EME_FILTER_THEMES } };
  } else if (subject === 'SVT' && className === '4ème') {
    const m = await import('./courses_4eme_svt_index');
    result = { items: m.COURSES_SVT_4EME, meta: { parts: m.SVT_4EME_FILTER_THEMES } };
  } else if (subject === 'SVT' && className === '3ème') {
    const m = await import('./courses_3eme_svt_index');
    result = { items: m.COURSES_SVT_3EME, meta: { parts: m.SVT_3EME_FILTER_THEMES } };
  } else if (subject === 'SVT' && (className === 'Seconde' || className === '2nde')) {
    const m = await import('./courses_2nde_svt_index');
    result = { items: m.COURSES_SVT_2NDE, meta: { parts: m.SVT_2NDE_FILTER_THEMES } };
  } else if (subject === 'SVT' && (className === 'Première' || className === '1ère')) {
    const m = await import('./courses_1ere_svt_index');
    const items =
      subTabs.svt1ereTab === 'S1' ? m.COURSES_SVT_1ERE_S1 :
      subTabs.svt1ereTab === 'L1' ? m.COURSES_SVT_1ERE_L1 :
      subTabs.svt1ereTab === 'L2' ? m.COURSES_SVT_1ERE_L2 :
      m.COURSES_SVT_1ERE_S2;
    result = { items, meta: { tabs: m.SVT_1ERE_TABS, parts: m.SVT_1ERE_S2_PARTS } };
  } else if (subject === 'SVT' && (className === 'Terminale' || className === 'Tle')) {
    const m = await import('./courses_tle_svt_index');
    result = {
      items: subTabs.svtTleTab === 'L' ? m.COURSES_SVT_TLE_L : m.COURSES_SVT_TLE_S,
      meta: { tabs: m.SVT_TLE_TABS, parts: m.SVT_TLE_S_PARTS, partsAlt: m.SVT_TLE_L_PARTS },
    };
  }
  // Français
  else if (subject === 'Français' && className === '6ème') {
    const m = await import('./courses');
    result = {
      meta: {},
      items: [
        { id: 'lecon-1-francais-6eme', title: 'LEÇON 1 : INTRODUCTION À LA PHONÉTIQUE – SONS ET LETTRES', type: 'cours', badge: 'Texte intégral officiel', description: "Distinction graphie (lettre) et phonème (son), Alphabet Phonétique International (API), voyelles (16), consonnes (17), semi-voyelles (3), tableau des pièges et exercices d'application.", lessonData: m.LESSON_1_FRANCAIS_6EME },
        { id: 'lecon-2-francais-6eme', title: 'LEÇON 2 : LES VOYELLES ORALES ET NASALES', type: 'cours', badge: 'Texte intégral officiel', description: 'Rôle du voile du palais, les 12 voyelles orales, les 4 voyelles nasales ([ɛ̃], [ɑ̃], [ɔ̃], [œ̃]), tests physiologiques et exercices de classement.', lessonData: m.LESSON_2_FRANCAIS_6EME },
        { id: 'lecon-3-francais-6eme', title: 'LEÇON 3 : LES CONSONNES ET LES SEMI-VOYELLES (SEMI-CONSONNES)', type: 'cours', badge: 'Texte intégral officiel', description: "Consonnes sourdes vs sonores (vibration des cordes vocales), consonnes nasales et liquides, les 3 semi-voyelles ([j], [w], [ɥ]) et exercices d'identification.", lessonData: m.LESSON_3_FRANCAIS_6EME },
        { id: 'lecon-4-francais-6eme', title: 'LEÇON 4 : LES FORMES DE PHRASES', type: 'cours', badge: 'Texte intégral officiel', description: "Forme affirmative vs forme négative, mots et locutions de négation (ne... pas/plus/jamais/rien/personne), place selon le temps, transformation des déterminants en de/d' et exercices.", lessonData: m.LESSON_4_FRANCAIS_6EME },
        { id: 'lecon-5-francais-6eme', title: 'LEÇON 5 : LES CONSTITUANTS DE LA PHRASE SIMPLE (GNS ET GV)', type: 'cours', badge: 'Texte intégral officiel', description: "Définition (Phrase = GNS + GV), composition du Groupe Nominal Sujet, structures du Groupe Verbal (verbe intransitif, verbe transitif avec COD/COI, verbe d'état avec attribut) et exercices.", lessonData: m.LESSON_5_FRANCAIS_6EME },
        { id: 'lecon-6-francais-6eme', title: 'LEÇON 6 : LE SUJET DU VERBE (GRAMMAIRE)', type: 'cours', badge: 'Texte intégral officiel', description: "Rôle et accord en personne/nombre, méthode pour identifier le sujet (« Qui est-ce qui ? » / « Qu'est-ce qui ? »), classes grammaticales (GN, nom propre, pronom, infinitif) et exercices d'application.", lessonData: m.LESSON_6_FRANCAIS_6EME },
        { id: 'lecon-7-francais-6eme', title: "LEÇON 7 : LE PRÉSENT DE L'INDICATIF DES VERBES DU 1ER ET 2ÈME GROUPE (CONJUGAISON)", type: 'cours', badge: 'Texte intégral officiel', description: "Emplois (présent, habitude, vérité générale), règles de formation et terminaisons des verbes en -er (-e, -es, -e, -ons, -ez, -ent) et en -ir (-is, -is, -it, -issons, -issez, -issent), avec exercices d'application.", lessonData: m.LESSON_7_FRANCAIS_6EME },
        { id: 'lecon-8-francais-6eme', title: 'LEÇON 8 : LES ADJECTIFS QUALIFICATIFS « ÉPITHÈTES » ET « ATTRIBUTS »', type: 'cours', badge: 'Texte intégral officiel', description: "Thème Paix et Tolérance : lecture suivie (Le petit lapin blanc), adjectifs épithètes vs attributs (verbes d'état), manipulation-recherche, conjugaison d'être et avoir au passé composé, structures et lexique.", lessonData: m.LESSON_8_FRANCAIS_6EME },
        { id: 'lecon-9-francais-6eme', title: "LEÇON 9 : LE PRÉSENT DE L'INDICATIF DES VERBES DU 3ÈME GROUPE (CONJUGAISON)", type: 'cours', badge: 'Texte intégral officiel', description: 'Caractéristiques des verbes irréguliers, modèles fréquents (-s/-s/-t), verbes en -dre et -tre, cas en -x (pouvoir/vouloir), tableau complet des auxiliaires et usuels (être, avoir, aller, faire, dire) et exercices.', lessonData: m.LESSON_9_FRANCAIS_6EME },
        { id: 'lecon-10-francais-6eme', title: 'LEÇON 10 : LA PHRASE INTERROGATIVE AVEC « QUE » ET INVERSION DU SUJET', type: 'cours', badge: 'Texte intégral officiel', description: "Thème Paix et Tolérance : l'interrogation avec le pronom « que » (COD), règles formelles de l'inversion du sujet (trait d'union, -t- euphonique), manipulation-recherche, structures et lexique.", lessonData: m.LESSON_10_FRANCAIS_6EME },
        { id: 'pdf-lecon-francais-global', title: 'Fiche de cours PDF : Synthèse complète de Français 6ème (Leçons 1 à 10)', type: 'ressource', badge: 'Format PDF imprimable', description: 'Fiches de synthèse complètes : phonétique (sons/lettres, voyelles, consonnes), syntaxe & grammaire (formes de phrases, GNS/GV, sujet, adjectifs épithètes/attributs, interrogation avec que et inversion) et conjugaison (présent 1er, 2ème, 3ème groupes, passé composé être/avoir).', link: '#' },
        { id: 'pdf-exercices-francais-phonetique', title: "Exercices d'application & Corrigés - Français 6ème", type: 'ressource', badge: 'Évaluation & corrigé', description: "Recueil complet d'évaluations avec corrigés : phonétique, transformation affirmative/négative, découpage GNS/GV, identification du sujet et conjugaison des 3 groupes de verbes.", link: '#' },
      ],
    };
  } else if (subject === 'Français' && className === '5ème') {
    const m = await import('./courses_5eme_francais_index');
    result = { items: m.COURSES_FRANCAIS_5EME, meta: {} };
  } else if (subject === 'Français' && className === '4ème') {
    const m = await import('./courses_4eme_francais_index');
    result = { items: m.COURSES_FRANCAIS_4EME, meta: {} };
  } else if (subject === 'Français' && className === '3ème') {
    const m = await import('./courses_3eme_francais_index');
    result = { items: m.COURSES_FRANCAIS_3EME, meta: { parts: m.FRANCAIS_3EME_PARTS } };
  } else if (subject === 'Français' && (className === 'Seconde' || className === '2nde')) {
    const m = await import('./courses_2nde_francais_index');
    result = { items: m.COURSES_FRANCAIS_2NDE, meta: { parts: m.FRANCAIS_2NDE_MODULES } };
  } else if (subject === 'Français' && (className === 'Première' || className === '1ère')) {
    const m = await import('./courses_1ere_francais_index');
    result = { items: m.COURSES_FRANCAIS_1ERE, meta: { parts: m.FRANCAIS_1ERE_PARTS } };
  } else if (subject === 'Français' && (className === 'Terminale' || className === 'Tle')) {
    const m = await import('./courses_tle_francais_index');
    result = { items: m.COURSES_FRANCAIS_TLE, meta: { parts: m.FRANCAIS_TLE_PARTS } };
  }
  // Éducation civique
  else if (subject === 'Éducation civique' && className === '6ème') {
    const m = await import('./courses_6eme_education_civique');
    result = { items: m.COURSES_EDUCATION_CIVIQUE_6EME, meta: { parts: m.CIVIQUE_6EME_CHAPTERS } };
  } else if (subject === 'Éducation civique' && className === '4ème') {
    const m = await import('./courses_4eme_education_civique');
    result = { items: m.COURSES_EDUCATION_CIVIQUE_4EME, meta: { parts: m.CIVIQUE_4EME_PARTS } };
  } else if (subject === 'Éducation civique' && className === '3ème') {
    const m = await import('./courses_3eme_education_civique');
    result = { items: m.COURSES_EDUCATION_CIVIQUE_3EME, meta: { parts: m.CIVIQUE_3EME_PARTS } };
  } else if (subject === 'Éducation civique') {
    const m = await import('./courses_5eme_education_civique');
    result = { items: m.COURSES_EDUCATION_CIVIQUE_5EME, meta: { parts: m.CIVIQUE_5EME_PARTS } };
  }
  // Anglais
  else if (subject === 'Anglais' && className === '6ème') {
    const m = await import('./courses_6eme_anglais');
    result = { items: m.COURSES_ANGLAIS_6EME, meta: {} };
  } else if (subject === 'Anglais' && className === '5ème') {
    const m = await import('./courses_5eme_anglais');
    result = { items: m.COURSES_ANGLAIS_5EME, meta: { parts: m.ANGLAIS_5EME_FILTER_PARTS } };
  } else if (subject === 'Anglais' && className === '4ème') {
    const m = await import('./courses_4eme_anglais');
    result = { items: m.COURSES_ANGLAIS_4EME, meta: { parts: m.ANGLAIS_4EME_FILTER_PARTS } };
  } else if (subject === 'Anglais' && className === '3ème') {
    const m = await import('./courses_3eme_anglais_index');
    result = { items: m.COURSES_ANGLAIS_3EME, meta: {} };
  } else if (subject === 'Anglais' && (className === 'Seconde' || className === '2nde')) {
    const m = await import('./courses_2nde_anglais_index');
    result = { items: m.COURSES_ANGLAIS_2NDE, meta: { parts: m.ANGLAIS_2NDE_PARTS } };
  } else if (subject === 'Anglais' && (className === 'Première' || className === '1ère')) {
    const m = await import('./courses_1ere_anglais_index');
    result = { items: m.COURSES_ANGLAIS_1ERE, meta: { parts: m.ANGLAIS_1ERE_PARTS } };
  } else if (subject === 'Anglais' && (className === 'Terminale' || className === 'Tle')) {
    const m = await import('./courses_tle_anglais_index');
    result = { items: m.COURSES_ANGLAIS_TLE, meta: { parts: m.ANGLAIS_TLE_PARTS } };
  }
  // Histoire
  else if (subject === 'Histoire' && className === '6ème') {
    const m = await import('./courses_6eme_histoire');
    result = { items: m.COURSES_HISTOIRE_6EME, meta: { parts: m.HISTOIRE_6EME_PARTS } };
  } else if (subject === 'Histoire' && className === '5ème') {
    const m = await import('./courses_5eme_histoire');
    result = { items: m.COURSES_HISTOIRE_5EME, meta: { parts: m.HISTOIRE_5EME_PARTS } };
  } else if (subject === 'Histoire' && className === '4ème') {
    const m = await import('./courses_4eme_histoire_index');
    result = { items: m.COURSES_HISTOIRE_4EME, meta: { parts: m.HISTOIRE_4EME_PARTS } };
  } else if (subject === 'Histoire' && className === '3ème') {
    const m = await import('./courses_3eme_histoire_index');
    result = { items: m.COURSES_HISTOIRE_3EME, meta: { parts: m.HISTOIRE_3EME_PARTS } };
  } else if (subject === 'Histoire' && (className === 'Seconde' || className === '2nde')) {
    const m = await import('./courses_2nde_histoire_index');
    result = { items: m.COURSES_HISTOIRE_2NDE, meta: { parts: m.HISTOIRE_2NDE_PARTS } };
  } else if (subject === 'Histoire' && (className === 'Première' || className === '1ère')) {
    const m = await import('./courses_1ere_histoire_index');
    result = { items: m.COURSES_HISTOIRE_1ERE, meta: { parts: m.HISTOIRE_1ERE_PARTS } };
  } else if (subject === 'Histoire' && (className === 'Terminale' || className === 'Tle')) {
    const m = await import('./courses_tle_histoire_index');
    result = { items: m.COURSES_HISTOIRE_TLE, meta: { parts: m.HISTOIRE_TLE_PARTS } };
  } else if (subject === 'Histoire') {
    result = {
      meta: {},
      items: [
        { id: 'hist-lecon-1', title: "LEÇON 1 : INTRODUCTION À L'HISTOIRE ET SES SOURCES", type: 'cours', badge: 'Programme officiel sénégalais', description: "Définition, objet de l'histoire, importance de la chronologie et étude des sources (orales, écrites, matérielles et archéologiques au Sénégal).", content: "L'Histoire est l'étude du passé des sociétés humaines. Elle s'appuie sur la tradition orale africaine, les vestiges archéologiques et les écrits pour reconstituer la mémoire et comprendre le présent." },
        { id: 'hist-lecon-2', title: 'LEÇON 2 : LA PRÉHISTOIRE ET LES PREMIERS PEUPLEMENTS', type: 'cours', badge: 'Programme officiel sénégalais', description: "Le Paléolithique, le Néolithique, la métallurgie et les grands sites archéologiques préhistoriques du Sénégal et de l'Afrique de l'Ouest.", content: "L'Afrique est le berceau de l'Humanité. Cette leçon retrace l'évolution des premiers hominidés, la fabrication des outils en pierre taillée puis polie, et les débuts de l'agriculture et de l'élevage." },
        { id: 'pdf-hist-1', title: `Fiche de synthèse PDF : Repères chronologiques d'Histoire - Classe de ${className}`, type: 'ressource', badge: 'Format PDF imprimable', description: "Frises chronologiques, définitions clés et méthodes d'analyse de documents historiques.", link: '#' },
        { id: 'pdf-hist-2', title: `Devoirs & Sujets types d'Histoire - ${className}`, type: 'ressource', badge: 'Évaluation & corrigé', description: 'Questions de cours, commentaires de documents et sujets de dissertation guidés.', link: '#' },
      ],
    };
  }
  // Géographie
  else if (subject === 'Géographie' && className === '6ème') {
    const m = await import('./courses_6eme_geographie');
    result = { items: m.COURSES_GEOGRAPHIE_6EME, meta: { parts: m.GEOGRAPHIE_6EME_FILTER_PARTS } };
  } else if (subject === 'Géographie' && className === '5ème') {
    const m = await import('./courses_5eme_geographie');
    result = { items: m.COURSES_GEOGRAPHIE_5EME, meta: { parts: m.GEOGRAPHIE_5EME_FILTER_PARTS } };
  } else if (subject === 'Géographie' && className === '4ème') {
    const m = await import('./courses_4eme_geographie');
    result = { items: m.COURSES_GEOGRAPHIE_4EME, meta: { parts: m.GEOGRAPHIE_4EME_FILTER_PARTS } };
  } else if (subject === 'Géographie' && className === '3ème') {
    const m = await import('./courses_3eme_geographie_index');
    result = { items: m.COURSES_3EME_GEOGRAPHIE, meta: { parts: m.GEOGRAPHIE_3EME_PARTS } };
  } else if (subject === 'Géographie' && (className === 'Seconde' || className === '2nde')) {
    const m = await import('./courses_2nde_geographie_index');
    result = { items: m.COURSES_GEOGRAPHIE_2NDE, meta: { parts: m.GEOGRAPHIE_2NDE_PARTS } };
  } else if (subject === 'Géographie' && (className === 'Première' || className === '1ère')) {
    const m = await import('./courses_1ere_geographie_index');
    result = { items: m.COURSES_GEOGRAPHIE_1ERE, meta: { parts: m.GEOGRAPHIE_1ERE_FILTER_PARTS } };
  } else if (subject === 'Géographie' && (className === 'Terminale' || className === 'Tle')) {
    const m = await import('./courses_tle_geographie_index');
    result = { items: m.COURSES_GEOGRAPHIE_TLE, meta: { parts: m.GEOGRAPHIE_TLE_PARTS } };
  } else if (subject === 'Géographie') {
    result = {
      meta: {},
      items: [
        { id: 'geo-senegal-interactive-map', title: 'CARTE INTERACTIVE : LE SÉNÉGAL PHYSIQUE, ADMINISTRATIF & CLIMATIQUE', type: 'cours', badge: 'Outil interactif officiel', description: 'Module cartographique complet : 14 régions administratives et leurs chefs-lieux, relief (Mamelles, Ferlo, Fouta-Djalon), hydrographie (fleuves Sénégal, Gambie, Casamance) et zones climatiques (Sahélien, Soudanien, Subguinéen).', content: "Module interactif officiel du Sénégal pour les cours de géographie et d'éveil civique." },
        { id: 'geo-lecon-1', title: "LEÇON 1 : LA TERRE DANS L'UNIVERS : REPÈRES ET COORDONNÉES", type: 'cours', badge: 'Programme officiel sénégalais', description: 'Forme et dimensions de la Terre, mouvements de rotation et révolution, méridiens, parallèles, latitude et longitude.', content: "La Terre, planète du système solaire, possède des caractéristiques uniques. Cette leçon permet d'apprendre à se situer sur le globe et sur les cartes grâce aux coordonnées géographiques." },
        { id: 'geo-lecon-2', title: 'LEÇON 2 : LES GRANDS ENSEMBLES CLIMATIQUES ET LA BIOGÉOGRAPHIE', type: 'cours', badge: 'Programme officiel sénégalais', description: 'Les zones climatiques mondiales (chaudes, tempérées, froides), le climat sahélien et soudanien au Sénégal, et les grands biomes végétaux.', content: "Étude des facteurs du climat (température, précipitations, vents) et de leur influence directe sur les paysages, les cours d'eau et la vie des populations." },
        { id: 'pdf-geo-1', title: `Fiche de cartographie PDF - Classe de ${className}`, type: 'ressource', badge: 'Format PDF imprimable', description: "Fonds de cartes à compléter, légendes normalisées et lecture d'échelles cartographiques.", link: '#' },
        { id: 'pdf-geo-2', title: `Exercices pratiques de Géographie - ${className}`, type: 'ressource', badge: 'Évaluation & corrigé', description: "Construction de graphiques ombrothermiques, calculs d'échelles et localisation spatiale.", link: '#' },
      ],
    };
  }
  // Mathématiques
  else if (subject === 'Mathématiques' && className === '6ème') {
    const m = await import('./courses_6eme_math');
    result = { items: m.COURSES_MATH_6EME, meta: { parts: m.MATH_6EME_FILTER_CHAPTERS } };
  } else if (subject === 'Mathématiques' && className === '5ème') {
    const m = await import('./courses_5eme_math_index');
    result = { items: m.COURSES_MATH_5EME, meta: { parts: m.MATH_5EME_FILTER_THEMES } };
  } else if (subject === 'Mathématiques' && className === '4ème') {
    const m = await import('./courses_4eme_math_index');
    result = { items: m.COURSES_MATH_4EME, meta: { parts: m.MATH_4EME_FILTER_THEMES } };
  } else if (subject === 'Mathématiques' && className === '3ème') {
    const m = await import('./courses_3eme_math_index');
    result = { items: m.COURSES_MATH_3EME, meta: { parts: m.MATH_3EME_FILTER_THEMES } };
  } else if (subject === 'Mathématiques' && (className === 'Seconde' || className === '2nde')) {
    const m = await import('./courses_2nde_math_l_index');
    result = { items: m.COURSES_MATH_2NDE_L, meta: { parts: m.MATH_2NDE_L_PARTS } };
  } else if (subject === 'Mathématiques' && (className === 'Première' || className === '1ère')) {
    const m = await import('./courses_1ere_math_index');
    result = {
      items: subTabs.math1ereTab === 'L' ? m.COURSES_MATH_1ERE_L_LIST : m.COURSES_MATH_1ERE_S_LIST,
      meta: { tabs: m.MATH_1ERE_TABS, parts: m.MATH_1ERE_L_PARTS, partsAlt: m.MATH_1ERE_S_PARTS },
    };
  } else if (subject === 'Mathématiques' && (className === 'Terminale' || className === 'Tle')) {
    const m = await import('./courses_tle_math_index');
    result = {
      items: subTabs.mathTleTab === 'L' ? m.COURSES_MATH_TLE_L : m.COURSES_MATH_TLE_S,
      meta: { tabs: m.MATH_TLE_TABS, parts: m.MATH_TLE_S_PARTS, partsAlt: m.MATH_TLE_L_PARTS },
    };
  }
  // Physique-Chimie
  else if (subject === 'Physique-Chimie' && className === '4ème') {
    const m = await import('./courses_4eme_pc_index');
    result = { items: m.COURSES_PC_4EME, meta: { parts: m.PC_4EME_FILTER_THEMES } };
  } else if (subject === 'Physique-Chimie' && className === '3ème') {
    const m = await import('./courses_3eme_pc_index');
    result = { items: m.COURSES_PC_3EME, meta: { parts: m.PC_3EME_FILTER_THEMES } };
  } else if (subject === 'Physique-Chimie' && (className === 'Seconde' || className === '2nde')) {
    if (series === 'L') {
      const m = await import('./courses_2nde_pc_l_index');
      result = { items: m.COURSES_PC_2NDE_L, meta: { parts: m.PC_2NDE_L_PARTS } };
    } else {
      const m = await import('./courses_2nde_pc_s_index');
      result = { items: m.COURSES_PC_2NDE_S, meta: { parts: m.PC_2NDE_S_PARTS } };
    }
  } else if (subject === 'Physique-Chimie' && (className === 'Première' || className === '1ère')) {
    if (series === 'L' || series === 'L1' || series === 'L2') {
      const m = await import('./courses_1ere_pc_l_index');
      result = { items: m.COURSES_PC_1ERE_L, meta: { parts: m.PC_1ERE_L_PARTS } };
    } else {
      const m = await import('./courses_1ere_pc_s_index');
      result = { items: m.COURSES_PC_1ERE_S, meta: { parts: m.PC_1ERE_S_PARTS } };
    }
  } else if (subject === 'Physique-Chimie' && (className === 'Terminale' || className === 'Tle')) {
    const m = await import('./courses_tle_pc_index');
    result = {
      items: subTabs.pcTleTab === 'L' ? m.COURSES_PC_TLE_L : m.COURSES_PC_TLE_S,
      meta: { tabs: m.PC_TLE_TABS, parts: m.PC_TLE_S_PARTS, partsAlt: m.PC_TLE_L_PARTS },
    };
  }
  // Philosophie
  else if (subject === 'Philosophie') {
    const m = await import('./courses_1ere_philo_index');
    result = { items: m.COURSES_PHILOSOPHIE_1ERE, meta: { parts: m.PHILOSOPHIE_1ERE_PARTS } };
  }
  // Économie
  else if (subject === 'Économie') {
    if (className === 'Terminale' || className === 'Tle') {
      const m = await import('./courses_tle_economie');
      result = { items: m.COURSES_ECONOMIE_TLE, meta: { parts: m.ECONOMIE_TLE_PARTS } };
    } else {
      const m = await import('./courses_1ere_economie');
      result = { items: m.COURSES_ECONOMIE_1ERE, meta: { parts: m.ECONOMIE_1ERE_PARTS } };
    }
  }
  // Espagnol
  else if (subject === 'Espagnol') {
    if (className === '4ème') {
      const m = await import('./courses_espagnol_college');
      result = { items: m.COURSES_ESPAGNOL_4EME, meta: { parts: m.ESPAGNOL_4EME_PARTS } };
    } else if (className === '3ème') {
      const m = await import('./courses_espagnol_college');
      result = { items: m.COURSES_ESPAGNOL_3EME, meta: { parts: m.ESPAGNOL_3EME_PARTS } };
    } else if (className === 'Seconde' || className === '2nde') {
      const m = await import('./courses_espagnol_lycee');
      result = { items: m.COURSES_ESPAGNOL_2NDE, meta: { parts: m.ESPAGNOL_2NDE_PARTS } };
    } else if (className === 'Première' || className === '1ère') {
      const m = await import('./courses_espagnol_lycee');
      result = { items: m.COURSES_ESPAGNOL_1ERE, meta: { parts: m.ESPAGNOL_1ERE_PARTS } };
    } else if (className === 'Terminale' || className === 'Tle') {
      const m = await import('./courses_espagnol_lycee');
      result = { items: m.COURSES_ESPAGNOL_TLE, meta: { parts: m.ESPAGNOL_TLE_PARTS } };
    } else {
      const m = await import('./courses_espagnol_college');
      result = { items: m.COURSES_ESPAGNOL_4EME, meta: { parts: m.ESPAGNOL_4EME_PARTS } };
    }
  }

  if (!result) {
    result = {
      meta: {},
      items: [
        {
          id: 'cours-gen-1',
          title: `LEÇON 1 : FONDEMENTS EN ${subject.toUpperCase()}`,
          type: 'cours',
          badge: 'Programme sénégalais',
          description: `Cours fondamental pour la classe de ${className} ${series ? `(Série ${series})` : ''}.`,
          content: `Bienvenue dans le programme officiel de ${subject}. Les chapitres et les fichiers PDF sont préparés selon le cursus sénégalais.`,
        },
        {
          id: 'res-gen-1',
          title: `Recueil d'exercices & Annales PDF - ${subject}`,
          type: 'ressource',
          badge: 'Fichier PDF',
          description: "Fiche d'entraînement et synthèse pour préparer les devoirs et examens.",
          link: '#',
        },
      ],
    };
  }

  cache.set(key, result);
  return result;
}
