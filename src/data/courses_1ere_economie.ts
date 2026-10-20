// =========================================================================
// COURS COMPLETS D'ÉCONOMIE - CLASSE DE PREMIÈRE L (SÉRIE L1, L2, L)
// Conforme au programme officiel national de l'Éducation Nationale du Sénégal
// Leçons exhaustives, claires, structurées et pédagogiques sans résumé tronqué
// =========================================================================

import { ContentData, LessonContent } from './courses';

export const LESSON_1_ECO_1ERE: LessonContent = {
  id: 'eco-1ere-lecon-1',
  number: 'Leçon 1',
  title: 'Objet, Méthode et Notions Fondamentales de la Science Économique',
  subject: 'Économie',
  classLevel: 'Première L',
  module: 'Module 1 : Les Fondements de l\'Économie',
  level: 'Première (Série L)',
  readTime: '22 min',
  description: 'Comprendre ce qu\'est la science économique, le problème central de la rareté face aux besoins illimités, la distinction entre biens libres et biens économiques, et les deux grandes branches : microéconomie et macroéconomie.',
  introduction: 'L\'économie fait partie intégrante de notre quotidien : chaque fois qu\'un individu achète du pain à la boutique du quartier à Dakar ou à Saint-Louis, chaque fois qu\'une entreprise investit dans de nouvelles machines ou que l\'État sénégalais vote le budget national, des décisions économiques sont prises. Mais qu\'est-ce que la science économique ? Pourquoi est-elle indispensable pour comprendre le monde moderne ? Cette première leçon pose les fondements conceptuels, épistémologiques et méthodologiques indispensables pour tout élève de Première L.',
  sections: [
    {
      title: 'I. Définition et objet de la science économique',
      subsections: [
        {
          subtitle: 'A. Étymologie et évolution historique du terme',
          content: [
            'Le mot « économie » provient du grec ancien « oikonomia », composé de « oikos » (la maison, le domaine) et de « nomos » (la règle, la loi). À l\'origine chez Aristote et Xénophon, l\'économie désignait l\'art de bien gérer les affaires de la maisonnée.',
            'Au XVIIe siècle, l\'économiste français Antoine de Montchrestien (1615) forge l\'expression « Économie politique », étendant cette gestion à l\'échelle de la cité, de la nation et de l\'État tout entier.',
            'Définition classique de Raymond Barre : « La science économique est la science de l\'administration des ressources rares dans une société humaine ; elle étudie les formes que prend le comportement humain dans l\'aménagement de ces ressources ; elle analyse et explique les modalités selon lesquelles un individu ou une société affecte des moyens limités à la satisfaction de besoins nombreux et illimités ».'
          ]
        },
        {
          subtitle: 'B. Le problème économique central : La Rareté',
          content: [
            'Le problème économique fondamental repose sur une contradiction universelle : d\'un côté, les besoins humains sont infinis, multiples et en constante expansion ; de l\'autre côté, les ressources disponibles pour les satisfaire (matières premières, temps, travail, argent, terres cultivables) sont limitées et rares.',
            'La rareté oblige donc chaque individu et chaque société à faire des choix. Choisir d\'utiliser une ressource pour un objectif signifie renoncer à un autre objectif : c\'est la notion fondamentale de « coût d\'opportunité » (ou coût d\'option).'
          ]
        }
      ]
    },
    {
      title: 'II. Les besoins humains et les biens économiques',
      subsections: [
        {
          subtitle: 'A. Analyse et classification des besoins',
          content: [
            'Un besoin est un sentiment de manque ou de privation ressenti par un individu, accompagné du désir de le faire disparaître par la consommation d\'un bien ou d\'un service.',
            'On classe traditionnellement les besoins selon plusieurs typologies complémentaires :',
            '1. Besoins primaires (ou vitaux) : Indispensables à la survie biologique de l\'être humain (se nourrir, boire de l\'eau potable, se loger, se vêtir, se soigner).',
            '2. Besoins secondaires (ou sociaux / civilisationnels) : Nécessaires à une vie décente et intégrée dans la société (éducation, communication téléphonique, transports, loisirs, électricité).',
            '3. Besoins tertiaires (ou de luxe) : Superflus, liés au prestige, à la distinction sociale ou à l\'ostentation (voiture de grand luxe, bijoux de valeur exceptionnelle).',
            'Caractéristiques fondamentales des besoins : ils sont subjectifs (propres à chaque individu), illimités en nombre, saturables individuellement (l\'intensité diminue au fur et à mesure de la consommation) et interdépendants.'
          ]
        },
        {
          subtitle: 'B. La pyramide des besoins d\'Abraham Maslow',
          content: [
            'Le psychologue Abraham Maslow a hiérarchisé les besoins humains sous forme pyramidale en 5 niveaux successifs :',
            '• Niveau 1 (Base) : Besoins physiologiques (faim, soif, sommeil).',
            '• Niveau 2 : Besoins de sécurité (protection contre le danger, emploi stable, logement sécurisé).',
            '• Niveau 3 : Besoins d\'appartenance et d\'amour (famille, amis, communauté scolaire ou religieuse).',
            '• Niveau 4 : Besoins d\'estime (reconnaissance, respect des autres, statut social).',
            '• Niveau 5 (Sommet) : Besoin d\'accomplissement personnel (réalisation de son potentiel, créativité).'
          ]
        },
        {
          subtitle: 'C. Les biens : définition, typologie et caractéristiques',
          content: [
            'Un bien est tout moyen matériel ou immatériel permettant de satisfaire directement ou indirectement un besoin humain.',
            'On distingue rigoureusement deux grandes catégories de biens :'
          ],
          table: {
            headers: ['Catégorie de Biens', 'Définition & Caractéristiques', 'Exemples concrets'],
            rows: [
              ['Biens libres (non économiques)', 'Fournis abondamment par la nature, disponibles sans effort humain ni coût monétaire, non exclusifs.', 'L\'air que l\'on respire, la lumière naturelle du soleil, l\'eau de mer non traitée.'],
              ['Biens économiques', 'Produits par l\'activité humaine, rares, nécessitant un effort et ayant un coût de production ainsi qu\'un prix.', 'Un sac de riz sénégalais, un cahier d\'écolier, un smartphone, un vélo.'],
              ['Biens matériels vs Services immatériels', 'Les biens sont palpables, stockables et transmissibles. Les services sont des prestations immatérielles consommées au moment de leur production.', 'Bien : du pain. Service : une consultation médicale, un trajet en bus Dakar Dem Dikk.'],
              ['Biens de consommation finale', 'Détruits ou utilisés directement par le consommateur pour satisfaire un besoin immédiat.', 'Un vêtement, une mangue, une paire de chaussures.'],
              ['Biens de production (ou d\'investissement)', 'Utilisés par les entreprises pour fabriquer d\'autres biens sans être détruits au premier usage.', 'Un tracteur agricole dans la vallée du fleuve Sénégal, un métier à tisser, un ordinateur.'],
              ['Biens intermédiaires', 'Matières premières et fournitures transformées ou totalement détruites au cours du cycle de production.', 'Le coton transformé en fil, la farine servant à confectionner le pain, le carburant.']
            ]
          }
        }
      ]
    },
    {
      title: 'III. Les grandes branches et méthodes de l\'analyse économique',
      subsections: [
        {
          subtitle: 'A. Microéconomie versus Macroéconomie',
          content: [
            '1. La Microéconomie : Étudie les comportements individuels des agents économiques (un consommateur, un travailleur, une entreprise spécifique) et la manière dont ils prennent leurs décisions d\'allocation de ressources limitées, notamment sur un marché particulier pour déterminer un prix.',
            '2. La Macroéconomie : Étudie l\'économie dans sa globalité au niveau d\'un pays ou d\'une région, à travers des grandeurs globales appelées « agrégats » économiques (le Produit Intérieur Brut ou PIB, le taux de chômage national, le niveau général des prix et l\'inflation, la balance commerciale).'
          ]
        },
        {
          subtitle: 'B. Économie positive versus Économie normative',
          content: [
            '• L\'Économie positive s\'attache à décrire, expliquer et modéliser les faits économiques tels qu\'ils sont en réalité (« ce qui est »). Exemple : « Une hausse du prix du carburant entraîne une hausse des coûts de transport ».',
            '• L\'Économie normative formule des jugements de valeur, des prescriptions et des recommandations sur ce que l\'économie devrait être (« ce qui devrait être »). Exemple : « L\'État sénégalais devrait subventionner les engrais pour soutenir les petits paysans de Kaolack et Fatick ».'
          ]
        }
      ]
    }
  ],
  conclusion: 'En résumé, la science économique naît de la tension universelle entre la rareté des ressources et le caractère infini des besoins humains. Elle cherche à comprendre comment les hommes s\'organisent pour produire, répartir et consommer les richesses afin d\'assurer le bien-être individuel et collectif. Maîtriser ces notions fondamentales est le prérequis indispensable pour aborder l\'étude des agents économiques et du circuit économique national.'
};

export const LESSON_2_ECO_1ERE: LessonContent = {
  id: 'eco-1ere-lecon-2',
  number: 'Leçon 2',
  title: 'Les Agents Économiques et le Circuit Économique National',
  subject: 'Économie',
  classLevel: 'Première L',
  module: 'Module 1 : Les Fondements de l\'Économie',
  level: 'Première (Série L)',
  readTime: '24 min',
  description: 'Étude détaillée des 5 secteurs institutionnels (Ménages, Sociétés non financières, Institutions financières, Administrations publiques, Reste du monde) et modélisation des flux réels et monétaires au sein du circuit économique.',
  introduction: 'Une économie nationale ne fonctionne pas de manière désordonnée : elle est animée par des millions d\'acteurs qui échangent quotidiennement du travail, des marchandises, des impôts et de la monnaie. Pour rendre cette réalité complexe intelligible, la comptabilité nationale regroupe ces millions d\'acteurs en catégories homogènes appelées « agents économiques » ou « secteurs institutionnels », et représente leurs relations réciproques sous la forme d\'un circuit économique fermé et équilibré.',
  sections: [
    {
      title: 'I. Les secteurs institutionnels (Agents économiques)',
      subsections: [
        {
          subtitle: 'A. Définition d\'une unité institutionnelle',
          content: [
            'Un agent économique (ou unité institutionnelle) est un centre élémentaire de décision autonome, caractérisé par un comportement économique homogène, qui possède un patrimoine, prend des décisions d\'affectation de ressources et tient une comptabilité complète.'
          ]
        },
        {
          subtitle: 'B. Tableau synthétique des 5 grands secteurs institutionnels nationaux',
          content: [
            'La comptabilité nationale sénégalaise distingue 5 grands secteurs institutionnels résidents, plus un secteur extérieur :'
          ],
          table: {
            headers: ['Agent Économique', 'Fonction Économique Principale', 'Ressources Principales', 'Dépenses Principales'],
            rows: [
              ['Les Ménages (y compris entreprises individuelles)', 'Consommation finale de biens et services ; fourniture des facteurs de production (travail et capital).', 'Salaires, revenus mixtes, allocations familiales, revenus de propriété.', 'Achat de biens et services de consommation, épargne, impôts directs.'],
              ['Les Sociétés Non Financières (SNF / Entreprises)', 'Production de biens et services marchands non financiers destinés à la vente dans un but lucratif.', 'Recettes tirées de la vente des produits et services (Chiffre d\'affaires).', 'Paiement des salaires, achats de consommations intermédiaires, investissement (FBCF), impôts.'],
              ['Les Sociétés Financières (Banques, Assurances)', 'Financement de l\'économie : collecte de l\'épargne, octroi de crédits et services d\'assurance.', 'Intérêts perçus sur les crédits, commissions bancaires, primes d\'assurance.', 'Paiement des intérêts sur les dépôts, salaires des employés, investissements.'],
              ['Les Administrations Publiques (APU : État, Mairies, CSS)', 'Production de services non marchands collectifs et redistribution des revenus nationaux.', 'Prélèvements obligatoires (impôts, taxes comme la TVA, cotisations sociales).', 'Traitements des fonctionnaires, investissements publics (écoles, hôpitaux, routes), transferts sociaux.'],
              ['Le Reste du Monde (Extérieur)', 'Ensemble des agents économiques non-résidents effectuant des échanges avec le Sénégal.', 'Recettes des exportations sénégalaises, transferts de fonds de la diaspora.', 'Paiement des importations du Sénégal, prêts et investissements directs étrangers (IDE).']
            ]
          }
        }
      ]
    },
    {
      title: 'II. Les flux économiques et la constitution du circuit',
      subsections: [
        {
          subtitle: 'A. Flux réels versus Flux monétaires',
          content: [
            'Les relations entre les agents économiques s\'expriment à travers deux types de flux complémentaires :',
            '1. Les flux réels (ou physiques) : Mouvements concrets de biens matériels, de prestations de services ou de force de travail. Exemple : un ouvrier fournit 40 heures de travail hebdomadaires sur un chantier à Thiès.',
            '2. Les flux monétaires (ou financiers) : Mouvements de monnaie qui constituent la contrepartie financière directe des flux réels. Exemple : l\'entreprise de construction verse un salaire mensuel de 180 000 FCFA à l\'ouvrier.',
            'Principe fondamental : À chaque flux réel correspond généralement un flux monétaire de sens inverse (sauf dans le cas des dons ou transferts sans contrepartie directe).'
          ]
        },
        {
          subtitle: 'B. Les interconnexions majeures du circuit économique',
          content: [
            '• Ménages ⟷ Entreprises : Les ménages apportent leur force de travail aux entreprises en échange d\'un revenu salarial. Ensuite, avec ce salaire, les ménages achètent les biens et services produits par les entreprises.',
            '• Ménages & Entreprises ⟷ Administrations publiques : Les ménages et entreprises paient des impôts, taxes et cotisations sociales à l\'État. En retour, l\'État leur fournit des infrastructures publiques (routes, éclairage public), des services publics gratuits ou quasi-gratuits (écoles, hôpitaux) et des aides sociales.',
            '• Banques ⟷ Tous les agents : Les banques collectent l\'épargne non consommée des ménages et des entreprises et la réinjectent sous forme de crédits d\'investissement et de consommation.',
            '• Économie nationale ⟷ Reste du Monde : Le Sénégal exporte des marchandises (arachide, poisson, phosphates, or, zircon) et importe des biens d\'équipement, du riz et des hydrocarbures.'
          ]
        }
      ]
    },
    {
      title: 'III. L\'équilibre macroéconomique fondamental',
      subsections: [
        {
          subtitle: 'A. L\'égalité Emplois = Ressources',
          content: [
            'Dans une économie nationale, tout ce qui est disponible (Ressources) doit obligatoirement être utilisé (Emplois).',
            'L\'équation fondamentale d\'équilibre macroéconomique s\'écrit :',
            'RESSOURCES = EMPLOIS',
            'PIB + M = C + I + G + X + ΔS',
            'Où :',
            '• PIB : Produit Intérieur Brut (production nationale)',
            '• M : Importations de biens et services en provenance du reste du monde',
            '• C : Consommation finale des ménages',
            '• I : Investissement ou Formation Brute de Capital Fixe (FBCF)',
            '• G : Dépenses de consommation publique des Administrations publiques',
            '• X : Exportations de biens et services vers le reste du monde',
            '• ΔS : Variation des stocks des entreprises'
          ]
        }
      ]
    }
  ],
  conclusion: 'Le circuit économique offre une vision systémique remarquable de la vie économique : il démontre que les agents économiques sont profondément interdépendants. Une crise frappant un secteur (comme une baisse des revenus des ménages ou une hausse brutale des cours mondiaux des hydrocarbures) se propage inévitablement à l\'ensemble du tissu national par le jeu des flux interconnectés.'
};

export const LESSON_3_ECO_1ERE: LessonContent = {
  id: 'eco-1ere-lecon-3',
  number: 'Leçon 3',
  title: 'La Production et les Facteurs de Production',
  subject: 'Économie',
  classLevel: 'Première L',
  module: 'Module 1 : Les Fondements de l\'Économie',
  level: 'Première (Série L)',
  readTime: '23 min',
  description: 'Définition économique de la production marchande et non marchande, analyse approfondie des facteurs travail, capital et ressources naturelles, combinaison productive et mesure de la productivité.',
  introduction: 'Pour survivre et prospérer, toute société humaine doit produire. Qu\'il s\'agisse d\'un atelier de couture artisanale à la Médina, d\'une usine cimentière à Bargny ou d\'un lycée public formant de futurs bacheliers, l\'activité productive est au cœur de la création de richesses. Cette leçon analyse comment les entreprises et institutions combinent divers ingrédients – les facteurs de production – pour générer des biens et services utiles.',
  sections: [
    {
      title: 'I. Définition et typologie de la production',
      subsections: [
        {
          subtitle: 'A. Qu\'est-ce que la production au sens économique ?',
          content: [
            'Au sens économique strict, la production est une activité humaine socialement organisée, consistant à créer des biens ou des services à partir de facteurs de production pour satisfaire des besoins individuels ou collectifs.',
            'Attention : le travail domestique bénévole (faire la cuisine chez soi, nettoyer sa chambre, laver son propre linge) n\'est pas comptabilisé dans la production nationale car il ne fait l\'objet ni d\'une transaction sur un marché ni d\'une rémunération monétaire officielle.'
          ]
        },
        {
          subtitle: 'B. Production marchande versus Production non marchande',
          content: [
            '1. La production marchande : Comprend tous les biens et services vendus sur un marché à un prix dit économiquement significatif, c\'est-à-dire couvrant plus de 50 % des coûts de production. Elle est réalisée principalement par les entreprises privées et publiques dans un but lucratif ou d\'équilibre financier.',
            '2. La production non marchande : Comprend les services fournis gratuitement ou quasi-gratuitement (prix inférieur à 50 % du coût de revient) à la collectivité. Elle est assurée par les administrations publiques (enseignement public, police, justice, défense nationale) et les institutions sans but lucratif (ONG, associations caritatives).'
          ]
        }
      ]
    },
    {
      title: 'II. Les facteurs de production traditionnels',
      subsections: [
        {
          subtitle: 'A. Le facteur Travail',
          content: [
            'Le facteur travail désigne l\'ensemble des activités physiques et intellectuelles rémunérées déployées par l\'homme pour transformer des matières et créer de la richesse.',
            'Deux dimensions caractérisent le facteur travail :',
            '• L\'aspect quantitatif : Mesuré par la population active occupée, le nombre total d\'heures de travail effectuées au cours d\'une période.',
            '• L\'aspect qualitatif : Appelé « Capital humain » (théorie développée par Gary Becker), il dépend du niveau d\'instruction, de la formation professionnelle, de la santé et de l\'expérience des travailleurs.'
          ]
        },
        {
          subtitle: 'B. Le facteur Capital',
          content: [
            'Dans l\'analyse de la production, on s\'intéresse au capital technique (ou physique) :',
            '• Le capital fixe : Ensemble des biens durables utilisés pendant plusieurs cycles de production (plus d\'un an) sans être détruits immédiatement (bâtiments, machines, ordinateurs, camions de livraison). Il subit une usure physique et une obsolescence technologique compensées par l\'amortissement.',
            '• Le capital circulant (ou consommations intermédiaires) : Ensemble des biens qui disparaissent ou sont incorporés dans le produit fini au cours du processus de production (énergie, carburant, matières premières, emballages en carton).'
          ]
        },
        {
          subtitle: 'C. Les ressources naturelles et la terre',
          content: [
            'Considérées comme le troisième facteur originel par les économistes classiques (Adam Smith, David Ricardo), les ressources naturelles regroupent les terres agricoles cultivables, les gisements miniers (phosphates de Taïba, or de Sabodala), les ressources halieutiques marines et les ressources énergétiques (gisements de gaz et de pétrole de Sangomar et Grand Tortue Ahmeyim au Sénégal).'
          ]
        }
      ]
    },
    {
      title: 'III. La combinaison productive, la productivité et les rendements',
      subsections: [
        {
          subtitle: 'A. La combinaison des facteurs : substituabilité et complémentarité',
          content: [
            'Pour produire un volume donné, l\'entrepreneur doit associer une certaine quantité de travail (L) et de capital (K) :',
            '• Facteurs substituables : L\'entrepreneur peut remplacer du travail par des machines (ou inversement). Exemple : une banque sénégalaise remplace des guichetiers par des distributeurs automatiques de billets (GAB). Le choix dépend du coût relatif du travail par rapport au coût du capital.',
            '• Facteurs complémentaires : Les facteurs doivent obligatoirement être associés dans des proportions fixes. Exemple : un camion de transport frigorifique nécessite impérativement un chauffeur qualifié pour fonctionner.'
          ]
        },
        {
          subtitle: 'B. La notion clé de Productivité',
          content: [
            'La productivité mesure l\'efficacité avec laquelle les facteurs de production sont utilisés. Elle rapporte la production obtenue à la quantité de facteurs mis en œuvre :',
            '• Productivité du travail par tête = Quantité produite / Nombre de travailleurs.',
            '• Productivité horaire du travail = Quantité produite / Nombre d\'heures travaillées.',
            'Pourquoi les gains de productivité sont-ils capitaux ? Parce qu\'ils permettent d\'augmenter les salaires, de réduire le temps de travail, de faire baisser les prix pour les consommateurs et d\'accroître les profits des entreprises.'
          ]
        }
      ]
    }
  ],
  conclusion: 'Comprendre la production et la dynamique des facteurs de production est essentiel : c\'est par l\'accroissement de la productivité du travail et des investissements judicieux en capital que le Sénégal et les nations africaines peuvent créer des emplois durables, valoriser leurs ressources naturelles et générer la richesse nécessaire au développement économique.'
};

export const LESSON_4_ECO_1ERE: LessonContent = {
  id: 'eco-1ere-lecon-4',
  number: 'Leçon 4',
  title: 'La Formation et la Répartition des Revenus',
  subject: 'Économie',
  classLevel: 'Première L',
  module: 'Module 2 : Revenus, Consommation et Épargne',
  level: 'Première (Série L)',
  readTime: '22 min',
  description: 'Analyse des revenus primaires du travail et du capital, des mécanismes de redistribution publique par l\'État et des instruments de mesure des inégalités économiques (Courbe de Lorenz et Coefficient de Gini).',
  introduction: 'La richesse créée par la production ne reste pas figée : elle est transformée en revenus distribués à ceux qui ont participé directement ou indirectement à cette production. Comment ces revenus sont-ils répartis entre travailleurs, propriétaires de capitaux et entrepreneurs ? Pourquoi l\'État intervient-il pour corriger les inégalités par la redistribution ? Cette leçon décortique les circuits de répartition primaire et secondaire du revenu national.',
  sections: [
    {
      title: 'I. La formation des revenus primaires',
      subsections: [
        {
          subtitle: 'A. Qu\'est-ce que le revenu primaire ?',
          content: [
            'Les revenus primaires sont les revenus que les agents économiques perçoivent directement en contrepartie de leur participation directe ou indirecte à l\'activité productive.',
            'On distingue trois grandes catégories de revenus primaires :'
          ]
        },
        {
          subtitle: 'B. Les composantes des revenus primaires',
          content: [
            '1. Les revenus du travail (ou revenus salariaux) :',
            'Perçus par les salariés en échange de la mise à disposition de leur force de travail. Ils comprennent le salaire de base, les heures supplémentaires, les primes de rendement, les gratifications et les avantages en nature (logement de fonction, véhicule de service).',
            '2. Les revenus de la propriété et du capital :',
            'Perçus par les détenteurs d\'un patrimoine financier ou immobilier :',
            '• Revenus fonciers (loyers perçus sur la location d\'appartements ou de terrains).',
            '• Revenus mobiliers : dividendes versés aux actionnaires d\'une entreprise, intérêts perçus sur un compte d\'épargne ou une obligation d\'État.',
            '3. Les revenus mixtes :',
            'Revenus perçus par les travailleurs indépendants et entrepreneurs individuels (agriculteurs, commerçants de Sandaga, artisans menuisiers, médecins libéraux, avocats). Ces revenus rémunèrent à la fois le travail fourni par le professionnel et le capital investi dans son activité.'
          ]
        }
      ]
    },
    {
      title: 'II. La redistribution et le revenu disponible',
      subsections: [
        {
          subtitle: 'A. Pourquoi l\'État opère-t-il une redistribution ?',
          content: [
            'Laissée à elle-même, la répartition primaire des revenus engendre de profondes disparités sociales : ceux qui ne peuvent pas travailler (malades, personnes âgées, personnes handicapées, chômeurs) n\'auraient aucun revenu, tandis que les propriétaires de capitaux accumuleraient des fortunes considérables.',
            'L\'État et les organismes de sécurité sociale (comme la Caisse de Sécurité Sociale - CSS et l\'IPRES au Sénégal) organisent donc une redistribution des revenus avec deux objectifs majeurs :',
            '• Un objectif de justice sociale et de réduction des inégalités (redistribution verticale des plus riches vers les plus pauvres).',
            '• Un objectif de couverture des risques sociaux (redistribution horizontale des personnes en bonne santé vers les malades, des actifs vers les retraités).'
          ]
        },
        {
          subtitle: 'B. La formule du Revenu Disponible des ménages',
          content: [
            'Le Revenu Disponible Brut (RDB) est le montant effectif dont dispose un ménage pour consommer et épargner après intervention de l\'État :',
            'REVENU DISPONIBLE = Revenus Primaires + Revenus de Transfert (Prestations sociales) - Prélèvements Obligatoires (Impôts directs + Cotisations sociales)',
            'Exemple concret : Une famille perçoit 350 000 FCFA de salaire net et 20 000 FCFA d\'allocations familiales de la CSS, et paie 15 000 FCFA d\'impôt sur le revenu. Son revenu disponible est de 355 000 FCFA.'
          ]
        }
      ]
    },
    {
      title: 'III. La mesure des inégalités de revenus',
      subsections: [
        {
          subtitle: 'A. La Courbe de Lorenz',
          content: [
            'La courbe de Lorenz est une représentation graphique de la répartition des revenus dans une population. Elle place en abscisse le pourcentage cumulé de la population (ordonné des plus pauvres aux plus riches) et en ordonnée le pourcentage cumulé des revenus perçus.',
            '• La diagonale parfaite (à 45°) représente l\'égalité absolue (les 20 % les plus pauvres perçoivent exactement 20 % du revenu national).',
            '• Plus la courbe de Lorenz s\'éloigne de la diagonale et se creuse vers le bas, plus les inégalités de revenus sont prononcées.'
          ]
        },
        {
          subtitle: 'B. Le Coefficient de Gini',
          content: [
            'Le coefficient de Gini est un indicateur synthétique dérivé de la courbe de Lorenz, compris entre 0 et 1 (ou entre 0 % et 100 %) :',
            '• Gini = 0 : Égalité parfaite (tous les citoyens ont exactement le même revenu).',
            '• Gini = 1 : Inégalité absolue (un seul individu capte l\'intégralité des revenus de toute la nation).',
            'Au Sénégal, le coefficient de Gini se situe autour de 0,38 à 0,40, reflétant des écarts notables entre les zones urbaines (Dakar) et les zones rurales de l\'intérieur du pays.'
          ]
        }
      ]
    }
  ],
  conclusion: 'La répartition des revenus est un enjeu politique, social et économique majeur. Si une rémunération équitable du travail et du risque entrepreneurial est nécessaire pour stimuler l\'initiative privée, une redistribution publique efficace est indispensable pour préserver la cohésion nationale, lutter contre la pauvreté et garantir la paix sociale.'
};

export const LESSON_5_ECO_1ERE: LessonContent = {
  id: 'eco-1ere-lecon-5',
  number: 'Leçon 5',
  title: 'La Consommation des Ménages et l\'Épargne',
  subject: 'Économie',
  classLevel: 'Première L',
  module: 'Module 2 : Revenus, Consommation et Épargne',
  level: 'Première (Série L)',
  readTime: '24 min',
  description: 'Étude des déterminants économiques et sociologiques de la consommation, de la théorie keynésienne, des lois d\'Engel et des motifs de constitution de l\'épargne.',
  introduction: 'Une fois son revenu disponible perçu, chaque ménage se trouve face à un arbitrage fondamental : dépenser immédiatement son argent pour acquérir des biens et services (consommation), ou en mettre une partie en réserve pour l\'avenir (épargne). Quelles sont les lois économiques qui régissent ces comportements ? Comment le niveau de vie transforme-t-il la structure des dépenses d\'un ménage sénégalais ? Cette leçon explore les ressorts de la consommation et de l\'épargne.',
  sections: [
    {
      title: 'I. La consommation : définition et déterminants',
      subsections: [
        {
          subtitle: 'A. Définition et formes de la consommation',
          content: [
            'La consommation est l\'opération économique consistant à acquérir et utiliser des biens ou des services pour satisfaire des besoins, entraînant leur destruction immédiate (biens non durables comme les aliments) ou progressive (biens durables comme un réfrigérateur).',
            'On distingue :',
            '• La consommation individuelle : L\'usage du bien par une personne exclut son usage simultané par une autre (manger un plat de thiéboudienne).',
            '• La consommation collective : Plusieurs personnes peuvent profiter simultanément du même service sans exclusion réciproque (utiliser un pont routier, écouter la radio nationale RTS).'
          ]
        },
        {
          subtitle: 'B. Les déterminants économiques de la consommation',
          content: [
            '1. Le niveau du revenu disponible : C\'est le principal déterminant. Lorsque le revenu augmente, la consommation globale augmente, mais dans une proportion généralement moindre (loi psychologique fondamentale de John Maynard Keynes).',
            '2. Le niveau des prix et le pouvoir d\'achat : Le pouvoir d\'achat mesure la quantité de biens et services qu\'un revenu permet d\'acquérir. Il augmente si les revenus progressent plus vite que les prix.',
            '3. Le taux d\'intérêt et l\'accès au crédit : Des taux de crédit bas encouragent l\'emprunt et la consommation de biens durables.'
          ]
        },
        {
          subtitle: 'C. Les déterminants sociologiques et culturels',
          content: [
            'La consommation n\'est pas un acte purement mathématique ; elle est fortement influencée par :',
            '• L\'effet d\'imitation et de distinction (Thorstein Veblen) : Consommer des biens de prestige pour afficher son statut social ou appartenir à un groupe de référence (cérémonies familiales, baptêmes, mariages au Sénégal avec le phénomène des « ngente » ou « magal »).',
            '• L\'effet de cliquet (James Duesenberry) : La difficulté psychologique pour un ménage de réduire son train de vie lorsque son revenu baisse.',
            '• L\'âge, le milieu social, la publicité et les phénomènes de mode.'
          ]
        }
      ]
    },
    {
      title: 'II. Les lois d\'Ernst Engel sur la structure de la consommation',
      subsections: [
        {
          subtitle: 'A. Énoncé des trois lois d\'Engel',
          content: [
            'Au XIXe siècle, le statisticien allemand Ernst Engel a analysé comment la part des différentes dépenses (le coefficient budgétaire) évolue lorsque le revenu d\'un ménage augmente :',
            '• Première loi : La part des dépenses consacrées à l\'alimentation diminue à mesure que le revenu augmente (même si la dépense alimentaire en valeur absolue augmente, son pourcentage dans le budget global baisse).',
            '• Deuxième loi : La part des dépenses consacrées au logement, au chauffage et à l\'habillement reste relativement stable.',
            '• Troisième loi : La part des dépenses consacrées à la santé, aux loisirs, aux transports, à la culture et à l\'éducation augmente à mesure que le revenu s\'élève.'
          ]
        }
      ]
    },
    {
      title: 'III. L\'épargne : définition, formes et motifs',
      subsections: [
        {
          subtitle: 'A. Définition et mesure de l\'épargne',
          content: [
            'L\'épargne est la part non consommée du revenu disponible au cours d\'une période donnée : Épargne = Revenu disponible - Consommation finale.',
            '• Le taux d\'épargne des ménages = (Épargne brute / Revenu disponible brut) × 100.'
          ]
        },
        {
          subtitle: 'B. Les formes de l\'épargne',
          content: [
            '• Épargne liquide (thésaurisation) : Argent gardé à domicile sous forme de billets ou pièces (« sous le matelas »), qui ne rapporte aucun intérêt et perd de sa valeur avec l\'inflation.',
            '• Épargne financière : Dépôts sur des livrets bancaires rémunérés, comptes à terme, souscription d\'actions ou d\'obligations d\'emprunt.',
            '• Épargne non financière (ou réelle) : Achat de terrains, construction de logements locatifs, achat de bétail ou de bijoux en or.',
            '• Épargne informelle et solidaire : Très répandue en Afrique de l\'Ouest, notamment le système des tontines (« natt » en wolof), qui permet aux membres d\'une communauté de cotiser régulièrement et de financer à tour de rôle des projets sans passer par le système bancaire classique.'
          ]
        },
        {
          subtitle: 'C. Les motifs d\'épargne selon Keynes',
          content: [
            'Selon John Maynard Keynes, les ménages épargnent pour trois grands motifs :',
            '1. Motif de précaution : Faire face aux imprévus de l\'existence (maladie, chômage accidentel, réparations urgentes).',
            '2. Motif de transaction : Différer une dépense importante programmée (achat futur d\'un logement, scolarité des enfants, pèlerinage aux lieux saints).',
            '3. Motif de spéculation : Conserver des liquidités pour profiter ultérieurement d\'opportunités d\'investissement plus rentables.'
          ]
        }
      ]
    }
  ],
  conclusion: 'Consommation et épargne sont les deux faces d\'une même pièce. Pour une économie nationale, un juste équilibre est indispensable : une consommation dynamique soutient les carnets de commande des entreprises locales, tandis qu\'une épargne suffisante est requise pour financer les investissements productifs sans dépendre excessivement de l\'endettement extérieur.'
};

export const LESSON_6_ECO_1ERE: LessonContent = {
  id: 'eco-1ere-lecon-6',
  number: 'Leçon 6',
  title: 'Les Mécanismes du Marché et la Fixation des Prix',
  subject: 'Économie',
  classLevel: 'Première L',
  module: 'Module 3 : Les Marchés et la Monnaie',
  level: 'Première (Série L)',
  readTime: '25 min',
  description: 'Fonctionnement de la loi de l\'offre et de la demande, détermination du prix et des quantités d\'équilibre, et comparaison des structures de marché : Concurrence Pure et Parfaite (CPP), monopole et oligopole.',
  introduction: 'Pourquoi le prix du kilo d\'oignon ou du poisson flambe-t-il à Dakar à l\'approche de la fête de la Tabaski, pour redescendre quelques semaines plus tard ? Comment les prix des marchandises sont-ils fixés dans une économie de marché ? Le marché est le lieu de rencontre où se confrontent des vendeurs et des acheteurs. Cette leçon expose les mécanismes de fixation des prix et les différentes structures de marché qui existent dans la réalité économique.',
  sections: [
    {
      title: 'I. La loi de l\'offre et de la demande',
      subsections: [
        {
          subtitle: 'A. La demande et ses déterminants',
          content: [
            'La demande désigne la quantité d\'un bien ou d\'un service que les acheteurs sont prêts à acquérir pour un niveau de prix donné.',
            '• La loi de la demande : Toutes choses égales par ailleurs (ceteris paribus), la demande est une fonction décroissante du prix. Lorsque le prix augmente, la quantité demandée diminue ; lorsque le prix baisse, la quantité demandée augmente.',
            'L\'élasticité-prix de la demande mesure la sensibilité des acheteurs aux variations de prix : Élasticité = (% de variation de la demande) / (% de variation du prix).',
            '• Pour les biens de première nécessité (pain, eau), la demande est inélastique (les consommateurs continuent d\'acheter même si le prix monte).',
            '• Pour les biens secondaires ou substituables, la demande est très élastique.'
          ]
        },
        {
          subtitle: 'B. L\'offre et ses déterminants',
          content: [
            'L\'offre désigne la quantité d\'un bien ou d\'un service que les producteurs ou vendeurs sont disposés à mettre sur le marché à un prix donné.',
            '• La loi de l\'offre : Toutes choses égales par ailleurs, l\'offre est une fonction croissante du prix. Plus le prix de vente est élevé sur le marché, plus les entreprises sont incitées à produire et vendre pour maximiser leur profit.'
          ]
        },
        {
          subtitle: 'C. Le point d\'équilibre de marché',
          content: [
            'L\'équilibre de marché est atteint à l\'intersection des courbes d\'offre et de demande :',
            '• Le prix d\'équilibre (Pe) est le prix unique pour lequel la quantité offerte par les vendeurs est exactement égale à la quantité demandée par les acheteurs (Qe).',
            '• Si le prix est supérieur au prix d\'équilibre : Il y a un excès d\'offre (surproduction ou invendus). Les vendeurs doivent baisser leurs prix pour écouler leurs stocks.',
            '• Si le prix est inférieur au prix d\'équilibre : Il y a un excès de demande (pénurie). Les acheteurs rivalisent pour obtenir le bien, ce qui fait monter les prix vers l\'équilibre.'
          ]
        }
      ]
    },
    {
      title: 'II. Les structures de marché théoriques et réelles',
      subsections: [
        {
          subtitle: 'A. Le modèle de Concurrence Pure et Parfaite (CPP)',
          content: [
            'Modélisé par les économistes néoclassiques, ce modèle idéal repose sur le respect simultané de 5 conditions strictes :',
            '1. Atomicité du marché : Grand nombre d\'acheteurs et de vendeurs de petite taille, de sorte qu\'aucun acteur ne peut influencer le prix à lui seul (les entreprises sont « preneuses de prix » ou price takers).',
            '2. Homogénéité des produits : Tous les biens proposés par les concurrents sont rigoureusement identiques en qualité et caractéristiques aux yeux des consommateurs.',
            '3. Libre entrée et sortie du marché : Aucune barrière réglementaire, financière ou technique n\'empêche une nouvelle entreprise de s\'installer ou d\'abandonner l\'activité.',
            '4. Transparence de l\'information : Tous les acteurs disposent instantanément et gratuitement d\'une information parfaite sur les prix, la qualité et les disponibilités.',
            '5. Mobilité parfaite des facteurs de production : Le travail et le capital peuvent se déplacer librement et immédiatement d\'un secteur à un autre.'
          ]
        },
        {
          subtitle: 'B. Les marchés de concurrence imparfaite dans la réalité',
          content: [
            'Dans l\'économie réelle, les conditions de la CPP sont rarement vérifiées. On rencontre principalement :'
          ],
          table: {
            headers: ['Structure de marché', 'Nombre de vendeurs', 'Nombre d\'acheteurs', 'Exemples et Pouvoir de marché'],
            rows: [
              ['Monopole', 'Un seul vendeur unique', 'Une infinité d\'acheteurs', 'Le vendeur est « faiseur de prix » (price maker). Exemples : Senelec pour la distribution d\'électricité réseau, SDE/Sen\'Eau pour la distribution d\'eau potable.'],
              ['Oligopole', 'Quelques vendeurs dominants', 'Une infinité d\'acheteurs', 'Chaque entreprise surveille les réactions de ses rivales. Exemples : Le marché de la téléphonie mobile au Sénégal (Orange/Sonatel, Free, Expresso) ou les cimenteries (Sococim, Dangote, Ciments du Sahel).'],
              ['Concurrence monopolistique', 'Grand nombre de vendeurs', 'Grand nombre d\'acheteurs', 'Produits différenciés par la marque, le design ou l\'emballage (Edward Chamberlin). Exemples : Les restaurants, les salons de coiffure, les marques de vêtements.'],
              ['Monopsone / Oligopsone', 'Une infinité de vendeurs', 'Un seul ou quelques rares acheteurs', 'Exemple : L\'État ou la SONACOS achetant la récolte d\'arachide auprès des milliers de paysans du bassin arachidier.']
            ]
          }
        }
      ]
    }
  ],
  conclusion: 'La connaissance des lois du marché et de leurs défaillances est primordiale : lorsque les marchés s\'éloignent de la concurrence (monopoles, cartels d\'entreprises qui s\'entendent sur les prix), l\'État doit intervenir par des régulations, des commissions de la concurrence ou la fixation de prix plafonds sur les denrées de première nécessité pour protéger le pouvoir d\'achat des citoyens.'
};

export const LESSON_7_ECO_1ERE: LessonContent = {
  id: 'eco-1ere-lecon-7',
  number: 'Leçon 7',
  title: 'La Monnaie et le Système Bancaire',
  subject: 'Économie',
  classLevel: 'Première L',
  module: 'Module 3 : Les Marchés et la Monnaie',
  level: 'Première (Série L)',
  readTime: '23 min',
  description: 'Origines de la monnaie, les 3 fonctions fondamentales, les formes historiques et modernes (fiduciaire, scripturale, mobile money), le mécanisme de création monétaire et le rôle de la BCEAO dans la zone UEMOA.',
  introduction: 'Dans les sociétés anciennes, les échanges reposaient sur le troc (échanger un mouton contre des sacs de mil), un système fastidieux qui exigeait la « double coïncidence des désirs ». L\'invention de la monnaie a révolutionné l\'histoire humaine en facilitant les transactions, la division du travail et le développement des marchés. Aujourd\'hui, avec l\'essor fulgurant des paiements mobiles (Wave, Orange Money) au Sénégal, les formes de la monnaie se transforment à grande vitesse.',
  sections: [
    {
      title: 'I. Les fonctions et formes de la monnaie',
      subsections: [
        {
          subtitle: 'A. Les trois fonctions traditionnelles de la monnaie (Aristote)',
          content: [
            '1. Unité de compte (ou étalon de mesure de valeur) : La monnaie sert d\'étalon universel pour chiffrer la valeur de tous les biens et services, permettant d\'exprimer les prix dans une unité commune (au Sénégal, le Franc CFA).',
            '2. Intermédiaire des échanges : Elle est acceptée par tous les agents en paiement d\'une transaction, éliminant définitivement les contraintes paralysantes du troc.',
            '3. Réserve de valeur : Elle permet de différer une dépense dans le temps et de conserver du pouvoir d\'achat entre le moment où l\'on perçoit un revenu et le moment où on le dépense (à condition que l\'inflation ne détruise pas sa valeur).'
          ]
        },
        {
          subtitle: 'B. L\'évolution historique des formes de la monnaie',
          content: [
            '• La monnaie-marchandise : Sel, bétail, tissus, cauris (coquillages utilisés pendant des siècles en Afrique de l\'Ouest).',
            '• La monnaie métallique : Pièces d\'or, d\'argent et de bronze frappées par les souverains, ayant une valeur intrinsèque.',
            '• La monnaie fiduciaire (du latin « fiducia », la confiance) : Billets de banque et pièces de monnaie divisionnaire. Leur valeur matérielle de papier est négligeable par rapport à leur valeur faciale légale garantie par l\'État.',
            '• La monnaie scripturale (du latin « scriptura », l\'écriture) : Monnaie immatérielle constituée par les soldes créditeurs sur les comptes bancaires. Elle circule par des instruments comme les chèques, les virements bancaires et les cartes bancaires (Visa, GIM-UEMOA). Elle représente aujourd\'hui plus de 85 % de la masse monétaire globale.',
            '• La monnaie électronique et le Mobile Money : Très dominant au Sénégal (Orange Money, Wave, Free Money), permettant des transferts d\'argent instantanés et des paiements marchands par téléphone portable, favorisant l\'inclusion financière de millions de citoyens auparavant non bancarisés.'
          ]
        }
      ]
    },
    {
      title: 'II. Le système bancaire et la création monétaire',
      subsections: [
        {
          subtitle: 'A. Comment la monnaie est-elle créée ?',
          content: [
            'Contrairement à une idée reçue, ce n\'est pas la « planche à billets » de l\'État qui crée la majorité de la monnaie. Ce sont les banques commerciales ordinaires (CBAO, SGBS/Société Générale, Ecobank, BHS, BOA, etc.) qui créent de la monnaie scripturale chaque fois qu\'elles accordent un crédit à un ménage ou à une entreprise.',
            'C\'est l\'adage économique célèbre : « Les crédits font les dépôts » (et non l\'inverse).',
            'Lorsqu\'une banque accorde un prêt immobilier de 20 millions FCFA à un client, elle crédite son compte bancaire d\'un simple jeu d\'écritures informatiques : de la nouvelle monnaie vient d\'être injectée dans l\'économie. Lorsque le client rembourse son crédit avec les intérêts, la monnaie créée est détruite.'
          ]
        },
        {
          subtitle: 'B. Le rôle régulateur de la Banque Centrale (la BCEAO)',
          content: [
            'Pour éviter qu\'une création monétaire excessive n\'engendre de l\'inflation ou qu\'une création insuffisante n\'asphyxie la croissance économique, une autorité publique supérieure supervise l\'ensemble : la Banque Centrale.',
            'Pour le Sénégal et 7 autres pays ouest-africains (Bénin, Burkina Faso, Côte d\'Ivoire, Guinée-Bissau, Mali, Niger, Togo), cette institution est la Banque Centrale des États de l\'Afrique de l\'Ouest (BCEAO), dont le siège est situé à Dakar.',
            'Missions fondamentales de la BCEAO :',
            '1. Définir et conduire la politique monétaire au sein de l\'UEMOA pour garantir la stabilité des prix (maîtrise de l\'inflation autour de 2 à 3 %).',
            '2. Émettre les billets et pièces de Franc CFA.',
            '3. Superviser et assurer la solidité des banques commerciales et des systèmes de paiement.',
            '4. Fixer les taux directeurs (le taux auquel les banques commerciales viennent emprunter des liquidités auprès de la BCEAO).'
          ]
        }
      ]
    }
  ],
  conclusion: 'La monnaie repose fondamentalement sur la confiance partagée des agents économiques. Maîtriser les rouages du système monétaire et bancaire permet de comprendre les grandes questions contemporaines : la gestion du Franc CFA dans l\'UEMOA, la maîtrise de l\'inflation, l\'accès au crédit des PME sénégalaises et l\'avenir des monnaies numériques en Afrique.'
};

export const ECONOMIE_1ERE_PARTS = [
  { id: 'all', label: 'Toutes les leçons (7 chapitres)', count: '7' },
  { id: 'part-1', label: 'Partie 1 • Fondements & Acteurs (L1-L3)', count: '3' },
  { id: 'part-2', label: 'Partie 2 • Revenus, Consommation & Épargne (L4-L5)', count: '2' },
  { id: 'part-3', label: 'Partie 3 • Marchés & Monnaie (L6-L7)', count: '2' }
];

export const COURSES_ECONOMIE_1ERE: ContentData[] = [
  {
    id: 'eco-1ere-cours-1',
    title: 'LEÇON 1 : OBJET, MÉTHODE ET NOTIONS FONDAMENTALES DE LA SCIENCE ÉCONOMIQUE',
    type: 'cours',
    badge: 'Partie 1 • Fondements & Acteurs',
    description: 'Sens étymologique, le problème central de la rareté des ressources face aux besoins illimités, typologie des besoins (Maslow), biens libres vs économiques, microéconomie et macroéconomie.',
    lessonData: LESSON_1_ECO_1ERE
  },
  {
    id: 'eco-1ere-cours-2',
    title: 'LEÇON 2 : LES AGENTS ÉCONOMIQUES ET LE CIRCUIT ÉCONOMIQUE NATIONAL',
    type: 'cours',
    badge: 'Partie 1 • Fondements & Acteurs',
    description: 'Les 5 secteurs institutionnels (Ménages, Entreprises, Banques, Administrations publiques, Reste du monde), flux réels vs flux monétaires, et équilibre macroéconomique Emplois = Ressources.',
    lessonData: LESSON_2_ECO_1ERE
  },
  {
    id: 'eco-1ere-cours-3',
    title: 'LEÇON 3 : LA PRODUCTION ET LES FACTEURS DE PRODUCTION',
    type: 'cours',
    badge: 'Partie 1 • Fondements & Acteurs',
    description: 'Production marchande et non marchande, les facteurs travail, capital fixe/circulant et ressources naturelles, combinaison productive, productivité et rendements d\'échelle.',
    lessonData: LESSON_3_ECO_1ERE
  },
  {
    id: 'eco-1ere-cours-4',
    title: 'LEÇON 4 : LA FORMATION ET LA RÉPARTITION DES REVENUS',
    type: 'cours',
    badge: 'Partie 2 • Revenus & Consommation',
    description: 'Revenus primaires du travail et du capital, revenus mixtes, mécanismes de redistribution publique par l\'État, revenu disponible, mesure des inégalités (Courbe de Lorenz, Coefficient de Gini).',
    lessonData: LESSON_4_ECO_1ERE
  },
  {
    id: 'eco-1ere-cours-5',
    title: 'LEÇON 5 : LA CONSOMMATION DES MÉNAGES ET L\'ÉPARGNE',
    type: 'cours',
    badge: 'Partie 2 • Revenus & Consommation',
    description: 'Déterminants économiques et sociologiques de la consommation (Veblen, Keynes), les 3 lois d\'Engel sur les budgets familiaux, formes de l\'épargne (financière, tontines) et motifs keynésiens.',
    lessonData: LESSON_5_ECO_1ERE
  },
  {
    id: 'eco-1ere-cours-6',
    title: 'LEÇON 6 : LES MÉCANISMES DU MARCHÉ ET LA FIXATION DES PRIX',
    type: 'cours',
    badge: 'Partie 3 • Marchés & Monnaie',
    description: 'Loi de l\'offre et de la demande, détermination du prix d\'équilibre, modèle de Concurrence Pure et Parfaite (les 5 conditions), et concurrence imparfaite (monopole, oligopole, cartel).',
    lessonData: LESSON_6_ECO_1ERE
  },
  {
    id: 'eco-1ere-cours-7',
    title: 'LEÇON 7 : LA MONNAIE ET LE SYSTÈME BANCAIRE',
    type: 'cours',
    badge: 'Partie 3 • Marchés & Monnaie',
    description: 'Les 3 fonctions de la monnaie, évolution historique (fiduciaire, scripturale, mobile money Wave/Orange Money), création monétaire par les banques (« les crédits font les dépôts ») et rôle de la BCEAO.',
    lessonData: LESSON_7_ECO_1ERE
  }
];
