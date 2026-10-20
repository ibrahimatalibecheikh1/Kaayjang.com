// =========================================================================
// COURS COMPLETS D'ÉCONOMIE - CLASSE DE TERMINALE L (SÉRIE L1, L2, L)
// Conforme au programme officiel de l'Office du Baccalauréat de la République du Sénégal
// 8 chapitres et modules exhaustifs, approfondis, pédagogiques et sans résumé tronqué
// =========================================================================

import { ContentData, LessonContent } from './courses';

export const LESSON_1_ECO_TLE: LessonContent = {
  id: 'eco-tle-lecon-1',
  number: 'Leçon 1',
  title: 'La Croissance Économique et ses Mesures',
  subject: 'Économie',
  classLevel: 'Terminale L',
  module: 'Module 1 : Croissance Économique, Crises et Développement',
  level: 'Terminale (Série L)',
  readTime: '26 min',
  description: 'Définition théorique de la croissance économique, calcul du Produit Intérieur Brut (PIB) par les trois optiques (production, dépenses, revenus), distinction PIB nominal versus réel, et analyse des sources extensives et intensives de la croissance.',
  introduction: 'La quête de la croissance économique est devenue l\'objectif prioritaire de toutes les politiques gouvernementales à travers le monde. Au Sénégal, les débats économiques portent constamment sur le taux de croissance annuel du PIB (visant 6 à 8 % avec l\'exploitation des ressources gazières et pétrolières). Mais comment définit-on rigoureusement la croissance ? Comment est-elle mesurée par les statisticiens de l\'ANSD (Agence Nationale de la Statistique et de la Démographie) ? Quels sont les véritables moteurs qui permettent à une nation de s\'enrichir durablement ? Cette première leçon pose le cadre théorique et analytique indispensable pour le Baccalauréat.',
  sections: [
    {
      title: 'I. Définition et caractéristiques de la croissance économique',
      subsections: [
        {
          subtitle: 'A. Définition de référence (François Perroux)',
          content: [
            'L\'économiste français François Perroux définit la croissance économique comme : « L\'augmentation soutenue pendant une ou plusieurs périodes longues d\'un indicateur de dimension : pour une nation, le produit global net en termes réels ».',
            'Cette définition met en lumière trois éléments fondamentaux :',
            '1. Un phénomène quantitatif : Il s\'agit d\'une hausse mesurable du volume des biens et services créés.',
            '2. Un phénomène durable : Une hausse ponctuelle sur quelques mois ne constitue pas une croissance ; elle doit s\'inscrire dans la durée.',
            '3. Un phénomène mesuré en termes réels : La croissance doit être purgée de l\'effet trompeur de la hausse des prix (l\'inflation).'
          ]
        },
        {
          subtitle: 'B. Croissance versus Expansion et Fluctuations',
          content: [
            'Il ne faut pas confondre la croissance (phénomène de longue période sur plusieurs années ou décennies) avec l\'expansion (phase ascendante de courte durée d\'un cycle économique) ou le simple rattrapage conjoncturel après une récession.'
          ]
        }
      ]
    },
    {
      title: 'II. La mesure de la croissance : Le Produit Intérieur Brut (PIB)',
      subsections: [
        {
          subtitle: 'A. Définition et champ d\'application du PIB',
          content: [
            'Le PIB est l\'agrégat central de la comptabilité nationale. Il mesure la valeur marchande totale de l\'ensemble des biens et services finals produits sur le territoire économique d\'un pays au cours d\'une année donnée, par l\'ensemble des agents économiques résidents (qu\'ils soient de nationalité sénégalaise ou étrangère).',
            'Différence avec le Produit National Brut (PNB ou Revenu National Brut - RNB) :',
            '• Le PIB repose sur le critère de territorialité (ce qui est produit à l\'intérieur des frontières du Sénégal).',
            '• Le RNB repose sur le critère de nationalité (revenus perçus par les agents sénégalais résidents ou expatriés à l\'étranger, en retranchant les revenus transférés à l\'étranger par les firmes étrangères opérant au Sénégal).'
          ]
        },
        {
          subtitle: 'B. Les trois méthodes officielles de calcul du PIB',
          content: [
            'Les comptables nationaux calculent le PIB selon trois optiques complémentaires qui aboutissent au même résultat :'
          ],
          table: {
            headers: ['Optique de Calcul', 'Formule Fondamentale', 'Explication Économique'],
            rows: [
              ['Optique de la Production', 'PIB = Somme des Valeurs Ajoutées (VA) + Impôts sur les produits - Subventions sur les produits', 'On additionne la richesse réelle créée par chaque entreprise (VA = Chiffre d\'affaires - Consommations intermédiaires) pour éviter de compter deux fois les matières premières.'],
              ['Optique de la Dépense', 'PIB = C + I + G + (X - M)', 'Somme des dépenses finales : Consommation des ménages (C) + Investissement / FBCF (I) + Dépenses publiques de l\'État (G) + Solde de la balance commerciale (Exportations X - Importations M).'],
              ['Optique du Revenu', 'PIB = Rémunération des salariés + Excédent Brut d\'Exploitation (EBE/profits) + Impôts sur la production nets des subventions', 'Mesure la manière dont la richesse créée est distribuée entre le facteur travail (salaires) et le facteur capital (profits des entreprises).']
            ]
          }
        },
        {
          subtitle: 'C. PIB nominal versus PIB réel (en volume)',
          content: [
            '• Le PIB nominal (ou à prix courants) : Évalué aux prix de l\'année en cours. Il peut augmenter simplement parce que les prix ont grimpé, sans qu\'aucune marchandise supplémentaire n\'ait été fabriquée.',
            '• Le PIB réel (ou en volume / à prix constants) : Évalué aux prix d\'une année de base de référence. Il mesure la véritable variation des quantités physiques produites.',
            '• Formule : PIB réel = (PIB nominal / Indice déflateur du PIB) × 100.',
            '• Taux de croissance économique = [(PIB réel année N - PIB réel année N-1) / PIB réel année N-1] × 100.'
          ]
        }
      ]
    },
    {
      title: 'III. Les sources et moteurs de la croissance',
      subsections: [
        {
          subtitle: 'A. Croissance extensive versus Croissance intensive',
          content: [
            '1. La croissance extensive : Obtenue par l\'augmentation de la quantité des facteurs de production utilisés (embaucher davantage de travailleurs, construire de nouvelles usines ou défricher de nouvelles terres agricoles).',
            '2. La croissance intensive : Obtenue par l\'amélioration de l\'efficacité et de la productivité des facteurs déjà existants, notamment grâce au progrès technique, à l\'organisation du travail et à l\'élévation du niveau de formation.'
          ]
        },
        {
          subtitle: 'B. Le Progrès Technique et l\'innovation (Joseph Schumpeter)',
          content: [
            'L\'économiste autrichien Joseph Schumpeter a démontré que le progrès technique est le moteur fondamental du capitalisme moderne.',
            'L\'entrepreneur-innovateur introduit de nouvelles combinaisons productives (nouveaux produits, nouvelles méthodes de production, nouveaux marchés, nouvelles sources de matières premières ou nouvelle organisation).',
            'Ce processus génère la « Destruction créatrice » : les innovations détruisent les anciennes activités devenues obsolètes (les lampes à pétrole remplacées par l\'électricité, les courriers postaux par les courriels) tout en créant de nouveaux secteurs dynamiques et générateurs d\'emplois qualifiés.'
          ]
        }
      ]
    }
  ],
  conclusion: 'Le PIB est un indicateur indispensable pour piloter une économie, mais il présente des limites reconnues : il ne comptabilise pas le travail domestique bénévole, ignore les activités informelles non déclarées, et ne déduit pas les destructions de l\'environnement (pollution, déforestation). Pour appréhender le bien-être réel des populations, l\'analyse économique doit impérativement dépasser la seule croissance pour aborder le concept qualitatif de développement.'
};

export const LESSON_2_ECO_TLE: LessonContent = {
  id: 'eco-tle-lecon-2',
  number: 'Leçon 2',
  title: 'Croissance, Développement et Développement Durable au Sénégal',
  subject: 'Économie',
  classLevel: 'Terminale L',
  module: 'Module 1 : Croissance Économique, Crises et Développement',
  level: 'Terminale (Série L)',
  readTime: '25 min',
  description: 'Distinction fondamentale entre croissance et développement, étude de l\'Indice de Développement Humain (IDH), analyse des freins au développement en Afrique subsaharienne et perspectives du Plan Sénégal Émergent (PSE).',
  introduction: 'Peut-on avoir une forte croissance économique sans que la population ne voie son niveau de vie s\'améliorer ? L\'histoire économique montre que de nombreux pays riches en matières premières (pétrole, minerais) ont affiché des taux de croissance spectaculaires sans pour autant réduire la misère ou faire progresser l\'éducation. Cette réalité impose de distinguer nettement la croissance (quantitative) du développement (qualitatif), et d\'analyser les conditions d\'un développement durable et équitable au Sénégal.',
  sections: [
    {
      title: 'I. La distinction conceptuelle : Croissance et Développement',
      subsections: [
        {
          subtitle: 'A. Définitions comparées',
          content: [
            '• La croissance économique est un phénomène quantitatif mesurable, correspondant à l\'augmentation du volume de biens et services produits (hausse du PIB).',
            '• Le développement économique et social est un processus qualitatif et durable de transformation des structures économiques, sociales, démographiques et institutionnelles, permettant l\'élévation générale du niveau de vie et du bien-être de l\'ensemble de la population.',
            'Synthèse célèbre : « La croissance est une accumulation de richesses ; le développement est une transformation de la société ».'
          ]
        },
        {
          subtitle: 'B. Les relations de causalité entre les deux notions',
          content: [
            'La croissance est une condition nécessaire mais non suffisante au développement. Sans croissance, l\'État ne dispose pas de recettes fiscales pour construire des écoles, des universités et des hôpitaux. Cependant, une croissance mal partagée peut enrichir une infime minorité tout en laissant la majorité dans la pauvreté, sans engendrer de véritable développement.'
          ]
        }
      ]
    },
    {
      title: 'II. Les indicateurs de mesure du développement',
      subsections: [
        {
          subtitle: 'A. Les limites du PIB par habitant',
          content: [
            'Le PIB par habitant (PIB divisé par la population) donne une moyenne statistique qui masque les profondes inégalités internes et ne dit rien sur l\'état sanitaire, le niveau d\'alphabétisation ou les libertés publiques d\'une société.'
          ]
        },
        {
          subtitle: 'B. L\'Indice de Développement Humain (IDH) du PNUD',
          content: [
            'Créé en 1990 par les économistes Amartya Sen (Prix Nobel) et Mahbub ul Haq pour le Programme des Nations Unies pour le Développement (PNUD), l\'IDH est un indice composite compris entre 0 et 1, fondé sur trois dimensions fondamentales :',
            '1. La santé et la longévité : Mesurée par l\'espérance de vie à la naissance.',
            '2. L\'éducation et le savoir : Mesuré par la durée moyenne de scolarisation des adultes et la durée attendue de scolarisation des enfants.',
            '3. Le niveau de vie décent : Mesuré par le Revenu National Brut (RNB) par habitant exprimé en Parité de Pouvoir d\'Achat (PPA en dollars).',
            'Classification mondiale du PNUD : IDH très élevé (≥ 0,800), IDH élevé (0,700 - 0,799), IDH moyen (0,550 - 0,699), et IDH faible (< 0,550). Le Sénégal se situe actuellement dans la catégorie IDH faible à intermédiaire (autour de 0,511), avec des progrès constants dans la scolarisation et la santé maternelle.'
          ]
        }
      ]
    },
    {
      title: 'III. Les défis du développement et le modèle sénégalais',
      subsections: [
        {
          subtitle: 'A. Les obstacles structurels au développement en Afrique de l\'Ouest',
          content: [
            '• La dépendance envers les matières premières brutes non transformées (vulnérabilité aux fluctuations des cours mondiaux).',
            '• Le déficit en infrastructures énergétiques et de transport, entraînant des coûts de production élevés.',
            '• La croissance démographique rapide nécessitant des investissements massifs dans l\'éducation et la santé.',
            '• Le poids prépondérant du secteur informel et la faiblesse du tissu industriel manufacturier.'
          ]
        },
        {
          subtitle: 'B. Le Plan Sénégal Émergent (PSE) et le développement durable',
          content: [
            'Pour surmonter ces défis, le Sénégal met en œuvre des stratégies d\'émergence économique reposant sur trois piliers fondamentaux :',
            '1. Transformation structurelle de l\'économie : Modernisation de l\'agriculture irriguée dans la vallée du fleuve, industrialisation locale (agrobusiness, cimenteries, mines) et valorisation des ressources gazières et pétrolières.',
            '2. Capital humain et protection sociale : Bourses de sécurité familiale, Couverture Maladie Universelle (CMU), formation technique des jeunes.',
            '3. Gouvernance, paix et sécurité : Renforcement de l\'État de droit, transparence financière et décentralisation équilibrée des territoires (pôles de développement de Diamniadio, Thiès, Kaolack, Ziguinchor).'
          ]
        }
      ]
    }
  ],
  conclusion: 'Le développement véritable ne peut être que durable : il doit répondre aux besoins des générations actuelles sans compromettre la capacité des générations futures à satisfaire les leurs (Rapport Brundtland, 1987). Pour la jeunesse sénégalaise, réussir ce pari implique de concilier efficacité économique, justice sociale et préservation des écosystèmes naturels.'
};

export const LESSON_3_ECO_TLE: LessonContent = {
  id: 'eco-tle-lecon-3',
  number: 'Leçon 3',
  title: 'Les Crises Économiques et les Fluctuations Conjoncturelles',
  subject: 'Économie',
  classLevel: 'Terminale L',
  module: 'Module 1 : Croissance Économique, Crises et Développement',
  level: 'Terminale (Série L)',
  readTime: '24 min',
  description: 'Analyse des cycles économiques (Kitchin, Juglar, Kondratiev), des mécanismes de retournement conjoncturel, et étude approfondie des grandes crises historiques (1929, chocs pétroliers, subprimes de 2008).',
  introduction: 'L\'histoire économique n\'est pas un long fleuve tranquille : des périodes de prospérité éclatante alternent avec des phases de dépression brutale, de faillites d\'entreprises et de flambée du chômage. Pourquoi l\'activité économique fluctue-t-elle ainsi ? Quels sont les mécanismes qui transforment un emballement financier en une crise mondiale dévastatrice ? Cette leçon analyse la nature des cycles économiques et tire les enseignements des grandes crises qui ont façonné le monde contemporain.',
  sections: [
    {
      title: 'I. Les cycles économiques et les phases des fluctuations',
      subsections: [
        {
          subtitle: 'A. Qu\'est-ce qu\'un cycle économique ?',
          content: [
            'Un cycle économique est une fluctuation périodique et récurrente de l\'activité économique globale, caractérisée par une alternance régulière de phases de hausse et de baisse du rythme de production.'
          ]
        },
        {
          subtitle: 'B. Les 4 phases successives d\'un cycle',
          content: [
            '1. L\'expansion : Période d\'accélération de la croissance du PIB, d\'augmentation des investissements, de hausse des embauches et d\'optimisme des agents.',
            '2. La crise (au sens strict) : Point de retournement supérieur où la croissance ralentit brusquement ou s\'effondre, souvent déclenchée par un krach boursier, une hausse brutale des taux ou un choc géopolitique.',
            '3. La récession ou dépression :',
            '• Récession : Ralentissement temporaire de l\'activité (techniquement, deux trimestres consécutifs de recul du PIB).',
            '• Dépression : Baisse profonde et durable de la production, accompagnée d\'une chute des prix (déflation) et d\'un chômage massif.',
            '4. La reprise : Point de retournement inférieur où l\'investissement repart, les stocks s\'épuisent et la machine productive redémarre vers un nouveau cycle.'
          ]
        },
        {
          subtitle: 'C. La typologie des grands cycles',
          content: [
            '• Le cycle Kitchin (cycle court de 3 à 4 ans) : Lié aux fluctuations des stocks des entreprises.',
            '• Le cycle Juglar (cycle majeur des affaires de 7 à 10 ans) : Lié aux cycles de l\'investissement en capital fixe et au crédit bancaire.',
            '• Le cycle Kondratiev (ondes longues de 50 à 60 ans) : Théorisé par l\'économiste russe Nikolaï Kondratiev et repris par Schumpeter, il s\'explique par l\'apparition de grappes d\'innovations majeures (vapeur/charbon, chemin de fer/acier, électricité/automobile, informatique/internet).'
          ]
        }
      ]
    },
    {
      title: 'II. Étude des grandes crises historiques et contemporaines',
      subsections: [
        {
          subtitle: 'A. La Grande Dépression de 1929',
          content: [
            '• Déclencheur : Le krach boursier de Wall Street le jeudi 24 octobre 1929 (« Jeudi Noir »), consécutif à une spéculation financière débridée alimentée par l\'endettement.',
            '• Mécanisme de contagion : Faillite en chaîne des banques américaines, arrêt du crédit, effondrement de la production industrielle (-50 % aux États-Unis), explosion du chômage touchant un quart des actifs américains.',
            '• Conséquences : Émergence du New Deal du président Franklin D. Roosevelt et fondation de la théorie macroéconomique de Keynes préconisant l\'intervention active de l\'État.'
          ]
        },
        {
          subtitle: 'B. Les chocs pétroliers de 1973 et 1979',
          content: [
            '• Crises d\'offre inédites : Le quadruplement des prix du baril de pétrole brut par l\'OPEP en 1973 (Guerre du Kippour) puis en 1979 (Révolution iranienne) crée un phénomène nouveau : la « Stagflation » (stagnation économique couplée à une inflation galopante).',
            '• Cette crise met en difficulté les politiques de relance keynésiennes traditionnelles et favorise la montée des théories libérales monétaristes (Milton Friedman).'
          ]
        },
        {
          subtitle: 'C. La crise financière des « Subprimes » de 2007-2008',
          content: [
            '• Origine : Octroi massif aux États-Unis de crédits immobiliers risqués (subprimes) à des ménages insolvables, transformés en produits financiers opaques par la titrisation et disséminés dans les banques du monde entier.',
            '• Éclatement : Faillite historique de la banque d\'affaires Lehman Brothers en septembre 2008, gel du marché interbancaire mondial, récession planétaire généralisée nécessitant le sauvetage public massif des banques par les États.'
          ]
        }
      ]
    }
  ],
  conclusion: 'Les crises économiques ne sont pas des fatalités imprévisibles, mais des ruptures révélatrices des déséquilibres accumulés dans une économie (spéculation financière, endettement excessif, chocs externes). Elles obligent les États et les banques centrales à réguler plus rigoureusement les marchés financiers et à mettre en place des politiques macroéconomiques de stabilisation.'
};

export const LESSON_4_ECO_TLE: LessonContent = {
  id: 'eco-tle-lecon-4',
  number: 'Leçon 4',
  title: 'L\'Inflation : Mécanismes, Conséquences et Régulation',
  subject: 'Économie',
  classLevel: 'Terminale L',
  module: 'Module 2 : Déséquilibres Macroéconomiques et Politiques de Régulation',
  level: 'Terminale (Série L)',
  readTime: '23 min',
  description: 'Définition et mesure de l\'inflation par l\'Indice des Prix à la Consommation (IPC), analyse des causes (demande, coûts, monnaie) et conséquences économiques et sociales, instruments de désinflation conduits par la BCEAO.',
  introduction: 'Lorsque le prix du sac de riz, du litre d\'huile de cuisine, de l\'essence ou du loyer ne cesse d\'augmenter au Sénégal, le quotidien de chaque famille est directement affecté : on parle alors de la « cherté de la vie ». En économie, ce phénomène porte un nom précis : l\'inflation. Pourquoi la hausse des prix survient-elle ? Est-elle causée par les commerçants, par les banques ou par des déséquilibres internationaux ? Comment les banques centrales agissent-elles pour juguler la hausse des prix ? Cette leçon examine les ressorts profonds de l\'inflation.',
  sections: [
    {
      title: 'I. Définition et mesure de l\'inflation',
      subsections: [
        {
          subtitle: 'A. Définition scientifique de l\'inflation',
          content: [
            'L\'inflation est la hausse généralisée, auto-entretenue et cumulative du niveau général des prix des biens et des services dans une économie pendant une période prolongée.',
            'Deux précisions cruciales :',
            '1. La hausse doit être généralisée : L\'augmentation isolée du prix des oignons due à une mauvaise récolte n\'est pas de l\'inflation si les autres prix restent stables.',
            '2. Elle entraîne une dépréciation de la monnaie : À somme d\'argent égale, le consommateur achète moins de biens réels ; il y a perte de pouvoir d\'achat de la monnaie.'
          ]
        },
        {
          subtitle: 'B. Notions connexes à maîtriser au Baccalauréat',
          content: [
            '• La désinflation : Ralentissement du rythme de l\'inflation (les prix continuent d\'augmenter, mais à une vitesse plus faible, par exemple passer de 8 % à 3 % par an).',
            '• La déflation : Baisse généralisée et continue des prix (inflation négative, ex : -2 %). C\'est un piège dangereux car elle pousse les ménages à reporter leurs achats en attendant des prix encore plus bas, provoquant récession et faillites.',
            '• L\'hyperinflation : Hausse vertigineuse, incontrôlée et destructrice des prix (dépassant souvent 50 % par mois, comme en Allemagne en 1923 ou au Zimbabwe dans les années 2000).'
          ]
        },
        {
          subtitle: 'C. L\'Indice des Prix à la Consommation (IPC)',
          content: [
            'Au Sénégal, l\'ANSD mesure mensuellement l\'Indice Harmonisé des Prix à la Consommation (IHPC) dans le cadre de l\'UEMOA. Cet indice suit l\'évolution des prix d\'un « panier type de la ménagère » représentatif des habitudes de consommation (alimentation, logement, transport, santé).'
          ]
        }
      ]
    },
    {
      title: 'II. Les causes fondamentales de l\'inflation',
      subsections: [
        {
          subtitle: 'A. L\'inflation par la demande (optique keynésienne)',
          content: [
            'Survient lorsque la demande globale de biens et services excède les capacités productives immédiates de l\'économie. Comme l\'appareil productif ne peut pas fabriquer davantage dans l\'immédiat, l\'ajustement se fait par une flambée des prix (« trop d\'argent pourchasse trop peu de biens »).'
          ]
        },
        {
          subtitle: 'B. L\'inflation par les coûts',
          content: [
            'Survient lorsque les coûts de revient des entreprises augmentent et qu\'elles répercutent cette hausse sur leurs prix de vente pour préserver leurs marges bénéficiaires :',
            '• Hausse du prix des matières premières importées (pétrole, engrais, céréales) : on parle d\'« inflation importée ».',
            '• Hausse des salaires supérieure aux gains de productivité (spirale salaires-prix).',
            '• Hausse des taux d\'intérêt ou des impôts pesant sur la production.'
          ]
        },
        {
          subtitle: 'C. L\'inflation par la création monétaire (optique monétariste)',
          content: [
            'Selon Milton Friedman : « L\'inflation est toujours et partout un phénomène monétaire ». Si la quantité de monnaie en circulation dans l\'économie progresse plus vite que la quantité réelle de biens et services produits, la valeur relative de la monnaie s\'effondre et les prix s\'envolent mathématiquement.'
          ]
        }
      ]
    },
    {
      title: 'III. Les conséquences et la lutte contre l\'inflation',
      subsections: [
        {
          subtitle: 'A. Les conséquences économiques et sociales',
          content: [
            '• Victimes de l\'inflation : Les salariés à revenu fixe, les retraités et les épargnants (leur épargne perd de sa valeur réelle).',
            '• Bénéficiaires relatifs : Les emprunteurs et débiteurs (le poids réel de leur dette passée diminue en monnaie constante).',
            '• Perte de compétitivité extérieure : Si les produits sénégalais deviennent plus chers que ceux des pays voisins, les exportations baissent et les importations augmentent, dégradant la balance commerciale.'
          ]
        },
        {
          subtitle: 'B. Les instruments de lutte conduits par la BCEAO',
          content: [
            'La Banque Centrale des États de l\'Afrique de l\'Ouest (BCEAO) a pour mission constitutionnelle de maintenir l\'inflation sous le seuil cible de 3 % par an dans l\'UEMOA.',
            'Ses armes principales :',
            '• Relever les taux directeurs : Rendre le crédit plus cher pour les banques et les clients, ce qui ralentit la consommation et l\'investissement, freinant ainsi la demande globale et la hausse des prix.',
            '• Mesures d\'urgence de l\'État : Exonération temporaire de droits de douane ou de TVA sur les denrées vitales (riz, huile, sucre) et subventions ciblées sur l\'électricité et le carburant.'
          ]
        }
      ]
    }
  ],
  conclusion: 'La stabilité des prix est la pierre angulaire de la confiance économique. Une inflation modérée (autour de 2 %) est considérée comme un lubrifiant utile pour l\'activité, mais une inflation élevée appauvrit directement les classes populaires et fragilise l\'ensemble de l\'économie nationale.'
};

export const LESSON_5_ECO_TLE: LessonContent = {
  id: 'eco-tle-lecon-5',
  number: 'Leçon 5',
  title: 'L\'Emploi, le Chômage et le Marché du Travail au Sénégal',
  subject: 'Économie',
  classLevel: 'Terminale L',
  module: 'Module 2 : Déséquilibres Macroéconomiques et Politiques de Régulation',
  level: 'Terminale (Série L)',
  readTime: '25 min',
  description: 'Définition internationale du chômeur (norme BIT), indicateurs clés du marché du travail, analyse des formes de chômage et décryptage des réalités du travail au Sénégal : prédominance du secteur informel et sous-emploi des jeunes.',
  introduction: 'Disposer d\'un travail décent et justement rémunéré est l\'aspiration première de millions de jeunes sénégalais sortant des universités, des lycées et des centres d\'apprentissage. Pourtant, l\'accès à un emploi formel reste l\'un des défis les plus redoutables de notre pays. Qu\'est-ce qu\'un chômeur selon les normes internationales ? Quelles sont les causes du chômage et pourquoi les réalités du marché du travail au Sénégal diffèrent-elles de celles des pays industrialisés ? Cette leçon propose une analyse économique rigoureuse de l\'emploi.',
  sections: [
    {
      title: 'I. Définition et mesure du chômage selon le BIT',
      subsections: [
        {
          subtitle: 'A. Les trois critères stricts du Bureau International du Travail (BIT)',
          content: [
            'Selon la définition officielle du BIT adoptée par l\'ANSD au Sénégal, un chômeur est une personne en âge de travailler (généralement 15 ans et plus) qui remplit simultanément trois conditions obligatoires :',
            '1. Être sans travail : Ne pas avoir travaillé, ne serait-ce qu\'une seule heure rémunérée, au cours de la semaine de référence.',
            '2. Être disponible pour travailler : Pouvoir occuper un emploi dans un délai court (généralement sous 15 jours).',
            '3. Être à la recherche active d\'un emploi : Avoir accompli des démarches concrètes au cours du mois écoulé (dépôt de CV, concours, création d\'entreprise, inscription dans une agence pour l\'emploi comme l\'ANPEJ).'
          ]
        },
        {
          subtitle: 'B. Les indicateurs statistiques fondamentaux',
          content: [
            '• Population active = Population active occupée (travailleurs ayant un emploi) + Chômeurs.',
            '• Taux de chômage = (Nombre de chômeurs / Population active) × 100.',
            '• Taux d\'activité = (Population active / Population totale en âge de travailler) × 100.',
            '• Taux d\'emploi = (Population active occupée / Population totale en âge de travailler) × 100.'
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
            '1. Le chômage frictionnel (ou de transition) : Chômage naturel et de courte durée correspondant au délai nécessaire pour trouver un nouvel emploi lors d\'un changement de poste ou à la fin des études.',
            '2. Le chômage conjoncturel (keynésien) : Résulte d\'un ralentissement temporaire de l\'activité économique et d\'une faiblesse de la demande globale adressée aux entreprises.',
            '3. Le chômage structurel : Lié à des déséquilibres profonds et durables entre les qualifications offertes par les travailleurs et les compétences recherchées par les entreprises (inadéquation formation-emploi), ou au déclin de certains secteurs industriels.',
            '4. Le chômage technologique : Remplacement du travail manuel par l\'automatisation, la robotisation et l\'intelligence artificielle.'
          ]
        },
        {
          subtitle: 'B. L\'opposition théorique fondamentale : Classiques versus Keynésiens',
          content: [
            '• Analyse néoclassique : Le travail est une marchandise comme une autre. Le chômage est causé par un coût du travail trop élevé (salaires minimaux excessifs, charges sociales) qui empêche le salaire d\'équilibre de s\'établir. La solution préconisée est la flexibilité des salaires et l\'allègement des réglementations.',
            '• Analyse keynésienne : Le travail est un dérivé de la demande effective (anticipation des ventes futures des entreprises). Si la demande globale est insuffisante, les entreprises n\'embauchent pas, même avec des salaires faibles. La solution préconisée est la relance de la demande par l\'investissement public et le soutien aux revenus.'
          ]
        }
      ]
    },
    {
      title: 'III. Les réalités spécifiques du marché du travail au Sénégal',
      subsections: [
        {
          subtitle: 'A. Le poids prédominant de l\'Économie informelle',
          content: [
            'Au Sénégal, plus de 85 % des emplois se situent dans le secteur informel (petits commerces de rue, ateliers de mécanique, couture, maraîchage, maçonnerie non déclarée).',
            'Ces emplois permettent la survie immédiate de millions de familles mais se caractérisent par une forte précarité : absence de contrat écrit, absence de couverture sociale et de retraite (IPRES), salaires instables et conditions de travail difficiles.'
          ]
        },
        {
          subtitle: 'B. Le phénomène massif du Sous-emploi et les jeunes',
          content: [
            'Le principal fléau en Afrique n\'est pas seulement le chômage au sens strict du BIT (souvent sous-estimé car les pauvres ne peuvent pas se permettre de rester inactifs sans indemnités), mais le sous-emploi visible et invisible :',
            '• Des personnes travaillant involontairement moins d\'heures qu\'elles ne le souhaiteraient (sous-emploi lié à la durée).',
            '• Des diplômés de l\'enseignement supérieur occupant des emplois très en deçà de leurs qualifications pour des rémunérations dérisoires.',
            'Réponses publiques de l\'État : Politiques d\'insertion des jeunes (Délégation Générale à l\'Entrepreneuriat Rapide - DER/FJ, 3FPT pour la formation professionnelle, conventions emploi-jeunes).'
          ]
        }
      ]
    }
  ],
  conclusion: 'Résoudre la question de l\'emploi au Sénégal nécessite des réponses structurelles d\'envergure : aligner le système éducatif sur les filières techniques et professionnelles porteuses, valoriser l\'agriculture et l\'artisanat local, et faciliter l\'accès au crédit pour transformer les micro-entrepreneurs informels en PME formelles et prospères.'
};

export const LESSON_6_ECO_TLE: LessonContent = {
  id: 'eco-tle-lecon-6',
  number: 'Leçon 6',
  title: 'Les Politiques Économiques Conjoncturelles et Structurelles',
  subject: 'Économie',
  classLevel: 'Terminale L',
  module: 'Module 2 : Déséquilibres Macroéconomiques et Politiques de Régulation',
  level: 'Terminale (Série L)',
  readTime: '26 min',
  description: 'Analyse du Carré Magique de Nicholas Kaldor, comparaison des politiques budgétaire et monétaire, mécanismes de relance et d\'austérité, et rôle des politiques structurelles de long terme.',
  introduction: 'Face aux chocs économiques, au chômage et aux variations des prix, l\'État ne peut rester passif. Il dispose d\'une panoplie d\'instruments d\'intervention regroupés sous le terme de « politiques économiques ». Quels sont les objectifs prioritaires que poursuivent les gouvernements ? Par quels canaux la politique budgétaire et la politique monétaire agissent-elles sur l\'activité ? Cette leçon détaille les stratégies de régulation macroéconomique que chaque candidat au Baccalauréat doit impérativement maîtriser.',
  sections: [
    {
      title: 'I. Les objectifs globaux : Le Carré Magique de Nicholas Kaldor',
      subsections: [
        {
          subtitle: 'A. Les 4 sommets du Carré Magique',
          content: [
            'L\'économiste britannique Nicholas Kaldor a synthétisé les quatre grands objectifs macroéconomiques recherchés par tout gouvernement sous la forme d\'un polygone à quatre dimensions :',
            '1. Une croissance économique soutenue et durable (taux de croissance du PIB le plus élevé possible).',
            '2. Le plein emploi (taux de chômage le plus bas possible).',
            '3. La stabilité des prix (taux d\'inflation le plus faible possible, généralement autour de 2 %).',
            '4. L\'équilibre extérieur (solde de la balance des transactions courantes proche de l\'équilibre ou excédentaire).'
          ]
        },
        {
          subtitle: 'B. Pourquoi parle-t-on de carré « magique » ?',
          content: [
            'Ce carré est qualifié de « magique » car il est quasiment impossible d\'atteindre simultanément et parfaitement ces quatre objectifs. Des arbitrages et des conflits d\'objectifs apparaissent constamment :',
            '• Conflit Croissance / Inflation (Courbe de Phillips historique) : Une forte relance de l\'activité réduit le chômage mais risque de provoquer des tensions inflationnistes.',
            '• Conflit Relance / Équilibre extérieur : Une hausse des revenus des ménages stimule les importations de biens étrangers, creusant le déficit commercial.'
          ]
        }
      ]
    },
    {
      title: 'II. Les politiques économiques conjoncturelles',
      subsections: [
        {
          subtitle: 'A. Distinction Conjoncturel versus Structurel',
          content: [
            '• La politique conjoncturelle agit à court terme (moins de 2 ans) pour corriger les déséquilibres passagers et stabiliser l\'activité.',
            '• La politique structurelle agit à long terme (5 à 15 ans) pour transformer en profondeur les bases de l\'économie (éducation, infrastructures, fiscalité, industrie).'
          ]
        },
        {
          subtitle: 'B. La Politique Budgétaire (l\'État et le Trésor Public)',
          content: [
            'Elle utilise les recettes (impôts, taxes) et les dépenses publiques du budget de l\'État :',
            '1. Politique de relance budgétaire (d\'inspiration keynésienne) : L\'État augmente les investissements publics (construction d\'écoles, d\'hôpitaux, de routes) et baisse les impôts. Cela stimule la demande globale grâce au mécanisme du multiplicateur d\'investissement.',
            '2. Politique de rigueur ou d\'austérité budgétaire : L\'État réduit ses dépenses et augmente la fiscalité pour comprimer le déficit public, stopper l\'endettement et freiner l\'inflation.'
          ]
        },
        {
          subtitle: 'C. La Politique Monétaire (la Banque Centrale / BCEAO)',
          content: [
            'Elle régule la quantité de monnaie en circulation dans l\'économie à travers ses taux directeurs :',
            '• Politique monétaire expansionniste (baisse des taux directeurs) : Crédit bon marché, incitant les ménages et entreprises à emprunter et investir.',
            '• Politique monétaire restrictive (hausse des taux directeurs) : Crédit plus coûteux, freinant l\'emballement de la demande pour maîtriser l\'inflation.'
          ]
        }
      ]
    },
    {
      title: 'III. Les politiques structurelles au service du développement',
      subsections: [
        {
          subtitle: 'A. Domaines d\'action privilégiés au Sénégal',
          content: [
            '• La politique industrielle et de souveraineté : Encourager la transformation locale des matières premières (produits halieutiques, transformation de l\'arachide par la SONACOS, unités textiles) pour réduire la dépendance aux importations.',
            '• La politique éducative et de formation : Développer les lycées d\'enseignement technique et les universités scientifiques pour doter le pays d\'ingénieurs et techniciens qualifiés.',
            '• La politique d\'infrastructures : Réseau autoroutier (Ila Touba, AIBD-Mbour-Fatick-Kaolack), Train Express Régional (TER), Bus Rapid Transit (BRT) et aménagements portuaires (Port de Ndayane).'
          ]
        }
      ]
    }
  ],
  conclusion: 'Pour réussir la transformation économique d\'une nation comme le Sénégal, l\'action publique doit articuler avec harmonie la régulation conjoncturelle immédiate (amortir les chocs sur le pouvoir d\'achat des ménages) et les réformes structurelles patientes qui bâtissent la compétitivité et la prospérité de long terme.'
};

export const LESSON_7_ECO_TLE: LessonContent = {
  id: 'eco-tle-lecon-7',
  number: 'Leçon 7',
  title: 'Le Commerce International et la Mondialisation',
  subject: 'Économie',
  classLevel: 'Terminale L',
  module: 'Module 3 : Commerce International et Intégration Africaine',
  level: 'Terminale (Série L)',
  readTime: '26 min',
  description: 'Théories fondatrices des échanges (Adam Smith, David Ricardo, théorème HOS), débat fondamental entre libre-échange et protectionnisme éducateur (Friedrich List), et analyse des règles de l\'Organisation Mondiale du Commerce (OMC).',
  introduction: 'Aucun pays au monde ne vit en autarcie complète. Le Sénégal exporte son poisson, ses phosphates, son or et son arachide vers l\'Europe, l\'Asie et l\'Amérique, tandis qu\'il importe du riz, du blé, des médicaments, des ordinateurs et du pétrole raffiné. Pourquoi les nations commercent-elles entre elles ? Quels sont les gains et les risques de l\'ouverture des frontières ? Faut-il ouvrir totalement les marchés ou protéger les entreprises locales naissantes ? Cette leçon analyse les fondements théoriques et les enjeux stratégiques du commerce international.',
  sections: [
    {
      title: 'I. Les théories traditionnelles du commerce international',
      subsections: [
        {
          subtitle: 'A. La théorie des Avantages Absolus d\'Adam Smith (1776)',
          content: [
            'Dans « La Richesse des Nations », Adam Smith affirme qu\'un pays a intérêt à se spécialiser dans la production des biens pour lesquels il possède un coût de production absolu inférieur à celui de ses partenaires étrangers, et à importer les biens pour lesquels il est moins efficace.',
            'Limite de la théorie : Que faire si un pays ne dispose d\'aucun avantage absolu et qu\'il est moins productif dans tous les domaines ? Est-il exclu du commerce mondial ?'
          ]
        },
        {
          subtitle: 'B. La loi des Avantages Comparatifs de David Ricardo (1817)',
          content: [
            'David Ricardo résout génialement cette limite avec sa célèbre démonstration d\'échange de vin et de drap entre le Portugal et l\'Angleterre :',
            'Même si un pays est moins efficace que les autres dans toutes ses productions, il a toujours intérêt à participer au commerce international en se spécialisant là où son désavantage relatif est le plus faible (ou son avantage relatif le plus fort).',
            'Chaque pays se spécialise dans l\'activité où il est le meilleur relativement à ses autres activités intérieures. L\'échange international est ainsi à « somme positive » : tous les participants y gagnent.'
          ]
        },
        {
          subtitle: 'C. Le modèle HOS (Heckscher, Ohlin, Samuelson)',
          content: [
            'Ce modèle néoclassique explique la spécialisation internationale par la dotation factorielle des pays :',
            '• Un pays richement doté en main-d\'œuvre (travail abondant et bon marché) doit se spécialiser dans les productions intensives en travail.',
            '• Un pays richement doté en machines et technologies (capital abondant) doit se spécialiser dans les productions intensives en capital.'
          ]
        }
      ]
    },
    {
      title: 'II. Le grand débat : Libre-échange versus Protectionnisme',
      subsections: [
        {
          subtitle: 'A. Les arguments en faveur du Libre-échange',
          content: [
            'Le libre-échange prône la libre circulation internationale des marchandises, des services et des capitaux sans droits de douane ni quotas restrictifs :',
            '• Baisse des prix pour les consommateurs grâce à la concurrence internationale.',
            '• Accès à une variété beaucoup plus large de produits.',
            '• Économies d\'échelle pour les entreprises exportatrices qui produisent pour un marché planétaire.',
            '• Diffusion rapide des technologies et du savoir-faire mondial.'
          ]
        },
        {
          subtitle: 'B. Les arguments en faveur du Protectionnisme',
          content: [
            'Le protectionnisme regroupe l\'ensemble des mesures étatiques visant à protéger les producteurs nationaux de la concurrence étrangère (droits de douane, quotas d\'importation, normes sanitaires ou subventions publiques) :',
            '1. La protection des industries naissantes (Friedrich List) : Le protectionnisme éducateur temporaire. Un pays émergent doit protéger ses jeunes industries le temps qu\'elles grandissent, modernisent leurs équipements et acquièrent la productivité nécessaire pour affronter les géants multinationaux.',
            '2. La défense de l\'emploi local et la lutte contre le dumping social ou environnemental.',
            '3. La préservation de la souveraineté alimentaire et sanitaire (comme la dépendance critique du Sénégal envers les importations massives de riz indien ou brisé asiatique).'
          ]
        }
      ]
    },
    {
      title: 'III. Les institutions et la régulation du commerce mondial',
      subsections: [
        {
          subtitle: 'A. L\'Organisation Mondiale du Commerce (OMC)',
          content: [
            'Créée en 1995 en remplacement du GATT (1947), l\'OMC a son siège à Genève. Elle repose sur des principes fondamentaux :',
            '• La clause de la nation la plus favorisée (tout avantage commercial accordé à un pays doit être étendu à tous les autres membres).',
            '• L\'interdiction des restrictions quantitatives (quotas) au profit de droits de douane transparents.',
            '• L\'Organe de Règlement des Différends (ORD) pour arbitrer les litiges commerciaux entre États.'
          ]
        }
      ]
    }
  ],
  conclusion: 'L\'insertion dans le commerce international est un levier puissant d\'enrichissement, mais elle comporte des risques d\'inégalités et de dépendance accrue pour les pays du Sud. Pour le Sénégal, le défi contemporain consiste à diversifier ses exportations au-delà des matières premières brutes et à privilégier l\'intégration économique régionale sur le continent africain.'
};

export const LESSON_8_ECO_TLE: LessonContent = {
  id: 'eco-tle-lecon-8',
  number: 'Leçon 8',
  title: 'L\'Intégration Économique Régionale en Afrique : UEMOA, CEDEAO et ZLECAf',
  subject: 'Économie',
  classLevel: 'Terminale L',
  module: 'Module 3 : Commerce International et Intégration Africaine',
  level: 'Terminale (Série L)',
  readTime: '25 min',
  description: 'Étapes théoriques de l\'intégration régionale de Bela Balassa, analyse des acquis et défis de l\'UEMOA et du Franc CFA, rôle de la CEDEAO et opportunités historiques de la Zone de Libre-Échange Continentale Africaine (ZLECAf).',
  introduction: 'Face aux géants économiques mondiaux (Chine, États-Unis, Union Européenne), les pays africains pris individuellement disposent de marchés nationaux trop étroits pour attirer les grands investissements industriels et rentabiliser les infrastructures lourdes. C\'est pourquoi l\'intégration économique régionale est au cœur du projet d\'émancipation et de développement panafricain. De l\'UEMOA à la CEDEAO, jusqu\'au déploiement historique de la ZLECAf, cette dernière leçon détaille les mécanismes et les enjeux capitaux de l\'union économique pour le Sénégal et l\'Afrique.',
  sections: [
    {
      title: 'I. Les étapes théoriques de l\'intégration économique (Bela Balassa)',
      subsections: [
        {
          subtitle: 'A. La typologie des 5 étapes d\'intégration',
          content: [
            'L\'économiste hongrois Bela Balassa (1961) a hiérarchisé le processus d\'intégration économique en 5 étapes progressives :'
          ],
          table: {
            headers: ['Étape d\'Intégration', 'Contenu et Caractéristiques', 'Exemples Concrets'],
            rows: [
              ['1. Zone de Libre-Échange', 'Suppression totale des droits de douane et quotas entre les pays membres, mais chaque pays conserve sa propre politique douanière envers les pays tiers extérieurs.', 'ZLECAf à l\'échelle continentale africaine.'],
              ['2. Union Douanière', 'Zone de libre-échange + adoption d\'un Tarif Extérieur Commun (TEC) identique appliqué à toutes les marchandises entrant en provenance de l\'extérieur.', 'Le Tarif Extérieur Commun de la CEDEAO.'],
              ['3. Marché Commun', 'Union douanière + libre circulation des facteurs de production (libre circulation des travailleurs, des capitaux et droit d\'établissement des entreprises).', 'Dispositions de libre circulation des personnes dans l\'espace CEDEAO sans visa.'],
              ['4. Union Économique et Monétaire', 'Marché commun + harmonisation des politiques économiques nationales (fiscalité, critères de convergence) et adoption d\'une monnaie unique gérée par une banque centrale commune.', 'L\'UEMOA avec le Franc CFA et la BCEAO.'],
              ['5. Intégration Économique Totale', 'Unification complète des politiques budgétaires, monétaires et sociales sous l\'autorité d\'un gouvernement supranational fédéral.', 'Projet ultime des États-Unis d\'Afrique préconisé par Cheikh Anta Diop et Kwame Nkrumah.']
            ]
          }
        }
      ]
    },
    {
      title: 'II. L\'expérience de l\'UEMOA et de la CEDEAO',
      subsections: [
        {
          subtitle: 'A. L\'UEMOA (Union Économique et Monétaire Ouest-Africaine)',
          content: [
            'Créée le 10 janvier 1994 à Dakar, l\'UEMOA regroupe 8 pays membres partageant le Franc CFA : Bénin, Burkina Faso, Côte d\'Ivoire, Guinée-Bissau, Mali, Niger, Sénégal, Togo.',
            'Acquis majeurs :',
            '• Une monnaie commune gérée par la BCEAO garantissant une inflation faible et maîtrisée comparée au reste du continent.',
            '• Le Tarif Extérieur Commun (TEC-UEMOA).',
            '• Les critères de convergence macroéconomique (déficit public inférieur à 3 % du PIB, endettement plafonné à 70 % du PIB).',
            'Défis persistants : Faiblesse du commerce intra-communautaire (les pays membres commercent encore majoritairement avec l\'Europe et l\'Asie plutôt qu\'entre eux) et débats souverainistes sur l\'avenir monétaire de la zone.'
          ]
        },
        {
          subtitle: 'B. La CEDEAO (Communauté Économique des États de l\'Afrique de l\'Ouest)',
          content: [
            'Créée par le Traité de Lagos en 1975, la CEDEAO regroupe les pays francophones, anglophones et lusophones de la sous-région ouest-africaine, représentant un marché de plus de 400 millions de consommateurs.',
            'Elle porte le grand projet d\'une monnaie unique régionale appelée l\'« ÉCO » et assure la libre circulation des personnes grâce au passeport biométrique communautaire.'
          ]
        }
      ]
    },
    {
      title: 'III. La ZLECAf : Horizon historique du panafricanisme économique',
      subsections: [
        {
          subtitle: 'A. Objectifs et envergure de la ZLECAf',
          content: [
            'Entrée en vigueur opérationnelle en 2021 sous l\'égide de l\'Union Africaine, la Zone de Libre-Échange Continentale Africaine (ZLECAf) rassemble 54 pays africains, créant la plus vaste zone de libre-échange au monde par le nombre de pays participants (1,4 milliard de personnes et un PIB combiné de plus de 3 400 milliards de dollars).',
            'Objectifs stratégiques :',
            '• Éliminer progressivement les droits de douane sur 90 % des lignes tarifaires de biens et services.',
            '• Stimuler le commerce intra-africain (qui ne représentait historiquement que 15 % des échanges du continent, contre 60 % en Europe et 45 % en Asie).',
            '• Favoriser l\'industrialisation africaine et le développement de chaînes de valeur régionales (« Fabriqué en Afrique »).'
          ]
        },
        {
          subtitle: 'B. Opportunités majeures pour le Sénégal',
          content: [
            'Pour le Sénégal, la ZLECAf offre des débouchés colossaux pour ses industries manufacturières, pharmaceutiques, textiles, ses services financiers et ses produits agricoles transformés, positionnant Dakar comme un hub logistique incontournable sur la façade atlantique africaine.'
          ]
        }
      ]
    }
  ],
  conclusion: 'L\'intégration économique régionale n\'est plus un simple idéal théorique, c\'est un impératif de survie et de puissance pour l\'Afrique au XXIe siècle. En unissant leurs marchés, leurs monnaies et leurs infrastructures, les nations africaines peuvent transformer leur dividende démographique en une force industrielle mondiale capable de vaincre la pauvreté et de bâtir une prospérité partagée.'
};

export const ECONOMIE_TLE_PARTS = [
  { id: 'all', label: 'Toutes les leçons (8 chapitres)', count: '8' },
  { id: 'part-1', label: 'Partie 1 • Croissance, Crises & Dév. (L1-L3)', count: '3' },
  { id: 'part-2', label: 'Partie 2 • Déséquilibres & Politiques (L4-L6)', count: '3' },
  { id: 'part-3', label: 'Partie 3 • Mondialisation & ZLECAf (L7-L8)', count: '2' }
];

export const COURSES_ECONOMIE_TLE: ContentData[] = [
  {
    id: 'eco-tle-cours-1',
    title: 'LEÇON 1 : LA CROISSANCE ÉCONOMIQUE ET SES MESURES',
    type: 'cours',
    badge: 'Partie 1 • Croissance & Dév.',
    description: 'Définition théorique (François Perroux), calcul du PIB par les trois optiques (production, dépenses, revenus), distinction PIB nominal vs réel, sources extensives et intensives (Schumpeter).',
    lessonData: LESSON_1_ECO_TLE
  },
  {
    id: 'eco-tle-cours-2',
    title: 'LEÇON 2 : CROISSANCE, DÉVELOPPEMENT ET DÉVELOPPEMENT DURABLE AU SÉNÉGAL',
    type: 'cours',
    badge: 'Partie 1 • Croissance & Dév.',
    description: 'Distinction croissance vs développement, mesure par l\'Indice de Développement Humain (IDH d\'Amartya Sen), limites du PIB/hab, défis en Afrique subsaharienne et Plan Sénégal Émergent (PSE).',
    lessonData: LESSON_2_ECO_TLE
  },
  {
    id: 'eco-tle-cours-3',
    title: 'LEÇON 3 : LES CRISES ÉCONOMIQUES ET LES FLUCTUATIONS CONJONCTURELLES',
    type: 'cours',
    badge: 'Partie 1 • Croissance & Dév.',
    description: 'Phases du cycle (expansion, crise, récession, reprise), typologie des cycles (Kitchin, Juglar, Kondratiev), analyse des crises historiques de 1929, des chocs pétroliers et des subprimes 2008.',
    lessonData: LESSON_3_ECO_TLE
  },
  {
    id: 'eco-tle-cours-4',
    title: 'LEÇON 4 : L\'INFLATION : MÉCANISMES, CONSÉQUENCES ET RÉGULATION',
    type: 'cours',
    badge: 'Partie 2 • Déséquilibres & Politiques',
    description: 'Mesure par l\'Indice des Prix à la Consommation (IPC), désinflation, déflation, causes (demande, coûts, masse monétaire friedmanienne), conséquences sociales et rôle stabilisateur de la BCEAO.',
    lessonData: LESSON_4_ECO_TLE
  },
  {
    id: 'eco-tle-cours-5',
    title: 'LEÇON 5 : L\'EMPLOI, LE CHÔMAGE ET LE MARCHÉ DU TRAVAIL AU SÉNÉGAL',
    type: 'cours',
    badge: 'Partie 2 • Déséquilibres & Politiques',
    description: 'Définition du chômeur selon le BIT, indicateurs clés, chômage frictionnel, structurel et conjoncturel (Classiques vs Keynes), poids massif de l\'économie informelle (>85%) et sous-emploi des jeunes.',
    lessonData: LESSON_5_ECO_TLE
  },
  {
    id: 'eco-tle-cours-6',
    title: 'LEÇON 6 : LES POLITIQUES ÉCONOMIQUES CONJONCTURELLES ET STRUCTURELLES',
    type: 'cours',
    badge: 'Partie 2 • Déséquilibres & Politiques',
    description: 'Le Carré Magique de Nicholas Kaldor, politique budgétaire de relance (multiplicateur) ou d\'austérité, politique monétaire de la BCEAO (taux directeurs), et politiques structurelles au Sénégal.',
    lessonData: LESSON_6_ECO_TLE
  },
  {
    id: 'eco-tle-cours-7',
    title: 'LEÇON 7 : LE COMMERCE INTERNATIONAL ET LA MONDIALISATION',
    type: 'cours',
    badge: 'Partie 3 • Mondialisation & Afrique',
    description: 'Théories du commerce : avantages absolus (Smith), avantages comparatifs (Ricardo), modèle HOS ; débat libre-échange vs protectionnisme éducateur (List) et règles de l\'OMC.',
    lessonData: LESSON_7_ECO_TLE
  },
  {
    id: 'eco-tle-cours-8',
    title: 'LEÇON 8 : L\'INTÉGRATION ÉCONOMIQUE RÉGIONALE EN AFRIQUE : UEMOA, CEDEAO ET ZLECAF',
    type: 'cours',
    badge: 'Partie 3 • Mondialisation & Afrique',
    description: 'Les 5 étapes d\'intégration selon Bela Balassa, acquis et enjeux de l\'UEMOA avec le Franc CFA, perspective de l\'ÉCO dans la CEDEAO, et la Zone de Libre-Échange Continentale Africaine (ZLECAf).',
    lessonData: LESSON_8_ECO_TLE
  }
];
