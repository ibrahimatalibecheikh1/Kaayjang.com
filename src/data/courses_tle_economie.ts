// =========================================================================
// COURS COMPLETS D'ÉCONOMIE - CLASSE DE TERMINALE L (SÉRIE L1, L2, L)
// Conforme au programme officiel de l'Office du Baccalauréat de la République du Sénégal
// 8 Chapitres distincts comprenant chacun leurs leçons intégrales SANS RÉSUMÉ
// =========================================================================

import { ContentData, LessonContent } from './courses';

// -------------------------------------------------------------------------
// CHAPITRE I : LA CROISSANCE ÉCONOMIQUE ET SES MESURES
// -------------------------------------------------------------------------

export const LESSON_1_ECO_TLE: LessonContent = {
  id: 'eco-tle-ch1-lecon-1',
  number: 'Leçon 1',
  title: 'Définition, Formes et Calculs du Produit Intérieur Brut (PIB)',
  subject: 'Économie',
  classLevel: 'Terminale L',
  module: 'Chapitre I : La Croissance Économique et ses Mesures',
  level: 'Terminale (Série L)',
  readTime: '26 min',
  description: 'Définition de la croissance (François Perroux), expansion versus récession, calcul officiel du PIB par les trois optiques (production, dépenses, revenus), PIB nominal versus PIB réel en volume.',
  introduction: 'La croissance économique est l\'objectif prioritaire affiché par tous les gouvernements de la planète. Au Sénégal, chaque débat budgétaire à l\'Assemblée Nationale s\'articule autour du taux de croissance du PIB prévisionnel. Mais qu\'est-ce que la croissance au sens économique scientifique ? Comment se calcule techniquement le PIB et pourquoi est-il impératif de distinguer la hausse de la production de la simple inflation des prix ? Cette leçon pose les bases indispensables du programme de Terminale L.',
  sections: [
    {
      title: 'I. Définition et caractéristiques de la croissance économique',
      subsections: [
        {
          subtitle: 'A. La définition de référence de François Perroux',
          content: [
            'L\'économiste français François Perroux définit la croissance comme : « L\'augmentation soutenue pendant une ou plusieurs périodes longues d\'un indicateur de dimension : pour une nation, le produit global net en termes réels ».',
            'Cette définition pose trois critères fondamentaux :',
            '1. Un phénomène quantitatif mesurable (hausse du volume de biens et services produits).',
            '2. Un phénomène durable et cumulatif (sur plusieurs années ou trimestres consécutifs, et non un simple sursaut passager d\'un mois).',
            '3. Une grandeur réelle (exprimée à prix constants, c\'est-à-dire corrigée de la hausse des prix).',
            'Distinction essentielle :',
            '- L\'expansion : Phénomène conjoncturel de courte durée caractérisé par une hausse temporaire de la production.',
            '- La croissance : Mouvement structurel de longue période transformant les capacités productives d\'un pays.',
            '- La récession : Ralentissement du rythme de la croissance ou recul du PIB pendant au moins deux trimestres consécutifs.',
            '- La dépression : Chute grave et prolongée de la production accompagnée d\'un effondrement des prix et d\'une explosion du chômage.'
          ]
        }
      ]
    },
    {
      title: 'II. La mesure officielle de la croissance : Le Produit Intérieur Brut (PIB)',
      subsections: [
        {
          subtitle: 'A. Définition du PIB',
          content: [
            'Le PIB est l\'agrégat de la Comptabilité Nationale mesurant la valeur monétaire totale de tous les biens et services finaux produits sur le territoire économique d\'un pays donné au cours d\'une année, quelle que soit la nationalité des producteurs (critère de territorialité résidentielle).'
          ]
        },
        {
          subtitle: 'B. Les trois optiques officielles de calcul du PIB',
          content: [
            'Selon le Système de Comptabilité Nationale (SCN), le PIB peut être évalué selon trois approches équivalentes :',
            '1. L\'optique Production : Somme des valeurs ajoutées brutes (VAB) de toutes les branches d\'activité + Impôts sur les produits (TVA, taxes douanières) - Subventions sur les produits.',
            'PIB = Σ VAB + (Impôts sur produits - Subventions sur produits).',
            '2. L\'optique Dépenses (ou Demande globale) : Somme des emplois finaux intérieurs et extérieurs :',
            'PIB = Dépenses de consommation finale des ménages et APU (C) + Formation Brute de Capital Fixe / Investissement (FBCF) + Variation des stocks (ΔS) + Exportations (X) - Importations (M).',
            '3. L\'optique Revenus : Somme des revenus distribués lors de la production :',
            'PIB = Rémunération des salariés (salaires + cotisations) + Excédent Brut d\'Exploitation des entreprises (EBE / profits) + Revenus mixtes des indépendants + Impôts sur la production et les importations - Subventions d\'exploitation.'
          ]
        },
        {
          subtitle: 'C. PIB Nominal versus PIB Réel : Déflater le PIB',
          content: [
            '1. PIB nominal (ou à prix courants / en valeur) : Évalué avec les prix en vigueur de l\'année en cours. Il peut augmenter soit parce que la nation a produit plus de biens réels, soit simplement parce que les prix ont augmenté (inflation).',
            '2. PIB réel (ou à prix constants / en volume) : Évalué en utilisant les prix d\'une année de base fixe. Il élimine l\'effet de l\'inflation et mesure l\'augmentation physique réelle des richesses produites.',
            'Formule mathématique : PIB Réel = (PIB Nominal / Indice des Prix ou Déflateur du PIB) × 100.',
            'Taux de croissance annuel réel = [(PIB Réel de l\'année N - PIB Réel de l\'année N-1) / PIB Réel de l\'année N-1] × 100.'
          ]
        }
      ]
    }
  ],
  summary: [
    'La croissance économique est l\'augmentation durable et cumulative de la production réelle d\'un pays.',
    'Le PIB mesure la valeur de la production intérieure selon 3 optiques : Production (somme des VA), Dépenses (C + I + X - M) et Revenus.',
    'Le PIB réel corrige le PIB nominal des effets de l\'inflation pour mesurer l\'enrichissement matériel effectif.',
    'Le taux de croissance économique annuel se calcule à partir du PIB réel en volume.'
  ],
  vocabulary: [
    { word: 'Croissance économique', definition: 'Augmentation soutenue et durable de la production globale réelle de biens et services au cours d\'une période prolongée.' },
    { word: 'PIB (Produit Intérieur Brut)', definition: 'Valeur monétaire totale des biens et services finaux créés par l\'ensemble des agents résidents sur le sol national au cours d\'une année.' },
    { word: 'PIB réel (en volume)', definition: 'PIB mesuré à prix constants, débarrassé de l\'effet déformant de la hausse générale des prix (inflation).' }
  ],
  exercises: [
    {
      question: 'En 2023, le PIB nominal d\'un pays d\'Afrique de l\'Ouest s\'élevait à 15 000 milliards de FCFA. En 2024, le PIB nominal passe à 16 500 milliards de FCFA, tandis que les prix ont augmenté de 4% (indice des prix = 104). Calculez le PIB réel de 2024 puis le taux de croissance réel.',
      correction: '1) PIB Réel 2024 = (16 500 / 104) × 100 = 15 865,38 milliards de FCFA. 2) Taux de croissance réel = [(15 865,38 - 15 000) / 15 000] × 100 = (865,38 / 15 000) × 100 = +5,77%.'
    }
  ]
};

export const LESSON_2_ECO_TLE: LessonContent = {
  id: 'eco-tle-ch1-lecon-2',
  number: 'Leçon 2',
  title: 'Les Sources et Moteurs de la Croissance : Progrès Technique et Facteurs',
  subject: 'Économie',
  classLevel: 'Terminale L',
  module: 'Chapitre I : La Croissance Économique et ses Mesures',
  level: 'Terminale (Série L)',
  readTime: '25 min',
  description: 'Croissance extensive versus intensive, rôle du progrès technique et de l\'innovation selon Joseph Schumpeter (destruction créatrice), modèle de Solow et théories de la croissance endogène (Romer, Lucas, Barro).',
  introduction: 'Qu\'est-ce qui explique qu\'un pays s\'enrichisse au fil des décennies ? Est-ce simplement parce qu\'il compte plus de travailleurs et plus de machines, ou parce qu\'il produit plus intelligemment grâce à l\'innovation et à la science ? Cette leçon analyse les mécanismes profonds qui propulsent la croissance économique : la distinction entre croissance extensive et intensive, le modèle de Robert Solow et la théorie de la destruction créatrice de Joseph Schumpeter.',
  sections: [
    {
      title: 'I. Croissance extensive versus Croissance intensive',
      subsections: [
        {
          subtitle: 'A. La croissance extensive',
          content: [
            'La croissance extensive est obtenue par la simple augmentation de la quantité physique des facteurs de production utilisés :',
            '- Augmentation du facteur travail (croissance démographique, allongement de l\'âge de la retraite, flux d\'immigration).',
            '- Augmentation du facteur capital (accumulation d\'équipements, construction de nouvelles usines).',
            'Limite de la croissance extensive : La loi des rendements décroissants énoncée par David Ricardo. Si l\'on augmente indéfiniment un seul facteur sans améliorer la technologie, la production supplémentaire obtenue par unité additionnelle finit par décliner inexorablement.'
          ]
        },
        {
          subtitle: 'B. La croissance intensive',
          content: [
            'La croissance intensive est obtenue par l\'élévation de l\'efficacité avec laquelle les facteurs de production sont combinés, c\'est-à-dire par la hausse de la Productivité Globale des Facteurs (PGF).',
            'Elle permet de produire davantage de biens avec la même quantité de travail et de capital grâce à l\'amélioration des techniques, une meilleure organisation du travail et une main-d\'œuvre mieux formée.'
          ]
        }
      ]
    },
    {
      title: 'II. Le Progrès Technique et l\'Innovation',
      subsections: [
        {
          subtitle: 'A. La théorie de Joseph Schumpeter et la « destruction créatrice »',
          content: [
            'Dans son œuvre majeure « Théorie de l\'évolution économique » (1911) et « Capitalisme, Socialisme et Démocratie » (1942), Schumpeter place l\'entrepreneur innovateur au cœur de la dynamique économique.',
            'Les 5 types d\'innovations selon Schumpeter :',
            '1. Innovation de produit : Lancement d\'un bien ou service entièrement nouveau (le smartphone, la voiture électrique).',
            '2. Innovation de procédé : Nouvelle méthode de fabrication ou de distribution réduisant les coûts (la chaîne d\'assemblage, l\'impression 3D).',
            '3. Innovation de débouché : Conquête d\'un nouveau marché géographique ou d\'une nouvelle clientèle.',
            '4. Innovation de matières premières : Découverte d\'une nouvelle source d\'énergie ou de matériaux (pétrole, énergies renouvelables solaires au Sénégal).',
            '5. Innovation d\'organisation : Nouvelle structure d\'entreprise ou management (le télétravail, les plateformes collaboratives).',
            'La Destruction Créatrice : Processus permanent par lequel les nouvelles technologies et les entreprises innovantes éliminent et rendent obsolètes les anciennes technologies et les entreprises archaïques (ex : le numérique a détruit la pellicule photo argentique).'
          ]
        },
        {
          subtitle: 'B. De Solow aux théories de la croissance endogène',
          content: [
            '1. Robert Solow (1956) : Dans le modèle néoclassique, le progrès technique est considéré comme « exogène » (tombé du ciel comme une manne extérieure inexpliquée appelée « résidu de Solow »).',
            '2. Les théories de la croissance endogène (années 1980) : Paul Romer, Robert Lucas et Robert Barro démontrent que le progrès technique est « endogène », c\'est-à-dire généré volontairement par l\'activité économique à travers :',
            '- L\'investissement en Recherche & Développement (R&D) et brevets (Romer).',
            '- L\'investissement en Capital Humain par l\'éducation et la santé (Lucas).',
            '- L\'investissement de l\'État en Infrastructures publiques structurantes (Barro).'
          ]
        }
      ]
    }
  ],
  summary: [
    'La croissance extensive repose sur l\'accumulation de facteurs ; la croissance intensive repose sur les gains de productivité (PGF).',
    'Schumpeter fait de l\'entrepreneur innovateur et de la destruction créatrice le moteur fondamental du capitalisme.',
    'Les 5 formes d\'innovations transforment continuellement les modes de production et de consommation.',
    'Les théories de la croissance endogène prouvent que l\'éducation, la recherche scientifique et les infrastructures publiques engendrent une croissance auto-entretenue.'
  ],
  vocabulary: [
    { word: 'Croissance extensive', definition: 'Croissance économique issue de l\'augmentation de la quantité brute de travail et de capital engagée.' },
    { word: 'Destruction créatrice', definition: 'Mouvement perpétuel par lequel les innovations remplacent les technologies et firmes obsolètes.' },
    { word: 'Croissance endogène', definition: 'Théorie selon laquelle la croissance est auto-générée par les investissements en capital humain, technologies et infrastructures publiques.' }
  ],
  exercises: [
    {
      question: 'Dissertation courte : En quoi les investissements publics de l\'État sénégalais dans les universités et les autoroutes favorisent-ils la croissance endogène ?',
      correction: 'L\'État sénégalais, en construisant des autoroutes (Ila Touba, autoroute de l\'Avenir) et des universités (UGB de Saint-Louis, Amadou Mahtar Mbow de Diamniadio), génère de puissantes « externalités positives ». Les autoroutes réduisent les coûts de transport pour les entreprises privées (Barro), tandis que les universités élèvent le capital humain et les compétences scientifiques des jeunes diplômés (Lucas). Ces gains de productivité stimulent durablement la croissance sans buter sur les rendements décroissants.'
    }
  ]
};

// -------------------------------------------------------------------------
// CHAPITRE II : CROISSANCE, DÉVELOPPEMENT ET DÉVELOPPEMENT DURABLE AU SÉNÉGAL
// -------------------------------------------------------------------------

export const LESSON_3_ECO_TLE: LessonContent = {
  id: 'eco-tle-ch2-lecon-3',
  number: 'Leçon 3',
  title: 'La Distinction Essentielle entre Croissance et Développement : Limites du PIB et IDH',
  subject: 'Économie',
  classLevel: 'Terminale L',
  module: 'Chapitre II : Développement et Modèle Sénégalais',
  level: 'Terminale (Série L)',
  readTime: '26 min',
  description: 'Analyse comparée croissance versus développement (François Perroux), limites environnementales et sociales du PIB/habitant, calcul et dimensions de l\'Indice de Développement Humain (IDH d\'Amartya Sen).',
  introduction: 'Un pays peut-il avoir un taux de croissance élevé de son PIB et voir en même temps sa population croupir dans la pauvreté, la maladie et l\'analphabétisme ? Malheureusement oui : la croissance économique n\'est qu\'une condition nécessaire, mais nullement suffisante, pour assurer le véritable épanouissement des populations. Cette leçon approfondit la distinction entre la croissance et le développement, critique les insuffisances du PIB et présente l\'Indice de Développement Humain (IDH).',
  sections: [
    {
      title: 'I. La distinction conceptuelle majeure : Croissance versus Développement',
      subsections: [
        {
          subtitle: 'A. Définitions comparées',
          content: [
            '1. La Croissance économique : Phénomène purement quantitatif mesurant l\'augmentation des volumes de richesses et de biens produits au cours d\'une période donnée.',
            '2. Le Développement selon François Perroux : « La combinaison des changements mentaux et sociaux d\'une population qui la rendent apte à faire croître, cumulativement et durablement, son produit réel global ».',
            'Le développement est un processus qualitatif multidimensionnel impliquant :',
            '- L\'élévation du niveau de santé et de l\'espérance de vie.',
            '- La généralisation de la scolarisation, de l\'alphabétisation et de la culture.',
            '- La réduction de la pauvreté absolue et des inégalités criantes.',
            '- L\'émancipation civique, l\'État de droit et le respect des libertés publiques.'
          ]
        },
        {
          subtitle: 'B. Les relations de causalité',
          content: [
            'La croissance fournit les ressources financières nécessaires pour financer les hôpitaux et les écoles ; mais si ces richesses sont confisquées par une élite restreinte ou pillées par la corruption, il y a « croissance sans développement » (croissance appauvrissante).',
            'Inversement, une population éduquée et en bonne santé devient plus productive, ce qui stimule la croissance future.'
          ]
        }
      ]
    },
    {
      title: 'II. Les limites du PIB comme indicateur de bien-être',
      subsections: [
        {
          subtitle: 'A. Ce que le PIB oublie ou compte mal',
          content: [
            '1. Il ignore la répartition des richesses : Un PIB par habitant de 1 500 dollars ne dit rien sur le fait qu\'une poignée d\'oligarques capte 70% du revenu national.',
            '2. Il ignore le travail domestique et l\'entraide familiale : Le travail bénévole des femmes au foyer n\'est pas comptabilisé.',
            '3. Il sous-estime le secteur informel : Au Sénégal, où l\'économie informelle représente près de 50% de la valeur ajoutée réelle, les statistiques du PIB officiel manquent une part majeure de l\'activité.',
            '4. Il ignore les destructions environnementales : Le PIB compte positivement la coupe de bois ou la pollution car elles génèrent des ventes de carburant ou de médicaments, sans déduire l\'épuisement des forêts ou des réserves halieutiques.'
          ]
        },
        {
          subtitle: 'B. L\'Indice de Développement Humain (IDH) du PNUD',
          content: [
            'Créé en 1990 par l\'économiste indien Amartya Sen (Prix Nobel) et le pakistanais Mahbub ul Haq pour le Programme des Nations Unies pour le Développement (PNUD).',
            'L\'IDH est une moyenne géométrique de trois dimensions fondamentales :',
            '1. Santé et longévité : Mesurée par l\'Espérance de vie à la naissance.',
            '2. Savoir et éducation : Mesurée par la durée moyenne de scolarisation des adultes de 25 ans et plus, et la durée attendue de scolarisation des enfants en âge d\'entrer à l\'école.',
            '3. Niveau de vie décent : Mesuré par le Revenu National Brut (RNB) par habitant exprimé en Parité de Pouvoir d\'Achat (PPA en dollars US).',
            'L\'IDH est compris entre 0 et 1 :',
            '- IDH très élevé : supérieur ou égal à 0,800',
            '- IDH élevé : entre 0,700 et 0,799',
            '- IDH moyen : entre 0,550 et 0,699',
            '- IDH faible : inférieur à 0,550 (où se situent encore plusieurs pays d\'Afrique subsaharienne).'
          ]
        }
      ]
    }
  ],
  summary: [
    'La croissance est un indicateur quantitatif de production ; le développement est une transformation qualitative sociale et humaine.',
    'Le PIB ne mesure ni les inégalités, ni le bien-être, ni la dégradation écologique.',
    'L\'IDH synthétise trois piliers universels : santé (espérance de vie), éducation (scolarisation) et revenu décent (RNB/hab en PPA).',
    'Amartya Sen démontre que le développement doit accroître les « capabilités » et libertés réelles des êtres humains.'
  ],
  vocabulary: [
    { word: 'Développement', definition: 'Transformation qualitative, sociale et institutionnelle permettant l\'amélioration durable du bien-être global d\'une population.' },
    { word: 'IDH', definition: 'Indicateur synthétique de 0 à 1 mesurant le niveau de développement humain à travers la santé, l\'éducation et le revenu par tête.' },
    { word: 'Parité de Pouvoir d\'Achat (PPA)', definition: 'Taux de conversion monétaire permettant d\'égaliser le pouvoir d\'achat de différentes devises pour un panier de biens identique.' }
  ],
  exercises: [
    {
      question: 'La Guinée équatoriale a longtemps eu un PIB par habitant comparable à celui de pays européens grâce au pétrole, mais son IDH restait dans la tranche faible. Expliquez ce paradoxe économique.',
      correction: 'Ce paradoxe illustre parfaitement la dissociation entre croissance et développement. Les colossales rentes pétrolières gonflaient artificiellement le PIB par habitant statistique, mais ces revenus étaient concentrés entre les mains des compagnies étrangères et d\'une infime minorité dirigeante sans être investis dans les écoles, les universités, les hôpitaux ou les réseaux d\'eau potable. Les indicateurs d\'espérance de vie et de scolarisation demeurant très bas, l\'IDH restait faible.'
    }
  ]
};

export const LESSON_4_ECO_TLE: LessonContent = {
  id: 'eco-tle-ch2-lecon-4',
  number: 'Leçon 4',
  title: 'Les Défis Structurels du Développement au Sénégal et le Plan Sénégal Émergent (PSE)',
  subject: 'Économie',
  classLevel: 'Terminale L',
  module: 'Chapitre II : Développement et Modèle Sénégalais',
  level: 'Terminale (Série L)',
  readTime: '27 min',
  description: 'Obstacles structurels au développement en Afrique de l\'Ouest, transition démographique, dépendance alimentaire, étude approfondie du Plan Sénégal Émergent (PSE) et transition énergétique/écologique.',
  introduction: 'Le Sénégal, à l\'instar de ses voisins de la sous-région, est engagé dans une course historique pour sortir de la dépendance et accéder au statut de pays émergent. Mais quels sont les freins structurels qui entravent le décollage économique ? Quels sont les axes stratégiques déployés par l\'État à travers le Plan Sénégal Émergent (PSE) et les nouvelles visions souverainistes ? Cette leçon examine les réalités économiques et sociales de la trajectoire sénégalaise.',
  sections: [
    {
      title: 'I. Les obstacles structurels au développement du Sénégal',
      subsections: [
        {
          subtitle: 'A. La pression démographique et l\'emploi des jeunes',
          content: [
            'Le Sénégal connaît une forte croissance démographique (environ 2,7% par an) avec une population très jeune : plus de 60% des Sénégalais ont moins de 25 ans.',
            'Chaque année, plus de 200 000 jeunes arrivent sur le marché de l\'emploi alors que le secteur formel moderne ne peut en absorber qu\'une fraction marginale, alimentant le sous-emploi et l\'émigration clandestine (« Barça ou Barsakh »).'
          ]
        },
        {
          subtitle: 'B. La dépendance alimentaire et la détérioration des termes de l\'échange',
          content: [
            'Le Sénégal reste tributaire des importations massives de denrées de base : riz blanc de brisure d\'Asie (plus d\'un million de tonnes importées par an), blé pour le pain et sucre, ce qui fragilise la balance commerciale.',
            'La détérioration des termes de l\'échange (théorie de Raul Prebisch et Hans Singer) : Le prix des matières premières exportées par les pays du Sud (arachide, phosphates) tend à baisser sur le long terme par rapport au prix des biens manufacturés et technologiques importés du Nord.'
          ]
        }
      ]
    },
    {
      title: 'II. La stratégie de développement : Le Plan Sénégal Émergent (PSE)',
      subsections: [
        {
          subtitle: 'A. La vision stratégique à l\'horizon 2035',
          content: [
            'Lancé en 2014, le PSE constitue le référentiel unique de la politique économique et sociale du Sénégal visant l\'émergence économique.',
            'Les trois piliers fondamentaux du PSE :',
            '1. Axe 1 : Transformation structurelle de l\'économie et croissance : Modernisation de l\'agriculture (autosuffisance en riz dans la vallée du fleuve), industrialisation, parcs industriels de Diamniadio, développement des infrastructures (TER, autoroutes, nouvel aéroport AIBD).',
            '2. Axe 2 : Capital humain, protection sociale et développement durable : Bourses de sécurité familiale (BSF), Couverture Maladie Universelle (CMU/SEN-CSU), renforcement de l\'enseignement technique et professionnel.',
            '3. Axe 3 : Gouvernance, institutions, paix et sécurité : Renforcement de la transparence financière, justice équitable et décentralisation (Acte III).'
          ]
        },
        {
          subtitle: 'B. Les nouveaux gisements d\'hydrocarbures et la transition durable',
          content: [
            'L\'exploitation du gaz naturel (champs de Grand Tortue Ahmeyim - GTA) et du pétrole (champ de Sangomar) amorcée en 2024 offre des recettes budgétaires majeures pour le Trésor public.',
            'Le défi majeur réside dans la prévention du « syndrome hollandais » (Dutch disease), où la rente pétrolière étouffe l\'agriculture et l\'industrie par l\'appréciation de la monnaie et la corruption.',
            'La loi sénégalaise sur le contenu local et la création du FONSIS (Fonds Souverain d\'Investissements Stratégiques) visent à réinvestir les rentes pétrolières dans les énergies renouvelables solaires et l\'industrialisation souveraine.'
          ]
        }
      ]
    }
  ],
  summary: [
    'Le Sénégal fait face à une transition démographique dynamique exigeant la création massive d\'emplois décents pour la jeunesse.',
    'La dépendance alimentaire à l\'égard du riz importé grève lourdement les réserves en devises.',
    'Le Plan Sénégal Émergent articule transformation industrielle, valorisation du capital humain et bonne gouvernance.',
    'L\'exploitation des hydrocarbures doit financer la diversification industrielle et l\'énergie propre en évitant le piège de la rente pétrolière.'
  ],
  vocabulary: [
    { word: 'Émergence économique', definition: 'Situation d\'un pays en développement qui connaît une croissance économique forte et rapide avec modernisation de ses structures.' },
    { word: 'Détérioration des termes de l\'échange', definition: 'Évolution défavorable du rapport entre le prix moyen des exportations et celui des importations d\'un pays.' },
    { word: 'Syndrome hollandais', definition: 'Déclin des secteurs productifs traditionnels (agriculture, manufacture) consécutif à l\'afflux massif de devises issues de l\'exploitation de ressources naturelles.' }
  ],
  exercises: [
    {
      question: 'Pourquoi l\'autosuffisance en riz dans la Vallée du Fleuve Sénégal est-elle considérée comme un enjeu stratégique de souveraineté économique ?',
      correction: 'Le Sénégal importe chaque année plus d\'un million de tonnes de riz, ce qui draine des centaines de milliards de FCFA à l\'extérieur et soumet le pays aux chocs d\'inflation mondiale ou aux fermetures de frontières des pays exportateurs d\'Asie. Atteindre l\'autosuffisance en riz local permet de conserver les devises nationales, de créer des dizaines de milliers d\'emplois ruraux stables et de garantir la sécurité alimentaire de la population.'
    }
  ]
};

// -------------------------------------------------------------------------
// CHAPITRE III : LES FLUCTUATIONS ET LES CRISES ÉCONOMIQUES MONDIALES
// -------------------------------------------------------------------------

export const LESSON_5_ECO_TLE: LessonContent = {
  id: 'eco-tle-ch3-lecon-5',
  number: 'Leçon 5',
  title: 'Les Phases du Cycle Économique et la Typologie des Grands Cycles',
  subject: 'Économie',
  classLevel: 'Terminale L',
  module: 'Chapitre III : Fluctuations et Crises Économiques',
  level: 'Terminale (Série L)',
  readTime: '25 min',
  description: 'Analyse des 4 phases du cycle conjoncturel (expansion, crise, récession, reprise) et étude des trois grands cycles périodiques : Kitchin (court), Juglar (moyen) et Kondratiev (long de 50 ans).',
  introduction: 'L\'histoire économique montre que la croissance n\'est jamais un fleuve tranquille s\'écoulant en ligne droite : elle avance par vagues successives d\'accélération et de ralentissement. Ces mouvements oscillatoires récurrents sont appelés « cycles économiques ». Cette leçon analyse les quatre temps d\'un cycle complet et passe en revue les grandes théories cycliques de Clément Juglar et Nikolaï Kondratiev.',
  sections: [
    {
      title: 'I. La mécanique des cycles économiques',
      subsections: [
        {
          subtitle: 'A. Définition selon Arthur Burns et Wesley Mitchell (1946)',
          content: [
            'Un cycle économique est une fluctuation récurrente mais non strictement périodique de l\'activité économique globale, observée dans les nations dont l\'activité est organisée principalement dans des entreprises privées.',
            'Un cycle complet se compose de l\'enchaînement de quatre phases distinctes.'
          ]
        },
        {
          subtitle: 'B. Les quatre phases successives d\'un cycle',
          content: [
            '1. L\'Expansion : Période d\'accélération de la production, de recul du chômage, de hausse des salaires et d\'optimisme des entreprises qui investissent massivement.',
            '2. La Crise (au sens strict de point de retournement) : Moment précis où la surchauffe économique se heurte à des goulots d\'étranglement (saturation des capacités productives, hausse des taux d\'intérêt, retournement brutal de la confiance).',
            '3. La Récession (ou Dépression) : Baisse du rythme de la production ou contraction absolue du PIB, accumulation d\'invendus, faillites d\'entreprises et explosion du chômage.',
            '4. La Reprise : Point bas où les stocks sont purgés, les taux d\'intérêt ont baissé et la demande redémarre sous l\'effet du renouvellement des équipements obsolètes.'
          ]
        }
      ]
    },
    {
      title: 'II. La typologie des grands cycles périodiques',
      subsections: [
        {
          subtitle: 'A. Les cycles majeurs de l\'histoire économique',
          content: [
            '1. Le cycle court de Joseph Kitchin (environ 3 à 4 ans) : Cycle mineur lié aux variations des stocks des entreprises.',
            '2. Le cycle des affaires de Clément Juglar (environ 7 à 10 ans) : Cycle majeur lié à l\'investissement matériel et aux fluctuations du crédit bancaire.',
            '3. Le cycle long de Nikolaï Kondratiev (environ 40 à 60 ans) : Cycle d\'un demi-siècle rythmé par les grandes révolutions technologiques :',
            '- 1er Kondratiev (1790-1840) : Machine à vapeur et industrie textile.',
            '- 2e Kondratiev (1840-1890) : Chemin de fer et acier.',
            '- 3e Kondratiev (1890-1940) : Électricité, chimie et automobile.',
            '- 4e Kondratiev (1945-1990) : Pétrole, électronique et aviation.',
            '- 5e Kondratiev (depuis 1990) : Technologies de l\'Information, Internet, IA et transition énergétique verte.'
          ]
        }
      ]
    }
  ],
  summary: [
    'L\'activité économique fluctue naturellement à travers des cycles composés de 4 phases : expansion, crise, récession, reprise.',
    'Le cycle Kitchin (3-4 ans) est fondé sur la gestion des stocks.',
    'Le cycle Juglar (7-10 ans) est lié aux cycles d\'investissement et de crédit.',
    'Le cycle long de Kondratiev (50 ans) est propulsé par les grappes d\'innovations technologiques majeures.'
  ],
  vocabulary: [
    { word: 'Cycle économique', definition: 'Période durant laquelle l\'activité économique accomplit une série complète de fluctuations comprenant expansion et récession.' },
    { word: 'Cycle Kondratiev', definition: 'Onde longue de l\'économie d\'environ 50 ans caractérisée par une phase A de prospérité et une phase B de ralentissement.' },
    { word: 'Point de retournement', definition: 'Moment critique où l\'économie bascule de l\'expansion vers la crise ou de la récession vers la reprise.' }
  ],
  exercises: [
    {
      question: 'Associez chaque phase du cycle économique à la situation correspondante de l\'emploi : 1. Expansion, 2. Récession, 3. Reprise.',
      correction: '1. Expansion : Baisse continue du taux de chômage et créations massives d\'emplois. 2. Récession : Gel des embauches, licenciements économiques et forte hausse du chômage. 3. Reprise : Stabilisation progressive du niveau de l\'emploi suivie d\'un timide redémarrage des embauches.'
    }
  ]
};

export const LESSON_6_ECO_TLE: LessonContent = {
  id: 'eco-tle-ch3-lecon-6',
  number: 'Leçon 6',
  title: 'L\'Étude des Grandes Crises Économiques : 1929, Chocs Pétroliers et Subprimes 2008',
  subject: 'Économie',
  classLevel: 'Terminale L',
  module: 'Chapitre III : Fluctuations et Crises Économiques',
  level: 'Terminale (Série L)',
  readTime: '26 min',
  description: 'Analyse comparée des séismes économiques majeurs : le Krach de Wall Street de 1929, la stagflation des chocs pétroliers de 1973/1979, et la crise financière des Subprimes de 2007-2008.',
  introduction: 'Lorsqu\'un cycle économique bascule dans la tourmente, il peut déboucher sur des crises systémiques dévastatrices aux répercussions planétaires. Pourquoi les marchés s\'effondrent-ils brutalement ? Comment les crises nées aux États-Unis ou au Moyen-Orient frappent-elles les pays africains ? Cette leçon analyse les mécanismes de propagation des trois crises économiques les plus marquantes de l\'époque contemporaine.',
  sections: [
    {
      title: 'I. La Grande Dépression de 1929 : Crise de surproduction et krach boursier',
      subsections: [
        {
          subtitle: 'A. Le « Jeudi Noir » du 24 octobre 1929',
          content: [
            'Dans les années 1920 (les « Roaring Twenties »), les États-Unis connaissent une spéculation boursière frénétique dopée par des achats d\'actions à crédit.',
            'Le 24 octobre 1929, la bulle spéculative éclate à la bourse de Wall Street : 13 millions de titres sont vendus à perte en une seule journée sans trouver d\'acheteurs.',
            'Conséquences immédiates : Faillites de milliers de banques américaines, effondrement de la production industrielle (-50%), chômage massif touchant 25% des actifs américains, et faillite de millions d\'agriculteurs.',
            'Propagation mondiale : Le retrait brutal des capitaux américains plonge l\'Europe dans la crise et prépare le terrain politique à la Seconde Guerre mondiale.'
          ]
        }
      ]
    },
    {
      title: 'II. Les chocs pétroliers de 1973 et 1979 : La découverte de la Stagflation',
      subsections: [
        {
          subtitle: 'A. Chocs d\'offre et crise du modèle fordiste',
          content: [
            '1. Premier choc pétrolier (1973) : À la suite de la guerre du Kippour, les pays arabes de l\'OPEP décident un embargo et quadruplent le prix du baril de brut.',
            '2. Deuxième choc pétrolier (1979) : La Révolution iranienne provoque un nouveau doublement des prix du pétrole.',
            'Conséquence théorique majeure : Apparition de la « Stagflation » (stagnation économique + chômage élevé + inflation galopante), un phénomène qui met en échec les politiques keynésiennes traditionnelles.'
          ]
        }
      ]
    },
    {
      title: 'III. La crise des Subprimes de 2007-2008 : La faillite financière mondiale',
      subsections: [
        {
          subtitle: 'A. Des crédits immobiliers toxiques à la crise bancaire',
          content: [
            'Les « subprimes » étaient des crédits hypothécaires à taux variables accordés à des ménages américains modestes et insolvables pour acheter des logements.',
            'La titrisation : Les banques ont regroupé ces crédits toxiques dans des produits financiers complexes vendus à des fonds d\'investissement du monde entier.',
            'En 2007, les prix de l\'immobilier américain chutent et les taux d\'intérêt montent : des millions de ménages ne peuvent plus rembourser.',
            'Le 15 septembre 2008, la prestigieuse banque d\'investissement Lehman Brothers fait faillite, déclenchant un gel complet du crédit interbancaire international et la pire récession mondiale depuis 1929.',
            'Impact sur le Sénégal et l\'Afrique : Chute des prix des matières premières, ralentissement des transferts d\'argent envoyés par la diaspora sénégalaise en Europe, et baisse des investissements directs étrangers (IDE).'
          ]
        }
      ]
    }
  ],
  summary: [
    'La crise de 1929 est née de la spéculation boursière et de la surproduction, menant à une dépression déflationniste généralisée.',
    'Les chocs pétroliers des années 1970 ont révélé la stagflation (inflation couplée au chômage).',
    'La crise des subprimes de 2008 est issue de la titrisation de crédits immobiliers toxiques et a failli anéantir le système bancaire mondial.',
    'Les pays en développement subissent ces crises mondiales par la baisse des prix d\'exportation et le tarissement des transferts de fonds de la diaspora.'
  ],
  vocabulary: [
    { word: 'Krach boursier', definition: 'Effondrement brutal et massif du cours des actions sur un ou plusieurs marchés financiers.' },
    { word: 'Stagflation', definition: 'Situation économique associant une croissance économique quasi nulle et un chômage élevé à une forte inflation des prix.' },
    { word: 'Titrisation', definition: 'Technique financière consistant à transformer des créances bancaires illiquides (crédits) en titres négociables sur les marchés financiers.' }
  ],
  exercises: [
    {
      question: 'Par quels canaux la crise financière mondiale des Subprimes de 2008 a-t-elle affecté les familles résidant au Sénégal ?',
      correction: 'La crise a frappé les ménages sénégalais par plusieurs canaux : 1) La baisse des transferts d\'argent envoyés par les émigrés sénégalais résidant en Italie, en Espagne et en France durement touchés par le chômage ; 2) La diminution de la demande internationale pour les exportations sénégalaises (tourisme, produits halieutiques) ; 3) Le resserrement des crédits bancaires intérieurs accordés aux PME nationales.'
    }
  ]
};

// -------------------------------------------------------------------------
// CHAPITRE IV : L'INFLATION ET LA RÉGULATION MONÉTAIRE
// -------------------------------------------------------------------------

export const LESSON_7_ECO_TLE: LessonContent = {
  id: 'eco-tle-ch4-lecon-7',
  number: 'Leçon 7',
  title: 'L\'Inflation : Définitions, Mesure par l\'IPC et Conséquences Économiques',
  subject: 'Économie',
  classLevel: 'Terminale L',
  module: 'Chapitre IV : Inflation et Régulation Monétaire',
  level: 'Terminale (Série L)',
  readTime: '25 min',
  description: 'Définition scientifique de l\'inflation, distinction désinflation/déflation/hyperinflation, calcul de l\'Indice des Prix à la Consommation (IPC), et impact sur les créanciers, débiteurs, salariés et le commerce extérieur.',
  introduction: 'Chaque ménage sénégalais constate au marché que les prix du riz, de l\'huile, du carburant ou du mouton de la Tabaski ont tendance à monter d\'une année sur l\'autre. Cette hausse continue ronge insidieusement le pouvoir d\'achat. Mais comment définit-on rigoureusement l\'inflation ? Comment l\'ANSD (Agence Nationale de la Statistique et de la Démographie) mesure-t-elle l\'Indice des Prix à la Consommation ? Qui gagne et qui perd quand les prix s\'envolent ? Cette leçon examine la mécanique de l\'inflation.',
  sections: [
    {
      title: 'I. Définition et notions connexes de l\'inflation',
      subsections: [
        {
          subtitle: 'A. La définition scientifique stricte',
          content: [
            'L\'inflation est la hausse générale, durable, cumulative et auto-entretenue du niveau moyen des prix des biens et services au sein d\'une économie.',
            'Attention aux confusions :',
            '- La hausse du prix d\'un seul produit (ex : le poisson qui augmente après une tempête en mer) n\'est pas de l\'inflation, c\'est une variation de prix relatif.',
            '- Une hausse ponctuelle sur un seul mois n\'est pas de l\'inflation : elle doit être durable dans le temps.'
          ]
        },
        {
          subtitle: 'B. Notions connexes fondamentales au Baccalauréat',
          content: [
            '1. La Désinflation : Ralentissement du rythme de l\'inflation. Les prix continuent d\'augmenter, mais moins vite (ex : le taux d\'inflation passe de +8% à +3% par an).',
            '2. La Déflation : Baisse générale et auto-entretenue du niveau moyen des prix (taux d\'inflation négatif : -2%). Phénomène redoutable qui pousse les consommateurs à différer leurs achats en attendant de nouvelles baisses, précipitant l\'économie dans la faillite.',
            '3. La Stagflation : Conjonction explosive d\'une croissance économique nulle et d\'un chômage élevé avec une forte inflation.',
            '4. L\'Hyperinflation : Hausse vertigineuse et incontrôlable des prix dépassant 50% par mois (ex : Zimbabwe en 2008 ou Allemagne en 1923), détruisant totalement la confiance dans la monnaie nationale.'
          ]
        }
      ]
    },
    {
      title: 'II. La mesure officielle : L\'Indice des Prix à la Consommation (IPC)',
      subsections: [
        {
          subtitle: 'A. Le panier de la ménagère de l\'ANSD',
          content: [
            'L\'Agence Nationale de la Statistique et de la Démographie (ANSD) au Sénégal calcule mensuellement l\'Indice Harmonisé des Prix à la Consommation (IHPC) pour l\'UEMOA.',
            'Un échantillon représentatif de plusieurs centaines de produits consommés par les ménages de référence à Dakar et dans les régions est pondéré selon leur part dans le budget familial (l\'alimentation représentant la pondération la plus forte).',
            'Taux d\'inflation annuel = [(IPC de l\'année N - IPC de l\'année N-1) / IPC de l\'année N-1] × 100.'
          ]
        }
      ]
    },
    {
      title: 'III. Les conséquences économiques et sociales de l\'inflation',
      subsections: [
        {
          subtitle: 'A. Les perdants de l\'inflation',
          content: [
            '- Les salariés à revenus fixes et les retraités : Si les salaires n\'augmentent pas au même rythme que les prix, leur pouvoir d\'achat réel diminue.',
            '- Les épargnants et créanciers : L\'argent prêté ou déposé sur un compte d\'épargne perd de sa valeur réelle (si l\'inflation est de 6% et le taux d\'intérêt de l\'épargne de 3%, le taux réel est de -3%).',
            '- La compétitivité internationale : Les produits nationaux devenus plus chers perdent des parts de marché face aux produits concurrents étrangers.'
          ]
        },
        {
          subtitle: 'B. Les gagnants de l\'inflation',
          content: [
            '- Les débiteurs et emprunteurs (y compris l\'État endetté) : La valeur réelle de leur dette passée diminue, car ils remboursent leurs emprunts avec une monnaie dépréciée (« l\'inflation allège la dette »).',
            '- Les propriétaires d\'actifs réels : Ceux qui possèdent des biens immobiliers, des terrains ou de l\'or voient la valeur monétaire de leur patrimoine grimper mécaniquement avec l\'inflation.'
          ]
        }
      ]
    }
  ],
  summary: [
    'L\'inflation est la hausse générale, durable et auto-entretenue du niveau moyen des prix.',
    'La désinflation est un ralentissement de l\'inflation ; la déflation est une baisse néfaste des prix sous zéro.',
    'L\'ANSD mesure l\'inflation via l\'Indice Harmonisé des Prix à la Consommation (IHPC).',
    'L\'inflation pénalise les salariés fixes et les épargnants, mais favorise les emprunteurs et allège la dette publique.'
  ],
  vocabulary: [
    { word: 'Inflation', definition: 'Hausse générale, cumulative et continue du niveau moyen des prix des biens et services.' },
    { word: 'Désinflation', definition: 'Ralentissement de la hausse des prix (baisse du taux d\'inflation qui reste cependant positif).' },
    { word: 'Pouvoir d\'achat', definition: 'Quantité de biens et de services qu\'un revenu permet d\'acquérir (Pouvoir d\'achat = Salaire nominal / Niveau des prix).' }
  ],
  exercises: [
    {
      question: 'En 2023, un ouvrier à Dakar gagne 100 000 FCFA par mois. En 2024, son salaire est augmenté de 5%, mais l\'inflation mesurée par l\'ANSD au cours de l\'année est de 8%. Qu\'est-il advenu de son pouvoir d\'achat ? Justifiez par un calcul.',
      correction: 'Le salaire nominal de l\'ouvrier passe à : 100 000 × (1 + 0,05) = 105 000 FCFA (+5%). Dans le même temps, les prix des biens ont augmenté de 8% (indice = 1,08). Le salaire réel (pouvoir d\'achat) s\'établit à : 105 000 / 1,08 = 97 222 FCFA. L\'ouvrier a donc subi une perte nette de pouvoir d\'achat d\'environ 2,78% car la hausse des prix a été supérieure à la hausse de son salaire nominal.'
    }
  ]
};

export const LESSON_8_ECO_TLE: LessonContent = {
  id: 'eco-tle-ch4-lecon-8',
  number: 'Leçon 8',
  title: 'Les Causes Théoriques de l\'Inflation et les Instruments de la BCEAO',
  subject: 'Économie',
  classLevel: 'Terminale L',
  module: 'Chapitre IV : Inflation et Régulation Monétaire',
  level: 'Terminale (Série L)',
  readTime: '26 min',
  description: 'Les trois grandes théories explicatives : inflation par la demande (Keynes), par les coûts, et par la création monétaire (Milton Friedman), et les instruments anti-inflationnistes de la BCEAO.',
  introduction: 'D\'où provient l\'inflation ? Est-elle causée par un excès de billets de banque mis en circulation, par la cupidité des commerçants ou par la hausse des prix des matières premières importées ? Les grands courants de la pensée économique s\'affrontent depuis plus d\'un siècle sur les causes de l\'inflation. Cette leçon détaille les trois explications théoriques majeures et présente la panoplie d\'actions déployée par la BCEAO pour endiguer la surchauffe des prix en zone Franc CFA.',
  sections: [
    {
      title: 'I. Les trois grandes causes théoriques de l\'inflation',
      subsections: [
        {
          subtitle: 'A. L\'inflation par la demande (optique keynésienne)',
          content: [
            'Elle survient lorsque la demande globale de biens et services (consommation, investissement, dépenses publiques) dépasse les capacités productives réelles de l\'économie nationale.',
            'Si les entreprises tournent déjà à 100% de leurs capacités et qu\'il n\'y a plus de main-d\'œuvre disponible à court terme, la production physique ne peut pas augmenter immédiatement. L\'excès de pouvoir d\'achat face à une offre rigide se traduit automatiquement par une hausse des prix (« trop de monnaie court après trop peu de biens »).'
          ]
        },
        {
          subtitle: 'B. L\'inflation par les coûts (chocs d\'offre)',
          content: [
            'Elle est provoquée par l\'augmentation des coûts de fabrication supportés par les entreprises, que celles-ci répercutent sur leurs prix de vente pour préserver leurs marges bénéficiaires :',
            '1. Hausse des matières premières importées (pétrole, gaz, engrais, céréales) : On parle alors d\'« inflation importée » (très fréquente au Sénégal).',
            '2. Hausse des salaires non compensée par des gains de productivité : Engendre une « spirale salaires-prix » (les salariés demandent des hausses de salaires pour compenser l\'inflation, ce qui oblige les patrons à ré-augmenter leurs prix de vente).',
            '3. Hausse des impôts et taxes indirectes.'
          ]
        },
        {
          subtitle: 'C. L\'inflation par la monnaie (théorie monétariste de Milton Friedman)',
          content: [
            'Formule célèbre de Milton Friedman (Prix Nobel 1976) : « L\'inflation est toujours et partout un phénomène monétaire, en ce sens qu\'elle ne peut se produire que par une augmentation plus rapide de la quantité de monnaie que de la production ».',
            'Repose sur l\'Équation quantitative de la monnaie d\'Irving Fisher : M × V = P × T (avec M = masse monétaire, V = vitesse de circulation, P = niveau moyen des prix, T = volume des transactions).',
            'Si la vitesse de circulation V et le volume des biens T sont stables à court terme, toute émission excessive de monnaie par la Banque Centrale (planche à billets) entraîne une hausse proportionnelle et mécanique du niveau général des prix P.'
          ]
        }
      ]
    },
    {
      title: 'II. Les instruments de lutte conduits par la BCEAO',
      subsections: [
        {
          subtitle: 'A. La politique monétaire restrictive (orthodoxie de la BCEAO)',
          content: [
            'L\'objectif statutaire prioritaire de la BCEAO est de maintenir le taux d\'inflation moyen annuel dans la zone UEMOA dans la fourchette cible de 1% à 3%.',
            'Lorsqu\'une flambée inflationniste menace, la BCEAO enclenche un resserrement monétaire :',
            '1. Hausse du Taux Directeur : La BCEAO relève son taux de soumission aux appels d\'offres. En conséquence, les banques commerciales augmentent à leur tour leurs taux d\'intérêt sur les découverts et crédits accordés aux clients. Les ménages réduisent leurs emprunts de consommation et les entreprises reportent leurs projets, ce qui freine la demande globale et stoppe l\'inflation.',
            '2. Augmentation du coefficient des Réserves Obligatoires : Oblige les banques à immobiliser plus de liquidités auprès de la BCEAO, réduisant ainsi leur capacité d\'octroi de crédits.',
            '3. Vente de titres publics (Open Market) pour absorber l\'excédent de liquidités bancaires sur le marché interbancaire ouest-africain.'
          ]
        }
      ]
    }
  ],
  summary: [
    'L\'inflation par la demande résulte d\'un excès de dépenses par rapport aux capacités d\'offre.',
    'L\'inflation par les coûts découle du renchérissement des matières premières importées ou d\'une spirale prix-salaires.',
    'Selon les monétaristes (Friedman), l\'inflation provient de l\'émission excessive de monnaie par rapport à la production réelle.',
    'La BCEAO combat l\'inflation par le relèvement de ses taux directeurs et le gel de réserves obligatoires pour freiner la distribution du crédit.'
  ],
  vocabulary: [
    { word: 'Inflation importée', definition: 'Inflation provoquée par l\'augmentation du coût des produits importés de l\'étranger (énergie, denrées alimentaires).' },
    { word: 'Spirale salaires-prix', definition: 'Mécanisme cumulatif où la hausse des prix pousse aux revendications salariales, lesquelles renchérissent les coûts de production et les prix.' },
    { word: 'Équation quantitative de la monnaie', definition: 'Formule M × V = P × T établissant le lien direct entre création monétaire et niveau général des prix.' }
  ],
  exercises: [
    {
      question: 'À la suite de la guerre en Ukraine, le prix de la tonne de blé importé a bondi de 60% au port de Dakar, entraînant une hausse du prix de la baguette de pain de 150 FCFA à 175 FCFA. De quel type d\'inflation s\'agit-il et pourquoi ?',
      correction: 'Il s\'agit d\'une « inflation par les coûts » et plus précisément d\'une « inflation importée ». Le Sénégal ne produisant pas de blé pour fabriquer la farine, la hausse brutale des cours mondiaux s\'est répercutée sur les coûts d\'achat des meuniers et des boulangers sénégalais, contraignant les autorités à réajuster le prix plafonné de la baguette de pain.'
    }
  ]
};

// -------------------------------------------------------------------------
// CHAPITRE V : L'EMPLOI, LE CHÔMAGE ET LE MARCHÉ DU TRAVAIL AU SÉNÉGAL
// -------------------------------------------------------------------------

export const LESSON_9_ECO_TLE: LessonContent = {
  id: 'eco-tle-ch5-lecon-9',
  number: 'Leçon 9',
  title: 'Définition du Chômage selon le BIT, Typologies et Débats Théoriques',
  subject: 'Économie',
  classLevel: 'Terminale L',
  module: 'Chapitre V : Emploi, Chômage et Marché du Travail',
  level: 'Terminale (Série L)',
  readTime: '26 min',
  description: 'Les trois critères stricts du Bureau International du Travail (BIT), calcul des taux d\'activité, d\'emploi et de chômage, typologie (frictionnel, structurel, conjoncturel) et controverse Classiques versus Keynésiens.',
  introduction: 'Le chômage est le drame économique et humain le plus douloureusement ressenti par les populations. L\'absence d\'emploi prive l\'individu de revenus, dégrade son statut social et prive la nation d\'une force productive inestimable. Mais qui est exactement chômeur selon les normes statistiques internationales ? Pourquoi le chômage persiste-t-il ? Cette leçon analyse la définition rigoureuse du BIT, passe en revue les différentes formes de chômage et confronte les thèses libérales classiques et keynésiennes.',
  sections: [
    {
      title: 'I. La définition internationale du chômage selon le BIT',
      subsections: [
        {
          subtitle: 'A. Les trois critères cumulatifs obligatoires',
          content: [
            'Selon le Bureau International du Travail (BIT), agence spécialisée de l\'ONU basée à Genève, un chômeur est une personne en âge de travailler (15 ans et plus) qui remplit simultanément trois conditions :',
            '1. Être sans travail : Ne pas avoir travaillé, ne serait-ce qu\'une seule heure rémunérée, au cours de la semaine de référence de l\'enquête statistique.',
            '2. Être disponible pour travailler : Être capable d\'occuper un emploi dans un délai court (généralement dans les 15 jours).',
            '3. Être à la recherche active d\'un emploi : Avoir accompli des démarches concrètes pour trouver un travail (dépôt de CV, participation à des concours, démarches auprès de l\'ONFP ou de l\'ANPEJ) ou être en train de créer sa propre entreprise.'
          ]
        },
        {
          subtitle: 'B. Les indicateurs statistiques fondamentaux',
          content: [
            '1. Population active = Actifs occupés (personnes ayant un emploi) + Chômeurs au sens du BIT.',
            '2. Population inactive = Enfants, élèves, étudiants, femmes au foyer, personnes âgées retraitées et personnes handicapées ne cherchant pas de travail.',
            '3. Taux de chômage = (Nombre de chômeurs / Population active totale) × 100.',
            '4. Taux d\'activité = (Population active / Population totale en âge de travailler de 15 à 64 ans) × 100.'
          ]
        }
      ]
    },
    {
      title: 'II. Typologie et explications théoriques du chômage',
      subsections: [
        {
          subtitle: 'A. Les différentes formes de chômage',
          content: [
            '1. Chômage frictionnel : Chômage de transition incompressible correspondant au temps nécessaire pour chercher et trouver un nouvel emploi après un diplôme ou une démission.',
            '2. Chômage conjoncturel : Causé par un ralentissement temporaire de l\'activité économique et de la demande globale lors des phases de récession.',
            '3. Chômage structurel : Causé par des mutations profondes de l\'économie, notamment un décalage entre les compétences acquises par les diplômés et les qualifications requises par les entreprises modernes (inadéquation formation-emploi).'
          ]
        },
        {
          subtitle: 'B. L\'affrontement théorique : Classiques versus Keynésiens',
          content: [
            '- Thèse Classique et Néoclassique : Le chômage est « volontaire » ou causé par des rigidités institutionnelles (salaire minimum légal SMIG trop élevé, allocations trop généreuses, syndicats puissants). Si le coût du travail était totalement libre et flexible à la baisse, le marché s\'équilibrerait automatiquement au plein emploi.',
            '- Thèse Keynésienne : Le chômage est « involontaire » et causé par une insuffisance de la « demande effective » (anticipations des patrons sur les ventes futures). Les entreprises n\'embauchent pas parce qu\'elles anticipent que personne n\'achètera leurs produits, et non à cause d\'un salaire trop élevé. Réduire les salaires aggraverait le chômage en diminuant le pouvoir d\'achat global.'
          ]
        }
      ]
    }
  ],
  summary: [
    'Le chômeur au sens du BIT est sans travail, immédiatement disponible et en recherche active d\'emploi.',
    'Le taux de chômage rapporte le nombre de chômeurs à la population active totale.',
    'On distingue chômage frictionnel, conjoncturel (dû au cycle) et structurel (dû aux mutations de l\'appareil productif).',
    'Pour les Classiques, le chômage découle d\'un coût du travail trop rigide ; pour Keynes, il provient d\'un déficit de demande effective.'
  ],
  vocabulary: [
    { word: 'Chômage au sens du BIT', definition: 'Situation d\'une personne de 15 ans ou plus sans emploi, immédiatement disponible et en recherche active.' },
    { word: 'Demande effective', definition: 'Demande globale de biens de consommation et d\'investissement que les entrepreneurs anticipent pour la période à venir.' },
    { word: 'Chômage structurel', definition: 'Chômage de longue durée issu d\'inadéquations fondamentales entre les qualifications de la main-d\'œuvre et les exigences des postes.' }
  ],
  exercises: [
    {
      question: 'Dans une localité, la population de 15 à 64 ans est de 200 000 habitants. Il y a 100 000 personnes en emploi et 25 000 personnes sans emploi cherchant activement du travail. Calculez la population active, le taux d\'activité et le taux de chômage.',
      correction: '1) Population active = 100 000 + 25 000 = 125 000 personnes. 2) Taux d\'activité = (125 000 / 200 000) × 100 = 62,5%. 3) Taux de chômage = (25 000 / 125 000) × 100 = 20%.'
    }
  ]
};

export const LESSON_10_ECO_TLE: LessonContent = {
  id: 'eco-tle-ch5-lecon-10',
  number: 'Leçon 10',
  title: 'Les Réalités du Marché du Travail au Sénégal : Économie Informelle et Sous-Emploi',
  subject: 'Économie',
  classLevel: 'Terminale L',
  module: 'Chapitre V : Emploi, Chômage et Marché du Travail',
  level: 'Terminale (Série L)',
  readTime: '26 min',
  description: 'Poids prépondérant du secteur informel (>85% des emplois), le phénomène du sous-emploi visible et invisible, les travailleurs découragés, et les politiques nationales pour l\'insertion des jeunes.',
  introduction: 'Lorsque les statistiques officielles indiquent un taux de chômage de 15% à 20% au Sénégal, ce chiffre ne reflète qu\'une infime partie de la réalité sociale vécue. Dans un pays sans indemnisation universelle du chômage, rester sans aucune activité est un luxe que peu de personnes peuvent se permettre : la population se réfugie massivement dans les petits métiers de la débrouille. Cette leçon analyse le rôle vital du secteur informel et le défi colossal du sous-emploi des jeunes au Sénégal.',
  sections: [
    {
      title: 'I. Le poids prédominant de l\'Économie informelle au Sénégal',
      subsections: [
        {
          subtitle: 'A. Définition et caractéristiques',
          content: [
            'L\'économie informelle regroupe l\'ensemble des activités productives licites qui échappent en tout ou partie à la réglementation fiscale, au droit du travail, à l\'immatriculation au registre du commerce et à la protection sociale obligatoire.',
            'Au Sénégal, selon l\'ANSD, le secteur informel représente plus de 85% à 90% des emplois totaux et contribue à près de 50% du PIB national.',
            'Exemples courants : Marchands ambulants (« Bana-Bana ») sur les grandes artères dakaroises, marchandes de légumes et poissonnières des marchés de quartier, ateliers artisanaux de mécanique, menuiserie, confection et couture, chauffeurs de clandos et conducteurs de motos-taxis Jakarta dans les régions.'
          ]
        },
        {
          subtitle: 'B. Rôle d\'amortisseur social et limites économiques',
          content: [
            '- Rôle d\'amortisseur social vital : L\'informel évite l\'explosion sociale en fournissant un revenu de subsistance immédiat à des millions de familles vulnérables et des biens de consommation à très bas prix.',
            '- Limites et vulnérabilités : Absence totale de retraite, de couverture médicale (IPRES/CSS), de congés payés, contrats oraux précaires, salaires très instables et faible productivité par manque d\'accès au crédit bancaire formel.'
          ]
        }
      ]
    },
    {
      title: 'II. Le phénomène massif du Sous-emploi et les jeunes',
      subsections: [
        {
          subtitle: 'A. Le sous-emploi lié à la durée et le sous-emploi invisible',
          content: [
            '1. Sous-emploi visible (lié à la durée du travail) : Personnes qui travaillent involontairement moins que la durée légale hebdomadaire (moins de 40 heures) tout en souhaitant travailler davantage.',
            '2. Sous-emploi invisible : Personnes qui travaillent à plein temps (voire 60 heures par semaine) mais dont la productivité et le revenu horaire sont dérisoires (ex : vendeur de mouchoirs restant debout 10 heures sous le soleil pour un gain journalier de 1 500 FCFA).',
            '3. Le phénomène des « travailleurs découragés » : Personnes ayant cessé de chercher activement un emploi car convaincues qu\'aucune opportunité n\'existe, ce qui les exclut artificiellement des statistiques officielles du chômage au sens du BIT.'
          ]
        },
        {
          subtitle: 'B. Les politiques publiques pour l\'emploi des jeunes au Sénégal',
          content: [
            'Pour endiguer le chômage massif et le découragement de la jeunesse, l\'État sénégalais a créé plusieurs mécanismes de financement et de formation :',
            '- La DER/FJ (Délégation Générale à l\'Entreprenariat Rapide des Femmes et des Jeunes) : Octroi de financements simplifiés et de micro-crédits pour les startups et artisans.',
            '- Le programme « Xëyu Ndaw Ñi » : Recrutements d\'urgence dans les services civiques, le nettoiement urbain (UCG) et la sécurité forestière.',
            '- Les Pôles Emploi et Entrepreneuriat pour orienter les diplômés vers les filières techniques d\'avenir.'
          ]
        }
      ]
    }
  ],
  summary: [
    'Le secteur informel emploie près de 90% des travailleurs sénégalais et sert de filet de sécurité vital de survie.',
    'Les emplois informels souffrent d\'une forte précarité et d\'une absence totale de protection sociale.',
    'Le sous-emploi (visible et invisible) affecte une part bien plus vaste de la population que le seul chômage statistique.',
    'Les dispositifs de l\'État (DER/FJ, Xëyu Ndaw Ñi, ONFP) cherchent à formaliser les initiatives et à financer l\'auto-emploi des jeunes.'
  ],
  vocabulary: [
    { word: 'Économie informelle', definition: 'Ensemble des activités économiques licites non déclarées à l\'administration fiscale et privées de couverture sociale officielle.' },
    { word: 'Sous-emploi', definition: 'Situation de personnes pourvues d\'un emploi dont la durée est involontairement insuffisante ou dont les compétences et rémunérations sont nettement sous-utilisées.' },
    { word: 'Travailleurs découragés', definition: 'Personnes sans travail souhaitant travailler mais ayant abandonné les démarches actives de recherche par manque d\'espoir.' }
  ],
  exercises: [
    {
      question: 'Expliquez pourquoi le taux de chômage au sens du BIT peut paraître relativement modéré dans les statistiques sénégalaises alors que la précarité de l\'emploi est omniprésente.',
      correction: 'Le critère du BIT considère comme « occupée » toute personne ayant travaillé ne serait-ce qu\'une seule heure durant la semaine d\'enquête. Au Sénégal, en l\'absence d\'allocations chômage, les individus sont contraints d\'exercer des micro-activités informelles (vente ambulante, courses) pour survivre chaque jour. Ils ne sont donc pas statistiquement « chômeurs » au sens strict du BIT, mais ils se trouvent dans une situation de « sous-emploi » aigu avec des revenus précaires et sans protection sociale.'
    }
  ]
};

// -------------------------------------------------------------------------
// CHAPITRE VI : LES POLITIQUES ÉCONOMIQUES CONJONCTURELLES ET STRUCTURELLES
// -------------------------------------------------------------------------

export const LESSON_11_ECO_TLE: LessonContent = {
  id: 'eco-tle-ch6-lecon-11',
  number: 'Leçon 11',
  title: 'Les Objectifs Macroéconomiques Globaux : Le Carré Magique de Nicholas Kaldor',
  subject: 'Économie',
  classLevel: 'Terminale L',
  module: 'Chapitre VI : Politiques Économiques Conjoncturelles et Structurelles',
  level: 'Terminale (Série L)',
  readTime: '24 min',
  description: 'Présentation des 4 sommets du Carré Magique de Nicholas Kaldor (croissance, plein emploi, stabilité des prix, équilibre extérieur), dilemmes et arbitrages inévitables (courbe de Phillips).',
  introduction: 'Chaque gouvernement doit fixer des priorités pour piloter la nation : doit-il chercher à réduire le chômage à tout prix, au risque de voir l\'inflation s\'emballer ? Doit-il stimuler la consommation, au risque de creuser le déficit commercial avec l\'extérieur ? Pour clarifier ces choix, l\'économiste Nicholas Kaldor a conçu un outil pédagogique universel : le « Carré Magique ». Cette leçon analyse les quatre grands équilibres macroéconomiques et les inévitables dilemmes de politique économique.',
  sections: [
    {
      title: 'I. Les quatre sommets du Carré Magique de Nicholas Kaldor (1971)',
      subsections: [
        {
          subtitle: 'A. Présentation des 4 grands objectifs quantitatifs',
          content: [
            'Le Carré Magique représente graphiquement la performance économique globale d\'un pays à travers 4 indicateurs fondamentaux :',
            '1. La Croissance économique : Mesurée par le taux de croissance annuel du PIB réel (viser un taux élevé, supérieur à 5% ou 6%).',
            '2. Le Plein Emploi : Mesuré par le taux de chômage (viser un taux le plus bas possible, proche du chômage frictionnel de 3% à 5%).',
            '3. La Stabilité des prix : Mesurée par le taux d\'inflation annuel (viser la maîtrise des prix autour de 2% pour préserver le pouvoir d\'achat).',
            '4. L\'Équilibre extérieur : Mesuré par le solde de la balance des transactions courantes en pourcentage du PIB (viser un équilibre ou un excédent commercial).',
            'Règle visuelle : Plus la surface du polygone tracé à l\'intérieur du carré est vaste, plus la santé économique du pays est florissante.'
          ]
        },
        {
          subtitle: 'B. Pourquoi parle-t-on d\'un carré « magique » ?',
          content: [
            'On le qualifie de « magique » car il est rigoureusement impossible d\'atteindre simultanément et durablement ces 4 objectifs optimaux :',
            '- L\'arbitrage Inflation / Chômage (la Courbe de William Phillips) : Pour faire baisser rapidement le chômage, l\'État relance l\'économie, mais cette surchauffe salariale et marchande provoque une poussée d\'inflation.',
            '- L\'arbitrage Croissance / Équilibre extérieur : Lorsque l\'économie sénégalaise croît rapidement, la consommation des ménages augmente et les entreprises importent des machines et du carburant, ce qui creuse immédiatement le déficit commercial extérieur (dégradation du solde X - M).'
          ]
        }
      ]
    }
  ],
  summary: [
    'Le Carré Magique de Kaldor synthétise les 4 buts majeurs de l\'État : croissance forte, plein emploi, stabilité des prix et équilibre commercial extérieur.',
    'Ce carré est qualifié de magique car ces objectifs entrent en conflit les uns avec les autres.',
    'La courbe de Phillips illustre le dilemme historique entre réduction du chômage et accélération de l\'inflation.',
    'Toute relance de la croissance stimule la demande intérieure mais tend à détériorer la balance commerciale.'
  ],
  vocabulary: [
    { word: 'Carré Magique', definition: 'Représentation graphique de Nicholas Kaldor synthétisant les quatre objectifs fondamentaux de la politique économique conjoncturelle.' },
    { word: 'Courbe de Phillips', definition: 'Relation empirique historique montrant une corrélation inverse entre le taux de chômage et le taux d\'inflation.' },
    { word: 'Équilibre extérieur', definition: 'Situation où les échanges de biens, services et capitaux d\'un pays avec le reste du monde ne créent pas de déficit excessif.' }
  ],
  exercises: [
    {
      question: 'Expliquez pourquoi une politique de relance de la croissance au Sénégal peut dégrader l\'équilibre extérieur de la nation.',
      correction: 'Une politique de relance injecte du pouvoir d\'achat chez les ménages (salaires, subventions) et soutient les chantiers publics. Or, une grande partie de la consommation alimentaire (riz d\'Asie, blé) et industrielle (véhicules, carburants, matériaux de construction) provient de l\'étranger. Cette hausse des dépenses fait bondir les importations (M) sans que les exportations (X) ne progressent au même rythme, ce qui creuse le déficit de la balance commerciale.'
    }
  ]
};

export const LESSON_12_ECO_TLE: LessonContent = {
  id: 'eco-tle-ch6-lecon-12',
  number: 'Leçon 12',
  title: 'La Politique Budgétaire Keynésienne, la Politique Monétaire et les Politiques Structurelles',
  subject: 'Économie',
  classLevel: 'Terminale L',
  module: 'Chapitre VI : Politiques Économiques Conjoncturelles et Structurelles',
  level: 'Terminale (Série L)',
  readTime: '27 min',
  description: 'Distinction conjoncturel versus structurel, mécanismes de relance et d\'austérité budgétaire (multiplicateur keynésien, déficit, dette publique), politique monétaire et politiques structurelles de développement.',
  introduction: 'Pour corriger les déséquilibres du carré magique, les gouvernements disposent d\'une batterie de politiques économiques. Quand faut-il dépenser plus pour soutenir l\'activité ? Quand faut-il freiner la dette publique par l\'austérité ? Quelle est la différence entre agir sur la conjoncture de court terme et réformer les structures de long terme ? Cette leçon détaille la politique budgétaire, la politique monétaire et les réformes structurelles.',
  sections: [
    {
      title: 'I. La politique budgétaire : L\'action de l\'État par le Trésor Public',
      subsections: [
        {
          subtitle: 'A. Le budget de l\'État : Recettes et Dépenses',
          content: [
            'Le budget annuel de l\'État, voté sous forme de Loi de Finances par l\'Assemblée Nationale du Sénégal, récapitule l\'ensemble des prévisions de recettes et de dépenses publiques.',
            '- Recettes publiques : Impôts directs (impôt sur les sociétés, impôt sur le revenu), impôts indirects (TVA 18%), droits de douane et dons extérieurs.',
            '- Dépenses publiques : Dépenses de fonctionnement (salaires des fonctionnaires, matériel des ministères), dépenses sociales (santé, éducation) et investissements d\'équipements (écoles, hôpitaux, ponts, barrages).'
          ]
        },
        {
          subtitle: 'B. La politique de relance keynésienne et l\'effet multiplicateur',
          content: [
            'En période de sous-activité et de chômage, John Maynard Keynes préconise une politique de relance par le déficit budgétaire (politique contracyclique) :',
            '- L\'État augmente délibérément ses dépenses d\'investissement public ou baisse les impôts pour stimuler la demande.',
            '- L\'Effet Multiplicateur d\'investissement (k = 1 / [1 - c]) : Chaque franc CFA dépensé par l\'État crée des revenus distribués, lesquels sont à leur tour en partie consommés (propension marginale à consommer c), générant des vagues successives d\'activité et une hausse du PIB final supérieure à la mise initiale.',
            '- Limites : Risque de surendettement public, déficit budgétaire au-delà du critère de convergence UEMOA (seuil maximum de 3% du PIB), et risque de fuite du pouvoir d\'achat vers les importations étrangères.'
          ]
        },
        {
          subtitle: 'C. La politique d\'austérité (ou de rigueur)',
          content: [
            'À l\'inverse, si la dette publique devient insoutenable ou si l\'inflation explose, l\'État applique une politique de rigueur : réduction des dépenses publiques et hausse des impôts pour assainir les finances, au risque de ralentir temporairement la croissance.'
          ]
        }
      ]
    },
    {
      title: 'II. Politiques conjoncturelles versus Politiques structurelles',
      subsections: [
        {
          subtitle: 'A. L\'échelle temporelle et la portée des politiques',
          content: [
            '1. Politiques conjoncturelles (court terme : 1 à 2 ans) : Ajustent le niveau de la demande globale pour amortir les chocs du cycle économique (agir sur les robinets du budget et des taux directeurs de la BCEAO).',
            '2. Politiques structurelles (moyen et long terme : 5 à 20 ans) : Modifient en profondeur l\'organisation, la compétitivité et les institutions de l\'économie nationale :',
            '- Politique industrielle : Encouragement de l\'agrobusiness et valorisation locale des matières premières.',
            '- Politique éducative et de formation : Réforme du système universitaire pour l\'adapter aux métiers techniques.',
            '- Politique de santé et d\'infrastructures durables.'
          ]
        }
      ]
    }
  ],
  summary: [
    'Le budget de l\'État équilibre recettes fiscales et dépenses publiques.',
    'La relance keynésienne amplifie la demande globale grâce au multiplicateur d\'investissement.',
    'L\'austérité budgétaire réduit le déficit mais freine l\'expansion économique.',
    'Les politiques conjoncturelles gèrent le court terme (budget, taux) ; les politiques structurelles transforment durablement l\'appareil productif.'
  ],
  vocabulary: [
    { word: 'Multiplicateur keynésien', definition: 'Mécanisme par lequel une hausse initiale des dépenses d\'investissement public entraîne une augmentation plus que proportionnelle du revenu national.' },
    { word: 'Politique conjoncturelle', definition: 'Ensemble de mesures de court terme visant à rétablir les grands équilibres macroéconomiques (croissance, emploi, prix).' },
    { word: 'Politique structurelle', definition: 'Action publique de long terme visant à moderniser les fondations institutionnelles et technologiques de l\'économie.' }
  ],
  exercises: [
    {
      question: 'Si la propension marginale à consommer des ménages est c = 0,8, calculez la valeur du multiplicateur keynésien k, puis la hausse totale du revenu national générée par un investissement public de l\'État de 50 milliards de FCFA.',
      correction: 'Formule : k = 1 / (1 - c) = 1 / (1 - 0,8) = 1 / 0,2 = 5. L\'effet multiplicateur est donc de 5. Pour un investissement public initial de 50 milliards de FCFA, la hausse totale du revenu national sera de : ΔY = k × ΔI = 5 × 50 = 250 milliards de FCFA.'
    }
  ]
};

// -------------------------------------------------------------------------
// CHAPITRE VII : LE COMMERCE INTERNATIONAL ET LA MONDIALISATION
// -------------------------------------------------------------------------

export const LESSON_13_ECO_TLE: LessonContent = {
  id: 'eco-tle-ch7-lecon-13',
  number: 'Leçon 13',
  title: 'Les Fondements Théoriques du Commerce International : Smith, Ricardo et le Modèle HOS',
  subject: 'Économie',
  classLevel: 'Terminale L',
  module: 'Chapitre VII : Commerce International et Mondialisation',
  level: 'Terminale (Série L)',
  readTime: '26 min',
  description: 'Théorie des avantages absolus d\'Adam Smith (1776), loi révolutionnaire des avantages comparatifs de David Ricardo (1817), et théorie néoclassique des dotations factorielles HOS (Heckscher-Ohlin-Samuelson).',
  introduction: 'Aucun pays au monde ne peut vivre en autarcie totale en produisant lui-même tout ce dont sa population a besoin. Pourquoi les nations commercent-elles entre elles ? Pourquoi le Sénégal a-t-il intérêt à exporter des mangues et du poisson tout en important des ordinateurs et des avions ? Les pères fondateurs de la science économique ont démontré que la spécialisation internationale et l\'échange libre enrichissent tous les partenaires. Cette leçon détaille les théories fondatrices d\'Adam Smith, de David Ricardo et du modèle HOS.',
  sections: [
    {
      title: 'I. La théorie des Avantages Absolus d\'Adam Smith (1776)',
      subsections: [
        {
          subtitle: 'A. Le principe de la division internationale du travail',
          content: [
            'Dans « La Richesse des Nations » (1776), Adam Smith pose que chaque pays a intérêt à se spécialiser dans la production des biens pour lesquels ses coûts de fabrication sont strictement inférieurs à ceux de tous ses partenaires étrangers (où il dispose d\'un « avantage absolu »).',
            'Il doit ensuite exporter ces excédents pour importer les biens que les autres pays produisent à moindre coût.',
            'Limite de la théorie de Smith : Si un pays pauvre ou moins avancé ne dispose d\'aucun avantage absolu (ses coûts sont supérieurs pour absolument tous les biens), la théorie de Smith conclut à tort qu\'il devrait rester exclu du commerce international.'
          ]
        }
      ]
    },
    {
      title: 'II. La loi des Avantages Comparatifs de David Ricardo (1817)',
      subsections: [
        {
          subtitle: 'A. La démonstration magistrale des coûts d\'opportunité',
          content: [
            'Dans ses « Principes de l\'économie politique et de l\'impôt » (1817), David Ricardo dépasse la faille de Smith grâce à la notion d\'avantage comparatif (ou relatif).',
            'La règle d\'or de Ricardo : Même si un pays est moins productif que ses partenaires dans la fabrication de tous les biens sans exception, il a toujours intérêt à commercer. Il doit se spécialiser dans le domaine où son désavantage relatif est le plus faible (où il est le moins mauvais), et laisser les autres pays produire les biens où son désavantage est le plus fort.',
            'L\'exemple célèbre du vin du Portugal et du drap d\'Angleterre démontre mathématiquement que la spécialisation selon l\'avantage comparatif accroît la production mondiale totale et augmente le bien-être des deux nations sans exception.'
          ]
        }
      ]
    },
    {
      title: 'III. Le modèle néoclassique HOS (Heckscher, Ohlin, Samuelson)',
      subsections: [
        {
          subtitle: 'A. La théorie des dotations factorielles',
          content: [
            'Élaboré par les économistes Eli Heckscher, Bertil Ohlin et formalisé par Paul Samuelson au XXe siècle.',
            'Thèse centrale : Les pays ne diffèrent pas par leur technologie, mais par l\'abondance relative de leurs facteurs de production (dotations factorielles en travail et en capital) :',
            '- Un pays richement doté en main-d\'œuvre abondante et bon marché se spécialise dans les biens nécessitant beaucoup de travail (textile, cueillette agricole).',
            '- Un pays richement doté en capital et technologies se spécialise dans les biens capitalistiques (aéronautique, chimie, robotique).',
            'Le théorème Stolper-Samuelson : Le commerce international tend à égaliser le prix relatif des facteurs de production entre les nations commerçantes.'
          ]
        }
      ]
    }
  ],
  summary: [
    'Adam Smith fonde le commerce sur les avantages absolus de coûts.',
    'David Ricardo prouve qu\'il suffit d\'un avantage comparatif (relatif) pour que chaque nation gagne à l\'échange mondial.',
    'Le modèle HOS explique la spécialisation par les dotations factorielles abondantes (travail ou capital).',
    'La division internationale du travail optimise l\'allocation globale des ressources de la planète.'
  ],
  vocabulary: [
    { word: 'Avantage absolu', definition: 'Capacité d\'un pays à produire un bien à un coût unitaire strictement inférieur à celui de ses partenaires.' },
    { word: 'Avantage comparatif', definition: 'Règle selon laquelle un pays gagne à se spécialiser là où son efficacité relative est la plus forte ou son retard le plus faible.' },
    { word: 'Dotations factorielles', definition: 'Quantités relatives de travail et de capital dont dispose naturellement une économie nationale.' }
  ],
  exercises: [
    {
      question: 'Deux pays A et B produisent du blé et des vélos. Le pays A produit un sac de blé en 10h et un vélo en 20h. Le pays B produit un sac de blé en 15h et un vélo en 40h. Démontrez selon Ricardo dans quel produit chaque pays doit se spécialiser.',
      correction: 'Le pays A possède un avantage absolu dans les deux productions (10h < 15h et 20h < 40h). Calculons les coûts relatifs (coûts d\'opportunité) : Pour le blé, le pays A met 10/20 = 0,5 vélo par sac, tandis que le pays B met 15/40 = 0,375 vélo par sac. Le pays B renonce à moins de vélos (0,375 < 0,5) pour produire un sac de blé : il dispose donc d\'un avantage comparatif dans le blé ! Le pays A se spécialise dans les vélos et le pays B dans le blé. Les deux nations sont gagnantes à l\'échange.'
    }
  ]
};

export const LESSON_14_ECO_TLE: LessonContent = {
  id: 'eco-tle-ch7-lecon-14',
  number: 'Leçon 14',
  title: 'Le Débat Libre-Échange versus Protectionnisme et la Régulation de l\'OMC',
  subject: 'Économie',
  classLevel: 'Terminale L',
  module: 'Chapitre VII : Commerce International et Mondialisation',
  level: 'Terminale (Série L)',
  readTime: '26 min',
  description: 'Arguments en faveur du libre-échange (gains à l\'échange, baisse des prix), le protectionnisme éducateur de Friedrich List, barrières tarifaires et non tarifaires, et rôle arbitral de l\'Organisation Mondiale du Commerce (OMC).',
  introduction: 'Le commerce mondial doit-il se faire sans aucune barrière douanière, ou les États doivent-ils protéger leurs usines et leurs paysans contre la concurrence étrangère ? Cette question divise passionnément économistes et responsables politiques depuis des siècles. Cette leçon expose les arguments économiques du libre-échange, analyse les justifications du protectionnisme éducateur et présente le fonctionnement de l\'OMC.',
  sections: [
    {
      title: 'I. Le plaidoyer pour le Libre-échange',
      subsections: [
        {
          subtitle: 'A. Les bienfaits théoriques et pratiques',
          content: [
            'Le libre-échange est une doctrine économique qui préconise la liberté totale de circulation des biens, des services et des capitaux entre les nations sans droits de douane ni quotas restrictifs.',
            'Ses avantages majeurs :',
            '1. Baisse des prix pour les consommateurs grâce à la concurrence internationale et aux économies d\'échelle.',
            '2. Élargissement de la gamme de choix des produits disponibles sur le marché intérieur.',
            '3. Incitation des entreprises nationales à innover et à moderniser leurs procédés productifs sous peine de faillite.'
          ]
        }
      ]
    },
    {
      title: 'II. Les justifications économiques du Protectionnisme',
      subsections: [
        {
          subtitle: 'A. La théorie du « Protectionnisme éducateur » de Friedrich List (1841)',
          content: [
            'L\'économiste allemand Friedrich List développe l\'argument le plus rigoureux en faveur du protectionnisme temporaire :',
            '- L\'argument des « industries dans l\'enfance » (infant industries) : Une jeune industrie nationale naissante ne peut pas rivaliser à armes égales avec des multinationales étrangères déjà matures bénéficiant d\'économies d\'échelle colossales.',
            '- L\'État doit donc protéger temporairement ces entreprises naissantes par des barrières douanières le temps qu\'elles grandissent, acquièrent l\'expérience technique et deviennent compétitives, avant d\'ouvrir progressivement les frontières.',
            'Formule célèbre de List : « Le protectionnisme est notre voie, le libre-échange est notre but ».'
          ]
        },
        {
          subtitle: 'B. Les instruments protectionnistes modernes',
          content: [
            '1. Barrières tarifaires : Droits de douane (taxes perçues sur la valeur des marchandises importées au Port Autonome de Dakar).',
            '2. Barrières non tarifaires : Quotas et contingents d\'importation, normes sanitaires ou techniques draconiennes, subventions massives accordées aux producteurs locaux.'
          ]
        }
      ]
    },
    {
      title: 'III. L\'Organisation Mondiale du Commerce (OMC)',
      subsections: [
        {
          subtitle: 'A. Missions et principes fondateurs',
          content: [
            'Créée en 1995 à Genève pour succéder aux accords du GATT (General Agreement on Tariffs and Trade de 1947).',
            'Principes fondamentaux :',
            '- Clause de la nation la plus favorisée (NPF) : Tout avantage commercial accordé à un pays doit être immédiatement étendu à tous les autres membres de l\'OMC.',
            '- Traitement national : Un produit importé, une fois entré sur le territoire, ne doit pas être taxé plus lourdement qu\'un produit local.',
            '- L\'Organe de Règlement des Différends (ORD) : Véritable tribunal du commerce international chargé de juger les conflits commerciaux entre États souverains et d\'autoriser des sanctions financières en cas d\'infraction avérée.'
          ]
        }
      ]
    }
  ],
  summary: [
    'Le libre-échange stimule la baisse des prix et la productivité par la concurrence mondiale.',
    'Le protectionnisme éducateur de Friedrich List préconise de protéger temporairement les industries naissantes.',
    'Les instruments de protection regroupent droits de douane, quotas et normes administratives.',
    'L\'OMC supervise les règles du commerce multilatéral et arbitre les litiges commerciaux via l\'ORD.'
  ],
  vocabulary: [
    { word: 'Libre-échange', definition: 'Politique économique favorisant la libre circulation des marchandises en éliminant les taxes et barrières douanières.' },
    { word: 'Protectionnisme', definition: 'Ensemble de mesures gouvernementales visant à freiner les importations étrangères pour préserver les entreprises nationales.' },
    { word: 'Clause de la nation la plus favorisée', definition: 'Règle de l\'OMC imposant d\'accorder à tous les États membres le tarif douanier le plus avantageux accordé à l\'un d\'eux.' }
  ],
  exercises: [
    {
      question: 'Pourquoi l\'État du Sénégal a-t-il parfois recours au gel temporaire des importations d\'oignons étrangers au profit des oignons locaux de la zone des Niayes ?',
      correction: 'Il s\'agit d\'une mesure protectionniste saisonnière ciblée. Lorsque la récolte locale d\'oignons des producteurs sénégalais des Niayes ou de la vallée arrive sur le marché, l\'État suspend temporairement les importations d\'oignons des Pays-Bas. Cette protection garantit aux agriculteurs locaux de pouvoir écouler toute leur production à des prix rémunérateurs sans être écrasés par la concurrence subventionnée étrangère, préservant ainsi l\'emploi rural et l\'autosuffisance.'
    }
  ]
};

// -------------------------------------------------------------------------
// CHAPITRE VIII : L'INTÉGRATION ÉCONOMIQUE RÉGIONALE ET LE PANAFRICANISME
// -------------------------------------------------------------------------

export const LESSON_15_ECO_TLE: LessonContent = {
  id: 'eco-tle-ch8-lecon-15',
  number: 'Leçon 15',
  title: 'La Théorie des Étapes de l\'Intégration Régionale selon Bela Balassa',
  subject: 'Économie',
  classLevel: 'Terminale L',
  module: 'Chapitre VIII : Intégration Économique Régionale et Afrique',
  level: 'Terminale (Série L)',
  readTime: '25 min',
  description: 'La typologie classique des 5 étapes d\'intégration économique de Bela Balassa (1961) : Zone de Libre-Échange, Union Douanière, Marché Commun, Union Économique et Union Économique et Monétaire.',
  introduction: 'Face aux géants économiques que sont les États-Unis, la Chine ou l\'Union Européenne, les États africains isolés ne disposent pas d\'un marché intérieur suffisant pour développer de grandes industries. L\'intégration régionale est donc un impératif de survie économique. Mais par quelles étapes progressives passe la fusion économique de plusieurs nations souveraines ? Cette leçon présente la grille théorique universelle théorisée par l\'économiste Bela Balassa.',
  sections: [
    {
      title: 'I. Les 5 étapes de l\'intégration économique selon Bela Balassa (1961)',
      subsections: [
        {
          subtitle: 'A. Analyse chronologique et conceptuelle des étapes',
          content: [
            'Dans son ouvrage pionnier « The Theory of Economic Integration », Bela Balassa hiérarchise le rapprochement entre pays en 5 stades emboîtés du plus simple au plus intégré :',
            '1. La Zone de Libre-Échange (ZLE) : Élimination totale des droits de douane et des restrictions quantitatives entre les pays membres, mais chaque pays conserve sa propre politique tarifaire vis-à-vis des pays tiers non-membres (ex : la ZLECAf à l\'échelle continentale africaine).',
            '2. L\'Union Douanière : Comprend la zone de libre-échange intérieure ET instaure un Tarif Extérieur Commun (TEC) harmonisé appliqué à toutes les marchandises entrant en provenance du reste du monde.',
            '3. Le Marché Commun : Comprend l\'union douanière ET autorise la libre circulation totale de tous les facteurs de production (libre circulation et droit d\'installation des travailleurs, des capitaux et des prestations de services).',
            '4. L\'Union Économique : Comprend le marché commun ET harmonise les politiques économiques sectorielles nationales (fiscalité, transports, énergie, environnement, régulation budgétaire commune).',
            '5. L\'Union Économique et Monétaire (UEM) : Stade ultime d\'intégration supranationale où les pays adoptent une monnaie unique commune gérée par une seule Banque Centrale indépendante et coordonnent étroitement leurs budgets nationaux (ex : l\'UEMOA avec la BCEAO et le Franc CFA en Afrique de l\'Ouest).'
          ]
        }
      ]
    },
    {
      title: 'II. Création de trafic versus Détournement de trafic (Jacob Viner)',
      subsections: [
        {
          subtitle: 'A. Le bilan économique d\'une union douanière',
          content: [
            'L\'économiste Jacob Viner (1950) analyse les effets d\'une intégration régionale :',
            '- Création de trafic (effet positif) : Remplacement d\'une production nationale coûteuse par une importation moins chère en provenance d\'un pays partenaire de l\'union douanière suite à la suppression des droits de douane intérieurs.',
            '- Détournement de trafic (effet négatif) : Remplacement d\'une importation à bas coût venant d\'un pays tiers extérieur très efficace par une importation plus chère venant d\'un pays partenaire de l\'union uniquement parce que ce dernier est exempté de Tarif Extérieur Commun.'
          ]
        }
      ]
    }
  ],
  summary: [
    'Bela Balassa structure l\'intégration économique en 5 étapes progressives : ZLE, Union douanière, Marché commun, Union économique, Union Économique et Monétaire.',
    'L\'union douanière introduit un Tarif Extérieur Commun (TEC) envers le reste du monde.',
    'L\'UEMOA se situe au niveau le plus avancé de l\'intégration avec une monnaie unique et une Banque Centrale commune (BCEAO).',
    'Jacob Viner distingue la création bénéfique de trafic du détournement de trafic.'
  ],
  vocabulary: [
    { word: 'Zone de Libre-Échange', definition: 'Accord éliminant les barrières douanières entre pays signataires tout en laissant chacun libre de ses tarifs envers l\'extérieur.' },
    { word: 'Tarif Extérieur Commun (TEC)', definition: 'Droit de douane unique appliqué par tous les membres d\'une union douanière sur les biens importés de pays tiers.' },
    { word: 'Union Économique et Monétaire', definition: 'Zone d\'intégration totale combinant marché commun, harmonisation des politiques et monnaie unique sous l\'autorité d\'une Banque Centrale.' }
  ],
  exercises: [
    {
      question: 'À quel stade de la classification de Bela Balassa se situe actuellement l\'UEMOA (Union Économique et Monétaire Ouest-Africaine) dont le Sénégal est membre ? Justifiez.',
      correction: 'L\'UEMOA se situe au 5e et dernier stade de la classification de Bela Balassa : c\'est une Union Économique et Monétaire complète. Elle réunit en effet : l\'élimination des droits de douane intérieurs (ZLE), un Tarif Extérieur Commun (Union douanière), la libre circulation des personnes et des capitaux (Marché commun), des critères de convergence macroéconomique (Union économique) et une monnaie unique (le Franc CFA) régulée par une Banque Centrale supranationale unique (la BCEAO).'
    }
  ]
};

export const LESSON_16_ECO_TLE: LessonContent = {
  id: 'eco-tle-ch8-lecon-16',
  number: 'Leçon 16',
  title: 'L\'Expérience de l\'UEMOA, de la CEDEAO et les Perspectives de la ZLECAf',
  subject: 'Économie',
  classLevel: 'Terminale L',
  module: 'Chapitre VIII : Intégration Économique Régionale et Afrique',
  level: 'Terminale (Série L)',
  readTime: '27 min',
  description: 'Bilan et critères de convergence de l\'UEMOA (Franc CFA), projets monétaires de la CEDEAO (l\'Éco), et portée historique de la Zone de Libre-Échange Continentale Africaine (ZLECAf) pour le Sénégal.',
  introduction: 'L\'Afrique de l\'Ouest a été pionnière dans les processus d\'intégration régionale sur le continent africain. Du cadre monétaire de l\'UEMOA à l\'ambition politique de la CEDEAO, jusqu\'au déploiement historique de la Zone de Libre-Échange Continentale Africaine (ZLECAf), les initiatives se multiplient pour briser la balkanisation du marché africain. Cette dernière leçon du programme de Terminale analyse les réalisations concrètes, les blocages persistants et les perspectives d\'avenir pour l\'économie sénégalaise.',
  sections: [
    {
      title: 'I. L\'expérience de l\'UEMOA et de la CEDEAO',
      subsections: [
        {
          subtitle: 'A. L\'UEMOA (Union Économique et Monétaire Ouest-Africaine)',
          content: [
            'Créée à Dakar en janvier 1994, l\'UEMOA regroupe 8 pays partageant le Franc CFA : Bénin, Burkina Faso, Côte d\'Ivoire, Guinée-Bissau, Mali, Niger, Sénégal et Togo.',
            'Principaux acquis :',
            '- L\'application du Tarif Extérieur Commun (TEC-UEMOA) depuis 2000.',
            '- Le Pacte de convergence, de stabilité et de croissance imposant des critères stricts (déficit budgétaire inférieur à 3% du PIB, dette publique plafonnée à 70% du PIB, inflation maîtrisée sous 3%).',
            '- Réformes récentes du Franc CFA : Clôture du compte d\'opérations au Trésor français et retrait des représentants français des organes de gestion de la BCEAO.'
          ]
        },
        {
          subtitle: 'B. La CEDEAO (Communauté Économique des États de l\'Afrique de l\'Ouest)',
          content: [
            'Créée par le Traité de Lagos en 1975, elle rassemble les 15 pays de la sous-région (francophones, anglophones et lusophones).',
            'Acquis majeurs : Libre circulation des citoyens sans visa avec le passeport biométrique CEDEAO.',
            'Défis majeurs : Le projet de monnaie unique commune, l\'« Éco », confronté aux divergences macroéconomiques entre le Nigeria (géant pétrolier représentant 70% du PIB de la CEDEAO) et les pays de l\'UEMOA, ainsi qu\'aux tensions géopolitiques récentes.'
          ]
        }
      ]
    },
    {
      title: 'II. La ZLECAf : Horizon historique du panafricanisme économique',
      subsections: [
        {
          subtitle: 'A. Envergure et objectifs de la ZLECAf',
          content: [
            'Signée à Kigali en 2018 et entrée en vigueur opérationnelle en 2021, la Zone de Libre-Échange Continentale Africaine réunit 54 pays de l\'Union Africaine, formant le plus vaste marché commun du monde par le nombre de nations participantes (1,4 milliard de consommateurs et 3 400 milliards de dollars de PIB combiné).',
            'Objectifs stratégiques :',
            '1. Éliminer progressivement les droits de douane sur 90% des lignes de produits pour faire passer le commerce intra-africain de 15% (taux le plus faible du monde) à plus de 50%.',
            '2. Favoriser l\'industrialisation africaine « Made in Africa » par le développement de chaînes de valeur régionales.',
            '3. Réduire la vulnérabilité de l\'Afrique aux chocs extérieurs par le renforcement de l\'autonomie collective.'
          ]
        },
        {
          subtitle: 'B. Opportunités et impératifs pour le Sénégal',
          content: [
            '- Opportunités : Le Sénégal dispose d\'un tissu industriel dynamique (agroalimentaire, ciment, engrais, BTP, services financiers et numériques) qui peut conquérir de vastes marchés en Afrique de l\'Ouest et centrale.',
            '- Impératifs : Améliorer la compétitivité énergétique (baisser le coût de l\'électricité grâce au gaz domestique), moderniser les chemins de fer et routes transfrontalières, et accélérer la formation professionnelle des jeunes pour répondre aux exigences de la concurrence panafricaine.'
          ]
        }
      ]
    }
  ],
  summary: [
    'L\'UEMOA constitue l\'union économique et monétaire la plus avancée d\'Afrique avec le Tarif Extérieur Commun et la BCEAO.',
    'La CEDEAO garantit la libre circulation des citoyens et porte le projet d\'intégration monétaire de l\'Éco.',
    'La ZLECAf unit 54 nations pour bâtir un marché unique continental de 1,4 milliard d\'habitants et doper le commerce intra-africain.',
    'Pour tirer profit de la ZLECAf, le Sénégal doit transformer son industrie locale et valoriser ses ressources énergétiques nationales.'
  ],
  vocabulary: [
    { word: 'UEMOA', definition: 'Union Économique et Monétaire Ouest-Africaine regroupant 8 pays d\'Afrique de l\'Ouest utilisant le Franc CFA.' },
    { word: 'CEDEAO', definition: 'Communauté Économique des États de l\'Afrique de l\'Ouest regroupant 15 nations de la sous-région.' },
    { word: 'ZLECAf', definition: 'Zone de Libre-Échange Continentale Africaine visant la création d\'un marché commun sans droits de douane pour l\'ensemble du continent.' }
  ],
  exercises: [
    {
      question: 'Sujet de dissertation du Baccalauréat : Pourquoi le développement du commerce intra-africain à travers la ZLECAf est-il considéré comme indispensable pour l\'avenir économique du Sénégal ?',
      correction: 'Plan de dissertation en deux axes : I. Les faiblesses du modèle extraverti traditionnel (forte vulnérabilité aux chocs extérieurs, balance commerciale déficitaire, exportation de matières premières brutes à faible valeur ajoutée soumises à la détérioration des termes de l\'échange). II. Les opportunités stratégiques de la ZLECAf (accès à un marché de 1,4 milliard de consommateurs, stimulation de l\'industrialisation locale « Made in Senegal », économies d\'échelle pour nos industries de transformation, création massive d\'emplois stables pour la jeunesse et consolidation de la souveraineté économique collective de l\'Afrique).'
    }
  ]
};

// =========================================================================
// TABLEAU DES CHAPITRES OFFICIELS DE TERMINALE L
// =========================================================================

export const ECONOMIE_TLE_CHAPTERS = [
  { id: 'all', label: 'Tous les chapitres (8 chapitres du Bac)', count: '16 leçons' },
  { id: 'chap-1', label: 'Chapitre I • La Croissance Économique & Mesures', count: '2 leçons' },
  { id: 'chap-2', label: 'Chapitre II • Développement Durable & Modèle Sénégalais', count: '2 leçons' },
  { id: 'chap-3', label: 'Chapitre III • Fluctuations & Crises Mondiales', count: '2 leçons' },
  { id: 'chap-4', label: 'Chapitre IV • Inflation & Régulation BCEAO', count: '2 leçons' },
  { id: 'chap-5', label: 'Chapitre V • Emploi, Chômage & Informel au Sénégal', count: '2 leçons' },
  { id: 'chap-6', label: 'Chapitre VI • Politiques Économiques (Kaldor & Budget)', count: '2 leçons' },
  { id: 'chap-7', label: 'Chapitre VII • Commerce International & Mondialisation', count: '2 leçons' },
  { id: 'chap-8', label: 'Chapitre VIII • Intégration Africaine (UEMOA, ZLECAf)', count: '2 leçons' }
];

// Compatibilité pour l'ancien filtre
export const ECONOMIE_TLE_PARTS = ECONOMIE_TLE_CHAPTERS;

export const COURSES_ECONOMIE_TLE: ContentData[] = [
  // Chapitre 1
  {
    id: 'eco-tle-cours-1',
    title: 'CHAPITRE I • LEÇON 1 : DÉFINITION, FORMES ET CALCULS DU PIB',
    type: 'cours',
    badge: 'Chapitre I • Croissance',
    description: 'Définition de François Perroux, expansion vs récession, évaluation du PIB par les trois optiques (production, dépenses, revenus) et distinction PIB nominal vs réel.',
    lessonData: LESSON_1_ECO_TLE
  },
  {
    id: 'eco-tle-cours-2',
    title: 'CHAPITRE I • LEÇON 2 : LES SOURCES DE LA CROISSANCE ET L\'INNOVATION',
    type: 'cours',
    badge: 'Chapitre I • Croissance',
    description: 'Croissance extensive versus intensive, la destruction créatrice de Joseph Schumpeter, les 5 types d\'innovations, et les théories de la croissance endogène (Romer, Lucas, Barro).',
    lessonData: LESSON_2_ECO_TLE
  },
  // Chapitre 2
  {
    id: 'eco-tle-cours-3',
    title: 'CHAPITRE II • LEÇON 3 : CROISSANCE VERSUS DÉVELOPPEMENT ET L\'IDH',
    type: 'cours',
    badge: 'Chapitre II • Développement',
    description: 'Distinction quantitatif vs qualitatif (Perroux), limites environnementales et sociales du PIB, calcul et 3 dimensions de l\'Indice de Développement Humain (Amartya Sen).',
    lessonData: LESSON_3_ECO_TLE
  },
  {
    id: 'eco-tle-cours-4',
    title: 'CHAPITRE II • LEÇON 4 : DÉFIS DU DÉVELOPPEMENT AU SÉNÉGAL ET LE PSE',
    type: 'cours',
    badge: 'Chapitre II • Développement',
    description: 'Transition démographique, dépendance alimentaire au riz importé, les trois piliers du Plan Sénégal Émergent (PSE) et gestion stratégique des hydrocarbures (GTA, Sangomar).',
    lessonData: LESSON_4_ECO_TLE
  },
  // Chapitre 3
  {
    id: 'eco-tle-cours-5',
    title: 'CHAPITRE III • LEÇON 5 : LES PHASES DU CYCLE ET LA TYPOLOGIE DES CYCLES',
    type: 'cours',
    badge: 'Chapitre III • Crises & Cycles',
    description: 'Les 4 phases conjoncturelles (expansion, crise, récession, reprise) et analyse des cycles économiques de Kitchin (stocks), Juglar (crédit) et Kondratiev (50 ans d\'innovations).',
    lessonData: LESSON_5_ECO_TLE
  },
  {
    id: 'eco-tle-cours-6',
    title: 'CHAPITRE III • LEÇON 6 : LES GRANDES CRISES : 1929, CHOCS PÉTROLIERS ET 2008',
    type: 'cours',
    badge: 'Chapitre III • Crises & Cycles',
    description: 'Le Krach boursier de Wall Street de 1929, la stagflation des chocs pétroliers de 1973/1979, la crise financière des Subprimes de 2007-2008 et ses impacts sur l\'Afrique.',
    lessonData: LESSON_6_ECO_TLE
  },
  // Chapitre 4
  {
    id: 'eco-tle-cours-7',
    title: 'CHAPITRE IV • LEÇON 7 : L\'INFLATION : DÉFINITIONS, MESURE IPC ET EFFETS',
    type: 'cours',
    badge: 'Chapitre IV • Inflation & Monnaie',
    description: 'Définition scientifique, désinflation, déflation, stagflation, calcul de l\'IPC par l\'ANSD, et impact contrasté sur le pouvoir d\'achat, les épargnants, les débiteurs et l\'État.',
    lessonData: LESSON_7_ECO_TLE
  },
  {
    id: 'eco-tle-cours-8',
    title: 'CHAPITRE IV • LEÇON 8 : LES CAUSES DE L\'INFLATION ET RÉGULATION BCEAO',
    type: 'cours',
    badge: 'Chapitre IV • Inflation & Monnaie',
    description: 'Théories de l\'inflation par la demande (Keynes), par les coûts (chocs d\'offre) et monétariste (Friedman), et instruments anti-inflationnistes de la BCEAO (taux directeurs).',
    lessonData: LESSON_8_ECO_TLE
  },
  // Chapitre 5
  {
    id: 'eco-tle-cours-9',
    title: 'CHAPITRE V • LEÇON 9 : LE CHÔMAGE SELON LE BIT ET DÉBATS THÉORIQUES',
    type: 'cours',
    badge: 'Chapitre V • Emploi & Chômage',
    description: 'Les 3 critères stricts du BIT, taux d\'activité et de chômage, typologies (frictionnel, conjoncturel, structurel) et controverse libérale classique versus keynésienne.',
    lessonData: LESSON_9_ECO_TLE
  },
  {
    id: 'eco-tle-cours-10',
    title: 'CHAPITRE V • LEÇON 10 : L\'ÉCONOMIE INFORMELLE ET LE MARCHÉ DU TRAVAIL SÉNÉGALAIS',
    type: 'cours',
    badge: 'Chapitre V • Emploi & Chômage',
    description: 'Poids prédominant de l\'informel (>85% des emplois), amortisseur social de survie, sous-emploi visible et invisible, travailleurs découragés et politiques d\'insertion (DER/FJ).',
    lessonData: LESSON_10_ECO_TLE
  },
  // Chapitre 6
  {
    id: 'eco-tle-cours-11',
    title: 'CHAPITRE VI • LEÇON 11 : LE CARRÉ MAGIQUE DE NICHOLAS KALDOR',
    type: 'cours',
    badge: 'Chapitre VI • Politiques de l\'État',
    description: 'Les 4 sommets macroéconomiques (croissance, plein emploi, stabilité des prix, équilibre extérieur), courbe de Phillips et dilemmes d\'arbitrage inévitables pour l\'État.',
    lessonData: LESSON_11_ECO_TLE
  },
  {
    id: 'eco-tle-cours-12',
    title: 'CHAPITRE VI • LEÇON 12 : LA POLITIQUE BUDGÉTAIRE ET LE MULTIPLICATEUR',
    type: 'cours',
    badge: 'Chapitre VI • Politiques de l\'État',
    description: 'Budget de l\'État (Loi de Finances), relance keynésienne par le multiplicateur d\'investissement (k = 1 / [1-c]), austérité budgétaire et politiques structurelles de long terme.',
    lessonData: LESSON_12_ECO_TLE
  },
  // Chapitre 7
  {
    id: 'eco-tle-cours-13',
    title: 'CHAPITRE VII • LEÇON 13 : LES THÉORIES DU COMMERCE : SMITH, RICARDO ET HOS',
    type: 'cours',
    badge: 'Chapitre VII • Commerce International',
    description: 'Avantages absolus d\'Adam Smith (1776), loi révolutionnaire des avantages comparatifs de David Ricardo (1817) et modèle des dotations factorielles HOS.',
    lessonData: LESSON_13_ECO_TLE
  },
  {
    id: 'eco-tle-cours-14',
    title: 'CHAPITRE VII • LEÇON 14 : LIBRE-ÉCHANGE, PROTECTIONNISME ET L\'OMC',
    type: 'cours',
    badge: 'Chapitre VII • Commerce International',
    description: 'Avantages du libre-échange, protectionnisme éducateur des industries dans l\'enfance (Friedrich List), barrières tarifaires et non tarifaires, et arbitrage des litiges par l\'OMC.',
    lessonData: LESSON_14_ECO_TLE
  },
  // Chapitre 8
  {
    id: 'eco-tle-cours-15',
    title: 'CHAPITRE VIII • LEÇON 15 : LES ÉTAPES DE L\'INTÉGRATION SELON BELA BALASSA',
    type: 'cours',
    badge: 'Chapitre VIII • Intégration Africaine',
    description: 'Les 5 étapes d\'intégration régionale de Balassa (ZLE, union douanière, marché commun, union économique, union économique et monétaire) et création vs détournement de trafic.',
    lessonData: LESSON_15_ECO_TLE
  },
  {
    id: 'eco-tle-cours-16',
    title: 'CHAPITRE VIII • LEÇON 16 : L\'EXPÉRIENCE UEMOA, CEDEAO ET DÉPLOIEMENT ZLECAF',
    type: 'cours',
    badge: 'Chapitre VIII • Intégration Africaine',
    description: 'Bilan et critères de convergence de l\'UEMOA (Franc CFA), projet monétaire de l\'Éco dans la CEDEAO, et portée historique du marché continental unique de la ZLECAf pour le Sénégal.',
    lessonData: LESSON_16_ECO_TLE
  }
];
