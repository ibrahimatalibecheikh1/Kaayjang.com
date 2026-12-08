// =========================================================================
// COURS COMPLETS D'ÉCONOMIE - CLASSE DE PREMIÈRE L (SÉRIE L1, L2, L)
// Conforme au programme officiel de l'Éducation Nationale de la République du Sénégal
// 7 Chapitres distincts comprenant chacun leurs leçons intégrales SANS RÉSUMÉ
// =========================================================================

import { ContentData, LessonContent } from './courses';

// -------------------------------------------------------------------------
// CHAPITRE I : FONDEMENTS DE L'ÉCONOMIE ET BESOINS HUMAINS
// -------------------------------------------------------------------------

export const LESSON_1_ECO_1ERE: LessonContent = {
  id: 'eco-1ere-ch1-lecon-1',
  number: 'Leçon 1',
  title: 'Objet, Méthode et Définitions de la Science Économique',
  subject: 'Économie',
  classLevel: 'Première L',
  module: 'Chapitre I : Les Fondements de la Science Économique',
  level: 'Première (Série L)',
  readTime: '24 min',
  description: 'Étymologie, objet d\'étude de la science économique, problème central de la rareté des ressources face aux besoins illimités, coût d\'opportunité, et distinctions micro/macroéconomie et économie positive/normative.',
  introduction: 'L\'économie est omniprésente dans la vie quotidienne des Sénégalais : dans la gestion du budget d\'un ménage à la Médina, dans les décisions d\'investissement d\'une entreprise de télécommunications ou dans le vote du budget de l\'État à l\'Assemblée Nationale. Mais qu\'est-ce que l\'économie en tant que science sociale ? Cette leçon introductive explicite les origines, l\'objet et les démarches scientifiques propres aux économistes.',
  sections: [
    {
      title: 'I. Définition et objet de la science économique',
      subsections: [
        {
          subtitle: 'A. Étymologie et évolution historique du concept',
          content: [
            'Le terme « économie » trouve son origine dans le grec ancien « oikonomia », formé des racines « oikos » (la maison, le domaine familial) et « nomos » (la règle, la loi, l\'administration). Initialement chez Aristote et Xénophon, l\'économie désignait l\'art de bien gérer les affaires domestiques.',
            'Au XVIIe siècle (1615), l\'économiste mercantiliste français Antoine de Montchrestien publie le « Traité de l\'économie politique », élargissant cette gestion à l\'échelle de la cité, de la nation et du souverain.',
            'Définition de référence de Raymond Barre : « La science économique est la science de l\'administration des ressources rares dans une société humaine ; elle étudie les formes que prend le comportement humain dans l\'aménagement de ces ressources ; elle analyse et explique les modalités selon lesquelles un individu ou une société affecte des moyens limités à la satisfaction de besoins nombreux et illimités ».'
          ]
        },
        {
          subtitle: 'B. Le problème économique fondamental : La Rareté',
          content: [
            'Le problème économique mondial résulte d\'un paradoxe incontournable : les besoins humains sont illimités, variés et en expansion continue, tandis que les ressources terrestres (matières premières, terres arables, capitaux, énergie, temps) sont strictement limitées et rares.',
            'Face à cette rareté, l\'homme est contraint de faire des arbitrages et des choix rationnels.',
            'La notion clé de Coût d\'opportunité (ou coût d\'option) : La valeur de la meilleure alternative à laquelle on a renoncé pour effectuer un choix donné. Exemple : si un agriculteur de la vallée du fleuve Sénégal consacre un hectare de terre à la culture du riz, le coût d\'opportunité est la récolte de maïs ou de tomates qu\'il aurait pu obtenir sur cette même parcelle.'
          ]
        }
      ]
    },
    {
      title: 'II. Les grandes branches et approches méthodologiques',
      subsections: [
        {
          subtitle: 'A. Microéconomie versus Macroéconomie',
          content: [
            '1. La Microéconomie : Étudie les comportements individuels des agents économiques (un consommateur, une famille, une entreprise spécifique, un marché particulier comme celui de l\'arachide à Kaolack). Elle analyse comment se forment les prix d\'équilibre et comment l\'agent maximise son utilité ou son profit sous contrainte budgétaire.',
            '2. La Macroéconomie : Analyse l\'économie dans sa globalité à travers des grandeurs agrégées au niveau national ou international : le Produit Intérieur Brut (PIB), le taux de chômage national, le niveau général des prix (inflation), la balance commerciale et les investissements publics de l\'État.'
          ]
        },
        {
          subtitle: 'B. Économie positive versus Économie normative',
          content: [
            'L\'Économie positive décrit et analyse le monde économique tel qu\'il est réellement sans porter de jugement moral. Elle établit des lois de cause à effet vérifiables (Exemple : « Si la récolte d\'oignons diminue de 40%, leur prix sur le marché de Castors va augmenter »).',
            'L\'Économie normative formule des préconisations, des jugements de valeur et des recommandations sur ce qui devrait être (Exemple : « L\'État sénégalais doit subventionner les engrais pour soutenir les petits producteurs ruraux »).'
          ]
        }
      ]
    },
    {
      title: 'III. Les grandes questions économiques fondamentales',
      subsections: [
        {
          subtitle: 'A. Les trois interrogations centrales de Paul Samuelson',
          content: [
            'Toute société humaine organisée, qu\'elle soit capitaliste, socialiste ou mixte, doit répondre à trois questions universelles :',
            '1. Que produire et en quelles quantités ? (Biens agricoles, services numériques, infrastructures hospitalières, biens d\'équipement).',
            '2. Comment produire ? (Par quelles techniques, avec quel ratio entre main-d\'œuvre humaine et machines automatisées, dans le respect de l\'environnement).',
            '3. Pour qui produire ? (Comment les richesses créées sont-elles réparties entre les salariés, les propriétaires du capital et l\'État pour les dépenses sociales).'
          ]
        }
      ]
    }
  ],
  summary: [
    'L\'économie étudie la gestion efficace des ressources rares pour satisfaire des besoins illimités.',
    'La rareté impose des choix et donne naissance au concept fondamental de coût d\'opportunité.',
    'La microéconomie observe les agents individuels ; la macroéconomie analyse les grands agrégats nationaux.',
    'L\'approche positive décrit les faits économiques réels ; l\'approche normative émet des recommandations politiques et éthiques.'
  ],
  vocabulary: [
    { word: 'Rareté', definition: 'Caractère limité des ressources disponibles par rapport aux besoins humains illimités.' },
    { word: 'Coût d\'opportunité', definition: 'Perte de gain ou avantage auquel on renonce lorsqu\'on choisit une option parmi plusieurs alternatives possibles.' },
    { word: 'Microéconomie', definition: 'Branche de l\'économie qui analyse les comportements individuels et les décisions des agents (consommateur, producteur) sur des marchés spécifiques.' },
    { word: 'Macroéconomie', definition: 'Branche de l\'économie étudiant le fonctionnement global de l\'économie à travers des grandeurs agrégées (PIB, inflation, chômage, investissement).' }
  ],
  exercises: [
    {
      question: 'Expliquez pourquoi la notion de rareté est le fondement même de la science économique.',
      correction: 'Si toutes les ressources étaient illimitées et gratuites (comme l\'air que nous respirons), aucun choix, aucun calcul de coût ni aucun échange monétaire ne seraient nécessaires. C\'est précisément parce que les ressources sont finies et rares que l\'être humain doit organiser leur production, leur répartition et leur utilisation rationnelle.'
    },
    {
      question: 'Donnez un exemple concret de coût d\'opportunité pour un élève sénégalais de Première L.',
      correction: 'Un élève dispose d\'une soirée de 3 heures. S\'il choisit de réviser sa leçon d\'économie, le coût d\'opportunité est le renoncement au temps de détente (regarder un match de football ou naviguer sur les réseaux sociaux). Inversement, s\'il choisit de se divertir, le coût d\'opportunité est la bonne note et la compréhension acquise en classe le lendemain.'
    }
  ]
};

export const LESSON_2_ECO_1ERE: LessonContent = {
  id: 'eco-1ere-ch1-lecon-2',
  number: 'Leçon 2',
  title: 'Les Besoins Humains et la Typologie des Biens Économiques',
  subject: 'Économie',
  classLevel: 'Première L',
  module: 'Chapitre I : Les Fondements de la Science Économique',
  level: 'Première (Série L)',
  readTime: '23 min',
  description: 'Définition des besoins, classification (primaires, secondaires, tertiaires), la pyramide des besoins d\'Abraham Maslow, et typologie exhaustive des biens (libres, économiques, marchands, collectifs, durables).',
  introduction: 'L\'activité économique n\'existe que dans le but ultime de satisfaire les besoins de l\'être humain. Cependant, les besoins ne sont ni homogènes ni immuables : ils dépendent de l\'époque, de la culture, du niveau de revenu et du milieu social. Pour combler ces besoins, les hommes produisent des biens et des services. Cette leçon analyse en profondeur les besoins humains et les caractéristiques des biens économiques.',
  sections: [
    {
      title: 'I. La nature et la classification des besoins humains',
      subsections: [
        {
          subtitle: 'A. Définition et propriétés des besoins',
          content: [
            'Un besoin est un état de manque ou de privation physique, psychologique ou sociale, poussant l\'individu à agir pour acquérir ce qui comblera ce manque.',
            'Les besoins présentent trois caractéristiques majeures :',
            '1. La multiplicité et l\'illimité : Dès qu\'un besoin est satisfait, d\'autres besoins apparaissent sous l\'effet du progrès technologique, de la publicité et de l\'évolution des mœurs.',
            '2. La satiabilité : L\'intensité d\'un besoin diminue à mesure qu\'il est assouvi (principe de l\'utilité marginale décroissante).',
            '3. La relativité temporelle et spatiale : Les besoins varient selon les pays, les climats, les croyances et les époques historiques (un téléphone smartphone était inexistant au XIXe siècle).'
          ]
        },
        {
          subtitle: 'B. La pyramide des besoins d\'Abraham Maslow (1943)',
          content: [
            'Le psychologue Abraham Maslow hiérarchise les besoins humains en 5 niveaux superposés :',
            '1. Besoins physiologiques : Manger, boire, dormir, respirer, se vêtir, se protéger des intempéries (besoins primaires de survie).',
            '2. Besoins de sécurité : Sécurité physique, sécurité de l\'emploi, protection sanitaire et médicale, stabilité juridique et financière.',
            '3. Besoins d\'appartenance et d\'amour : Être intégré dans un groupe familial, amical, scolaire ou communautaire, tisser des liens sociaux.',
            '4. Besoins d\'estime : Respect de soi, reconnaissance sociale, considération par ses pairs, statut et réputation.',
            '5. Besoins d\'accomplissement personnel : Réalisation de ses talents, créativité, quête spirituelle et intellectuelle.'
          ]
        }
      ]
    },
    {
      title: 'II. La distinction entre biens libres et biens économiques',
      subsections: [
        {
          subtitle: 'A. Les biens libres',
          content: [
            'Les biens libres sont fournis gratuitement et en abondance illimitée par la nature sans qu\'aucun travail humain ne soit nécessaire pour les produire (l\'air respirable, les rayons du soleil, l\'eau d\'un fleuve sauvage).',
            'Toutefois, la pollution et la dégradation de l\'environnement tendent à transformer certains biens libres en biens économiques (l\'eau potable purifiée en bouteille ou en sachets vendue sur les marchés).'
          ]
        },
        {
          subtitle: 'B. Les biens économiques et leurs critères',
          content: [
            'Un bien économique répond à trois critères cumulatifs indispensables :',
            '1. L\'utilité : Il doit être capable de satisfaire un besoin humain.',
            '2. La rareté : Il est disponible en quantité finie et requiert un effort ou des ressources pour son obtention.',
            '3. L\'accessibilité et le coût : Il est disponible sur un marché et fait l\'objet d\'une transaction ou d\'un coût de production.'
          ]
        }
      ]
    },
    {
      title: 'III. Typologie approfondie des biens économiques',
      subsections: [
        {
          subtitle: 'A. Biens matériels versus Services immatériels',
          content: [
            'Biens matériels : Objets physiques tangibles, stockables et transportables (un sac de riz, un cahier d\'écolier, un poisson vendu au quai de pêche de Soumbédioune).',
            'Services : Prestations immatérielles non stockables, consommées instantanément au moment où elles sont produites (une coupe de cheveux chez le barbier, un transport en bus Tata, un cours dispensé par un professeur, une consultation médicale).'
          ]
        },
        {
          subtitle: 'B. Biens de consommation finale versus Biens de production',
          content: [
            'Biens de consommation finale : Acquis directement par les ménages pour satisfaire un besoin personnel sans transformation ultérieure (du pain, des vêtements, une montre).',
            'Biens de production (ou biens d\'investissement / capital technique) : Utilisés par les entreprises pour produire d\'autres biens ou services :',
            '- Capital fixe : Biens durables servant à plusieurs cycles de production sans être détruits immédiatement (bâtiments, machines-outils, tracteurs).',
            '- Consommations intermédiaires (capital circulant) : Matières premières transformées ou détruites au cours d\'un seul cycle de production (farine pour le boulanger, carburant pour le camion de transport, tissu pour le tailleur).'
          ]
        },
        {
          subtitle: 'C. Biens complémentaires versus Biens substituables',
          content: [
            'Biens complémentaires : Biens dont l\'utilisation conjointe est indispensable pour satisfaire un besoin (voiture et essence, café et sucre, téléphone portable et forfait internet).',
            'Biens substituables : Biens concurrents capables de satisfaire le même besoin (thé et café, beurre et margarine, transport en train express régional TER et transport en taxi-clando).'
          ]
        }
      ]
    }
  ],
  summary: [
    'Les besoins humains sont illimités, satiables et évolutifs (hiérarchisés par la pyramide de Maslow).',
    'Les biens libres sont gratuits et abondants ; les biens économiques sont rares, utiles et nécessitent un travail de production.',
    'Les biens se divisent en biens matériels et services immatériels, et en biens de consommation finale ou biens de production (capital fixe et consommations intermédiaires).',
    'Deux biens sont substituables s\'ils répondent au même besoin, complémentaires si leur usage conjoint est obligatoire.'
  ],
  vocabulary: [
    { word: 'Besoin primaire', definition: 'Besoin essentiel indispensable à la survie de l\'être humain (nutrition, santé, logement, habillement).' },
    { word: 'Bien libre', definition: 'Bien offert par la nature en quantité illimitée sans nécessiter de travail humain (lumière solaire, air).' },
    { word: 'Bien économique', definition: 'Bien rare, utile et nécessitant un effort humain ou un coût de production pour être obtenu.' },
    { word: 'Consommation intermédiaire', definition: 'Matière première ou service détruit ou transformé au cours du processus de production.' }
  ],
  exercises: [
    {
      question: 'Classez les éléments suivants en biens de consommation finale ou consommations intermédiaires : un sac de farine acheté par une mère de famille, ce même sac de farine acheté par une boulangerie industrielle de Dakar.',
      correction: 'Le sac de farine acheté par la mère de famille est un bien de consommation finale (consommé directement par le ménage). Le sac acheté par la boulangerie est une consommation intermédiaire (matière première transformée et détruite lors de la fabrication du pain).'
    }
  ]
};

// -------------------------------------------------------------------------
// CHAPITRE II : LES AGENTS ÉCONOMIQUES ET LE CIRCUIT ÉCONOMIQUE NATIONAL
// -------------------------------------------------------------------------

export const LESSON_3_ECO_1ERE: LessonContent = {
  id: 'eco-1ere-ch2-lecon-3',
  number: 'Leçon 3',
  title: 'Les Secteurs Institutionnels et Leurs Fonctions Économiques',
  subject: 'Économie',
  classLevel: 'Première L',
  module: 'Chapitre II : Les Agents Économiques et le Circuit Économique',
  level: 'Première (Série L)',
  readTime: '25 min',
  description: 'Étude des 5 secteurs institutionnels résidents selon la Comptabilité Nationale : Ménages, SNF, SF/Banques, Administrations Publiques (APU), ISBLSM, et le Reste du Monde (secteur non-résident).',
  introduction: 'Pour analyser les flux considérables qui traversent un pays comme le Sénégal, la comptabilité nationale regroupe les millions d\'acteurs individuels en catégories homogènes appelées « secteurs institutionnels » ou « agents économiques ». Chaque groupe joue un rôle précis, dispose de ressources déterminées et prend des décisions économiques majeures.',
  sections: [
    {
      title: 'I. La notion d\'unité et de secteur institutionnel',
      subsections: [
        {
          subtitle: 'A. Définition en comptabilité nationale',
          content: [
            'Une unité institutionnelle est un centre de décision autonome disposant d\'une comptabilité complète ou en mesure de gérer son patrimoine, d\'exercer des droits et de souscrire des engagements financiers.',
            'Un secteur institutionnel regroupe l\'ensemble des unités institutionnelles résidentes sur le territoire économique national présentant un comportement économique identique caractérisé par leur fonction principale et leurs ressources principales.'
          ]
        }
      ]
    },
    {
      title: 'II. Analyse des 5 secteurs institutionnels résidents',
      subsections: [
        {
          subtitle: 'A. Les Ménages (y compris les entreprises individuelles)',
          content: [
            'Fonction principale : Consommer des biens et des services marchands et non marchands pour satisfaire leurs besoins ; fournir les facteurs de production (travail et épargne).',
            'Ressources principales : Salaires et traitements, revenus de la propriété et du patrimoine (loyers, dividendes), transferts sociaux perçus de l\'État (allocations, bourses d\'études) et revenus mixtes des petits commerçants et artisans.',
            'Spécificité : Les entreprises individuelles du secteur informel sénégalais (couturiers, menuisiers, petits commerçants des marchés Sandaga et Tilène) sont rattachées au secteur des Ménages car leur patrimoine professionnel ne peut être juridiquement séparé du patrimoine familial.'
          ]
        },
        {
          subtitle: 'B. Les Sociétés Non Financières (SNF)',
          content: [
            'Fonction principale : Produire des biens matériels et des services marchands (vendus à un prix économiquement significatif, c\'est-à-dire couvrant plus de 50% des coûts de production) dans le but de réaliser un bénéfice financier.',
            'Ressources principales : Le chiffre d\'affaires issu de la vente des productions sur les marchés intérieurs et extérieurs.',
            'Exemples au Sénégal : Sonatel (télécommunications), Suneor / Sonacos (huiles et arachides), Ciments du Sahel, Industries Chimiques du Sénégal (ICS).'
          ]
        },
        {
          subtitle: 'C. Les Sociétés Financières (SF - Banques, Assurances, Établissements de microfinance)',
          content: [
            'Fonction principale : Financer l\'économie en collectant l\'épargne des agents à capacité de financement pour la prêter aux agents à besoin de financement (intermédiation financière) ; gérer les moyens de paiement et mutualiser les risques (assurances).',
            'Ressources principales : Les intérêts perçus sur les crédits accordés, les commissions bancaires et les primes d\'assurance versées par les souscripteurs.',
            'Exemples au Sénégal : CBAO Groupe Attijariwafa, Société Générale Sénégal, Banque d\'Abidjan, PAMECAS, CMS (Crédit Mutuel du Sénégal).'
          ]
        },
        {
          subtitle: 'D. Les Administrations Publiques (APU)',
          content: [
            'Composition : L\'État central (ministères, agences nationales), les Collectivités territoriales (mairies, conseils départementaux) et les Organismes de Sécurité Sociale (IPRES, Caisse de Sécurité Sociale - CSS).',
            'Fonction principale : Produire des services non marchands destinés à la collectivité (sécurité publique, justice, routes, éducation nationale, hôpitaux publics) et effectuer des opérations de redistribution des revenus.',
            'Ressources principales : Les prélèvements obligatoires (impôts directs comme l\'IR, impôts indirects comme la TVA à 18%, et cotisations sociales patronales et salariales).'
          ]
        },
        {
          subtitle: 'E. Les Institutions Sans But Lucratif au Service des Ménages (ISBLSM)',
          content: [
            'Composition : ONG humanitaires, associations caritatives, syndicats de travailleurs, partis politiques, confréries religieuses et fondations.',
            'Fonction principale : Produire des services non marchands d\'entraide, de culte, de formation ou de solidarité au profit des ménages.',
            'Ressources principales : Cotisations volontaires des membres, dons, mécénats et subventions publiques.'
          ]
        }
      ]
    },
    {
      title: 'III. Le secteur du Reste du Monde (secteur non-résident)',
      subsections: [
        {
          subtitle: 'A. Rôle et importance des échanges avec l\'extérieur',
          content: [
            'Le Reste du Monde n\'est pas un secteur institutionnel résident, mais un compte fictif enregistrant l\'ensemble des opérations économiques et financières réalisées entre les agents résidents au Sénégal et les agents situés à l\'étranger.',
            'Principales opérations : Exportations d\'arachide, de phosphates, de zircon et de mangues ; importations de riz, d\'hydrocarbures, de médicaments et de machines industrielles ; transferts de fonds de la diaspora sénégalaise.'
          ]
        }
      ]
    }
  ],
  summary: [
    'La comptabilité nationale structure l\'économie en 5 secteurs institutionnels résidents et 1 compte extérieur (Reste du Monde).',
    'Les ménages consomment et fournissent du travail ; les SNF produisent des biens et services marchands pour faire du profit.',
    'Les sociétés financières financent l\'économie et gèrent les risques ; les APU fournissent des services non marchands financés par les impôts.',
    'Le Reste du Monde recense toutes les interactions économiques avec l\'étranger (importations, exportations, transferts).'
  ],
  vocabulary: [
    { word: 'Unité institutionnelle', definition: 'Entité économique autonome dotée d\'une comptabilité complète et capable d\'engager sa responsabilité juridique.' },
    { word: 'Société Non Financière (SNF)', definition: 'Entreprise produisant des biens ou services marchands dans le but de dégager un profit.' },
    { word: 'Prélèvements obligatoires', definition: 'Ensemble des impôts, taxes et cotisations sociales perçus par les administrations publiques.' },
    { word: 'Reste du Monde', definition: 'Ensemble des agents économiques non-résidents effectuant des échanges avec l\'économie nationale.' }
  ],
  exercises: [
    {
      question: 'Pourquoi classe-t-on le tailleur du coin de rue dans le secteur des ménages et non dans celui des sociétés non financières ?',
      correction: 'Le tailleur artisan exerce sous la forme d\'une entreprise individuelle où il n\'y a pas de séparation juridique ni comptable entre son patrimoine professionnel et son patrimoine personnel familial. Selon les règles de la comptabilité nationale, les entreprises individuelles sont rattachées au secteur institutionnel des Ménages.'
    }
  ]
};

export const LESSON_4_ECO_1ERE: LessonContent = {
  id: 'eco-1ere-ch2-lecon-4',
  number: 'Leçon 4',
  title: 'Les Flux Économiques et l\'Équilibre Fondamental Emplois = Ressources',
  subject: 'Économie',
  classLevel: 'Première L',
  module: 'Chapitre II : Les Agents Économiques et le Circuit Économique',
  level: 'Première (Série L)',
  readTime: '24 min',
  description: 'Analyse des flux réels et monétaires, interconnexions du circuit économique, équilibre macroéconomique fondamental : Production + Importations = Consommation + FBCF + Variation de stocks + Exportations.',
  introduction: 'Les secteurs institutionnels ne vivent pas isolés : ils échangent en permanence des biens, du travail, de l\'argent et des créances. La représentation synthétique de tous ces échanges forme le « circuit économique ». Ce modèle permet de visualiser la circulation de la richesse et de vérifier l\'équilibre macroéconomique global indispensable à la stabilité d\'un pays.',
  sections: [
    {
      title: 'I. La typologie des flux économiques',
      subsections: [
        {
          subtitle: 'A. Flux réels versus Flux monétaires',
          content: [
            'Toute transaction économique bilatérale donne généralement naissance à deux flux de sens opposés :',
            '1. Le flux réel (ou flux physique) : Déplacement effectif de biens matériels, de prestations de services ou de force de travail (Exemple : le travailleur effectue 40 heures de travail chez son employeur, ou le commerçant livre un sac de riz).',
            '2. Le flux monétaire (ou flux financier) : Versement de monnaie en contrepartie du flux réel (Exemple : versement du salaire mensuel à l\'employé, paiement du sac de riz au commerçant).',
            'Exception : Les transferts unilatéraux sans contrepartie directe, comme les bourses scolaires versées par l\'État ou les impôts payés sans fourniture immédiate d\'un bien exclusif.'
          ]
        }
      ]
    },
    {
      title: 'II. La mécanique du circuit économique national',
      subsections: [
        {
          subtitle: 'A. Les interactions fondamentales entre Ménages et Entreprises',
          content: [
            'Le circuit élémentaire montre une double boucle continue :',
            '- Sur le marché des facteurs de production : Les ménages fournissent leur force de travail aux entreprises ; en retour, les entreprises versent des salaires (revenus).',
            '- Sur le marché des biens et services : Les ménages utilisent leurs salaires pour acheter les biens produits par les entreprises ; les entreprises reçoivent les dépenses de consommation sous forme de chiffre d\'affaires.'
          ]
        },
        {
          subtitle: 'B. L\'intégration de l\'État, des Banques et de l\'Extérieur',
          content: [
            '1. L\'État prélève des impôts et cotisations sur les ménages et entreprises, et réinjecte des salaires de fonctionnaires, des infrastructures publiques et des aides sociales.',
            '2. Les Banques collectent l\'épargne non consommée des ménages et accordent des crédits d\'investissement aux entreprises pour moderniser leurs outils de production.',
            '3. Le Reste du Monde fournit des importations payées en devises et achète les exportations nationales.'
          ]
        }
      ]
    },
    {
      title: 'III. L\'équilibre macroéconomique fondamental : Ressources = Emplois',
      subsections: [
        {
          subtitle: 'A. La formule d\'équilibre de la Comptabilité Nationale',
          content: [
            'Au niveau d\'une économie nationale tout entière, la valeur totale des biens disponibles (les Ressources) doit obligatoirement être égale à la valeur totale de leur utilisation (les Emplois).',
            'Équation fondamentale :',
            'RESSOURCES = Production nationale (PIB) + Importations (M)',
            'EMPLOIS = Consommation finale (C) + Investissement ou Formation Brute de Capital Fixe (FBCF) + Variation des stocks (ΔS) + Exportations (X)',
            'Soit : PIB + M = C + FBCF + ΔS + X',
            'Ou encore sous la forme de l\'équilibre du PIB :',
            'PIB = C + FBCF + ΔS + (X - M), où (X - M) représente le Solde Commercial extérieur net.'
          ]
        }
      ]
    }
  ],
  summary: [
    'Le circuit économique matérialise la circulation permanente des flux réels et de leurs contreparties monétaires.',
    'Les trois grands marchés interconnectés sont : le marché des biens et services, le marché du travail et le marché des capitaux.',
    'L\'équation d\'équilibre fondamental de la nation est : PIB + M = C + FBCF + ΔS + X.',
    'Tout déséquilibre entre l\'offre globale (Ressources) et la demande globale (Emplois) engendre de l\'inflation ou du chômage.'
  ],
  vocabulary: [
    { word: 'Flux réel', definition: 'Mouvement physique de biens, de services ou de travail entre deux agents économiques.' },
    { word: 'Flux monétaire', definition: 'Mouvement de monnaie constituant la contrepartie financière d\'un flux réel ou un transfert unilatéral.' },
    { word: 'FBCF (Formation Brute de Capital Fixe)', definition: 'Agrégat comptable mesurant l\'investissement matériel et immatériel réalisé par les agents économiques durant une année.' },
    { word: 'Solde commercial', definition: 'Différence entre la valeur des exportations et la valeur des importations d\'un pays (X - M).' }
  ],
  exercises: [
    {
      question: 'Dans une économie nationale fictive, le PIB est de 12 000 milliards de FCFA, les Importations sont de 4 000 milliards, la Consommation finale est de 10 000 milliards, la FBCF est de 3 000 milliards et la variation de stocks est nulle. Calculez le montant des Exportations.',
      correction: 'D\'après l\'équation d\'équilibre : Ressources = Emplois => PIB + M = C + FBCF + ΔS + X. On a : 12 000 + 4 000 = 10 000 + 3 000 + 0 + X => 16 000 = 13 000 + X => X = 16 000 - 13 000 = 3 000 milliards de FCFA. Le pays a donc exporté pour 3 000 milliards de FCFA.'
    }
  ]
};

// -------------------------------------------------------------------------
// CHAPITRE III : LA PRODUCTION ET LES FACTEURS DE PRODUCTION
// -------------------------------------------------------------------------

export const LESSON_5_ECO_1ERE: LessonContent = {
  id: 'eco-1ere-ch3-lecon-5',
  number: 'Leçon 5',
  title: 'La Nature de la Production et la Création de Valeur Ajoutée',
  subject: 'Économie',
  classLevel: 'Première L',
  module: 'Chapitre III : La Production et les Facteurs de Production',
  level: 'Première (Série L)',
  readTime: '23 min',
  description: 'Définition économique de la production, distinction production marchande versus non marchande, calcul précis de la Valeur Ajoutée (VA) et sa différence avec le Chiffre d\'Affaires.',
  introduction: 'La production est le moteur principal de l\'économie : sans création de biens et de services, il n\'y a ni revenus à distribuer, ni consommation possible. Mais qu\'est-ce qui est considéré comme de la production au sens économique officiel ? Comment mesure-t-on la richesse véritablement créée par une entreprise comme la Sonacos ou une boulangerie ? Cette leçon décrypte la nature de la production et la mesure clé de la Valeur Ajoutée.',
  sections: [
    {
      title: 'I. Définition et frontières de la production',
      subsections: [
        {
          subtitle: 'A. La définition économique stricte',
          content: [
            'En science économique, la production est l\'activité socialement organisée consistant à créer des biens et des services à partir de facteurs de production pour satisfaire des besoins humains individuels ou collectifs.',
            'Ce qui est exclu de la production officielle : Le travail domestique non rémunéré (cuisiner pour sa propre famille, nettoyer son domicile, faire du bricolage chez soi) et le bénévolat informel, car ces activités ne font l\'objet d\'aucune rémunération monétaire déclarée.'
          ]
        },
        {
          subtitle: 'B. Production marchande versus Production non marchande',
          content: [
            '1. Production marchande : Ensemble des biens et services destinés à être vendus sur un marché à un « prix économiquement significatif », c\'est-à-dire un prix supérieur à 50% du coût de revient unitaire (ex : vente de chaussures, transport en car Ndiaga Ndiaye, forfaits téléphoniques).',
            '2. Production non marchande : Services fournis gratuitement ou quasi-gratuitement (prix inférieur à 50% du coût de production) par les administrations publiques ou les associations (ex : enseignement dans les lycées publics sénégalais, sécurité assurée par la police nationale, consultations dans les centres de santé publics). Elle est évaluée à son coût de production.'
          ]
        }
      ]
    },
    {
      title: 'II. La Valeur Ajoutée (VA) : Richesse réelle de l\'entreprise',
      subsections: [
        {
          subtitle: 'A. Pourquoi le Chiffre d\'Affaires ne mesure pas la richesse créée',
          content: [
            'Le Chiffre d\'Affaires (CA) correspond au montant total des ventes réalisées par l\'entreprise (CA = Prix unitaire × Quantité vendue).',
            'Cependant, pour fabriquer ses produits, l\'entreprise a dû acheter des matières premières et des services à d\'autres entreprises (consommations intermédiaires).',
            'Si l\'on additionnait simplement les chiffres d\'affaires de toutes les entreprises du pays, on compterait plusieurs fois les mêmes matières premières : c\'est le problème du « double compte ».'
          ]
        },
        {
          subtitle: 'B. La formule de calcul de la Valeur Ajoutée',
          content: [
            'La Valeur Ajoutée (VA) représente la valeur économique nouvelle véritablement créée par l\'activité productive de l\'entreprise :',
            'Valeur Ajoutée (VA) = Valeur de la Production (Chiffre d\'Affaires) - Consommations Intermédiaires (CI)',
            'Exemple concret : Une menuiserie de Thiès vend 100 tables au prix unitaire de 40 000 FCFA (CA = 4 000 000 FCFA). Pour fabriquer ces tables, elle a acheté du bois pour 1 200 000 FCFA, des clous et de la colle pour 300 000 FCFA, et payé une facture d\'électricité Senelec de 200 000 FCFA (CI totales = 1 700 000 FCFA).',
            'Valeur Ajoutée créée = 4 000 000 - 1 700 000 = 2 300 000 FCFA.'
          ]
        }
      ]
    }
  ],
  summary: [
    'La production économique crée des biens et services pour répondre à des besoins solvables ou collectifs.',
    'La production marchande est vendue à un prix couvrant plus de 50% des coûts ; la production non marchande est gratuite ou quasi-gratuite.',
    'La richesse réelle créée est la Valeur Ajoutée : VA = Production - Consommations Intermédiaires.',
    'La somme de toutes les valeurs ajoutées brutes créées sur le territoire national forme le PIB.'
  ],
  vocabulary: [
    { word: 'Production marchande', definition: 'Biens et services vendus sur le marché à un prix couvrant plus de 50% de leurs coûts de production.' },
    { word: 'Production non marchande', definition: 'Services fournis gratuitement ou à un prix inférieur à la moitié de leur coût de revient.' },
    { word: 'Valeur Ajoutée (VA)', definition: 'Mesure de la richesse réelle créée par une unité productive obtenue en soustrayant les consommations intermédiaires du chiffre d\'affaires.' }
  ],
  exercises: [
    {
      question: 'Une couturière à Dakar confectionne 50 robes vendues à 15 000 FCFA l\'unité. Elle a acheté du tissu pour 300 000 FCFA, du fil pour 30 000 FCFA et loué une machine pour 50 000 FCFA. Calculez son Chiffre d\'Affaires et sa Valeur Ajoutée.',
      correction: 'Chiffre d\'Affaires = 50 × 15 000 = 750 000 FCFA. Consommations Intermédiaires = 300 000 + 30 000 + 50 000 = 380 000 FCFA. Valeur Ajoutée = 750 000 - 380 000 = 370 000 FCFA.'
    }
  ]
};

export const LESSON_6_ECO_1ERE: LessonContent = {
  id: 'eco-1ere-ch3-lecon-6',
  number: 'Leçon 6',
  title: 'Les Facteurs de Production, la Combinaison Productive et la Productivité',
  subject: 'Économie',
  classLevel: 'Première L',
  module: 'Chapitre III : La Production et les Facteurs de Production',
  level: 'Première (Série L)',
  readTime: '25 min',
  description: 'Étude des facteurs Travail (volume, qualification, capital humain) et Capital (technique fixe et circulant), ressources naturelles, substituabilité/complémentarité et calculs de productivité.',
  introduction: 'Pour produire, l\'entrepreneur doit combiner des ressources humaines et matérielles. Comment choisit-il entre embaucher plus d\'ouvriers ou acheter des machines modernes ? Comment mesure-t-on l\'efficacité de ces facteurs ? Cette leçon explore la dynamique des facteurs de production, leur combinaison optimale et le concept stratégique de productivité.',
  sections: [
    {
      title: 'I. Les trois grands facteurs de production traditionnels',
      subsections: [
        {
          subtitle: 'A. Le facteur Travail',
          content: [
            'Le facteur travail désigne l\'activité humaine rémunérée, manuelle ou intellectuelle, consacrée à la production de richesses.',
            'Aspect quantitatif : Mesuré par la population active occupée et la durée légale du travail (volume horaire global).',
            'Aspect qualitatif : Le « Capital humain » (théorie de Gary Becker, prix Nobel 1992), qui représente l\'ensemble des connaissances, compétences, qualifications professionnelles et état de santé accumulés par les travailleurs.'
          ]
        },
        {
          subtitle: 'B. Le facteur Capital',
          content: [
            'Le capital technique regroupe l\'ensemble des biens matériels et immatériels utilisés dans le processus productif :',
            '- Capital fixe : Équipements durables servant sur plusieurs cycles de production (usines, véhicules, ordinateurs, logiciels brevetés). Il s\'use ou devient obsolète avec le temps : c\'est l\'amortissement.',
            '- Capital circulant : Biens transformés ou détruits au cours d\'un seul cycle (matières premières, énergie).'
          ]
        },
        {
          subtitle: 'C. Les ressources naturelles et la terre',
          content: [
            'La terre cultivable, l\'eau d\'irrigation, les gisements miniers (phosphates de Taïba, or de Sabodala) et les réserves énergétiques (gaz de Grand Tortue Ahmeyim et pétrole de Sangomar au Sénégal).'
          ]
        }
      ]
    },
    {
      title: 'II. La combinaison des facteurs et la productivité',
      subsections: [
        {
          subtitle: 'A. Substituabilité versus Complémentarité des facteurs',
          content: [
            'Facteurs substituables : L\'entrepreneur peut remplacer du travail par du capital ou inversement pour obtenir la même quantité produite (ex : remplacer des caissières par des bornes automatiques). Ce choix dépend du coût relatif du travail et du capital.',
            'Facteurs complémentaires : Les facteurs doivent obligatoirement être associés dans des proportions fixes (ex : un chauffeur pour un camion de transport).'
          ]
        },
        {
          subtitle: 'B. La mesure de la Productivité',
          content: [
            'La productivité mesure l\'efficacité avec laquelle les facteurs de production sont utilisés pour générer des biens :',
            '1. Productivité moyenne du travail = Production obtenue / Quantité de travail utilisée (nombre de travailleurs ou heures travaillées).',
            '2. Gains de productivité : Augmentation de la production sans augmentation proportionnelle des facteurs utilisés, permise par l\'innovation, la formation et l\'organisation du travail.'
          ]
        }
      ]
    }
  ],
  summary: [
    'Les facteurs de production principaux sont le Travail, le Capital (fixe et circulant) et les Ressources naturelles.',
    'Le capital humain représente l\'expérience, le savoir et la santé des travailleurs.',
    'Les facteurs sont substituables si l\'un peut remplacer l\'autre, complémentaires si leur alliance est strictement proportionnelle.',
    'La productivité mesure l\'efficacité productive ; les gains de productivité sont à l\'origine de l\'élévation du niveau de vie.'
  ],
  vocabulary: [
    { word: 'Capital humain', definition: 'Ensemble des compétences, savoirs et talents productifs valorisables accumulés par un travailleur.' },
    { word: 'Capital fixe', definition: 'Biens d\'équipement durables utilisés pendant au moins un an dans le processus de production.' },
    { word: 'Productivité', definition: 'Rapport entre la quantité de biens produite et les quantités de facteurs de production utilisées.' }
  ],
  exercises: [
    {
      question: 'Une entreprise emploie 20 ouvriers travaillant chacun 35 heures par semaine pour fabriquer 14 000 paires de chaussures par mois (4 semaines). Calculez la productivité horaire d\'un ouvrier.',
      correction: 'Nombre total d\'heures de travail = 20 ouvriers × 35 heures/semaine × 4 semaines = 2 800 heures. Productivité horaire = 14 000 paires / 2 800 heures = 5 paires de chaussures par heure de travail.'
    }
  ]
};

// -------------------------------------------------------------------------
// CHAPITRE IV : LA FORMATION ET LA RÉPARTITION DES REVENUS
// -------------------------------------------------------------------------

export const LESSON_7_ECO_1ERE: LessonContent = {
  id: 'eco-1ere-ch4-lecon-7',
  number: 'Leçon 7',
  title: 'La Formation des Revenus Primaires',
  subject: 'Économie',
  classLevel: 'Première L',
  module: 'Chapitre IV : La Formation et la Répartition des Revenus',
  level: 'Première (Série L)',
  readTime: '23 min',
  description: 'Définition des revenus primaires, rémunération du travail (salaire net, brut, charges), revenus du capital/patrimoine (dividendes, intérêts, rentes) et revenus mixtes des indépendants.',
  introduction: 'Toute production de richesse donne lieu à une distribution de revenus monétaires. Mais qui reçoit quoi ? Les revenus primaires sont directement issus de la participation à l\'activité productive. Cette leçon détaille la genèse et les catégories de revenus perçus par les agents économiques avant toute intervention redistributive de l\'État.',
  sections: [
    {
      title: 'I. La notion de revenu primaire',
      subsections: [
        {
          subtitle: 'A. Définition',
          content: [
            'Les revenus primaires sont les revenus que reçoivent les unités institutionnelles en contrepartie directe de leur contribution au processus de production, soit par la fourniture de leur travail, soit par la mise à disposition de leurs capitaux ou de leurs biens immobiliers.'
          ]
        }
      ]
    },
    {
      title: 'II. Les trois grandes catégories de revenus primaires',
      subsections: [
        {
          subtitle: 'A. Les revenus du Travail (Revenus salariaux)',
          content: [
            'Perçus par les salariés liés à un employeur par un contrat de travail.',
            'Composantes du salaire :',
            '- Salaire brut : Rémunération contractuelle convenue avant toute déduction.',
            '- Salaire net : Ce que le travailleur touche effectivement sur son compte bancaire (Salaire net = Salaire brut - Cotisations sociales salariales IPRES/CSS - Impôt sur le revenu retenu à la source).',
            '- Coût total du travail pour l\'employeur : Salaire brut + Cotisations sociales patronales.'
          ]
        },
        {
          subtitle: 'B. Les revenus du Capital et du Patrimoine',
          content: [
            'Rémunèrent la propriété de biens financiers ou réels mis à la disposition d\'autres agents :',
            '1. Les dividendes : Part des bénéfices nets distribuée chaque année aux actionnaires d\'une société de capitaux.',
            '2. Les intérêts : Rémunération des prêts bancaires ou des obligations souscrites par les épargnants.',
            '3. Les loyers (revenus fonciers) : Loyers perçus par les propriétaires d\'immeubles ou de terres agricoles louées à des tiers.',
            '4. Les plus-values : Gains réalisés lors de la revente d\'un actif à un prix supérieur à son prix d\'achat.'
          ]
        },
        {
          subtitle: 'C. Les revenus Mixtes',
          content: [
            'Revenus perçus par les travailleurs indépendants (commerçants, avocats, médecins libéraux, agriculteurs, chauffeurs de taxi).',
            'On les qualifie de « mixtes » car ils rémunèrent indissociablement le travail fourni par le professionnel et le capital financier/matériel qu\'il a investi dans son activité.'
          ]
        }
      ]
    }
  ],
  summary: [
    'Les revenus primaires rémunèrent directement la participation au processus de production.',
    'Les salaires rémunèrent le facteur travail ; le salaire net est inférieur au salaire brut en raison des prélèvements sociaux.',
    'Les revenus du capital regroupent dividendes, intérêts et loyers fonciers.',
    'Les revenus mixtes rémunèrent conjointement le travail et le capital des travailleurs indépendants.'
  ],
  vocabulary: [
    { word: 'Revenu primaire', definition: 'Revenu perçu directement en contrepartie d\'une participation à l\'activité de production.' },
    { word: 'Dividende', definition: 'Part des bénéfices nets distribuée aux actionnaires propriétaires d\'une entreprise.' },
    { word: 'Revenu mixte', definition: 'Revenu des entrepreneurs individuels rémunérant à la fois leur travail personnel et le capital investi.' }
  ],
  exercises: [
    {
      question: 'Pourquoi le revenu d\'un marchand ambulant à Dakar est-il considéré comme un revenu mixte ?',
      correction: 'Le marchand ambulant investit son propre capital financier pour acheter son stock de marchandises (capital circulant) et fournit en même temps son temps et son effort physique (travail personnel). Son bénéfice net ne peut pas être scindé entre salaire et intérêt du capital : c\'est donc un revenu mixte.'
    }
  ]
};

export const LESSON_8_ECO_1ERE: LessonContent = {
  id: 'eco-1ere-ch4-lecon-8',
  number: 'Leçon 8',
  title: 'La Redistribution des Revenus et la Mesure des Inégalités',
  subject: 'Économie',
  classLevel: 'Première L',
  module: 'Chapitre IV : La Formation et la Répartition des Revenus',
  level: 'Première (Série L)',
  readTime: '26 min',
  description: 'Objectifs de la redistribution (verticale et horizontale), formule du Revenu Disponible, outils statistiques de mesure des inégalités : Courbe de Lorenz, déciles et Coefficient de Gini.',
  introduction: 'La répartition primaire des revenus génère inévitablement de fortes disparités économiques et sociales. C\'est pourquoi l\'État met en œuvre des mécanismes de redistribution fiscale et sociale. Cette leçon examine la transformation des revenus primaires en revenu disponible et présente les instruments mathématiques qui permettent de mesurer objectivement les inégalités.',
  sections: [
    {
      title: 'I. La redistribution opérée par l\'État',
      subsections: [
        {
          subtitle: 'A. Objectifs et types de redistribution',
          content: [
            '1. La redistribution horizontale (logique d\'assurance) : Protège les individus contre les risques majeurs de l\'existence (maladie, vieillesse, accidents du travail) sans considération du niveau de revenu initial.',
            '2. La redistribution verticale (logique de solidarité) : Vise à réduire l\'écart de niveau de vie entre les citoyens les plus riches et les plus démunis par le biais de l\'impôt progressif et des allocations sociales ciblées (bourses de sécurité familiale au Sénégal).'
          ]
        },
        {
          subtitle: 'B. La formule universelle du Revenu Disponible',
          content: [
            'Le Revenu Disponible Brut (RDB) est le montant effectif dont dispose un ménage pour consommer et épargner :',
            'Revenu Disponible = Revenus primaires (salaires + revenus du capital + revenus mixtes) + Revenus de transfert (prestations sociales reçues) - Prélèvements obligatoires (impôts directs + cotisations sociales versées).'
          ]
        }
      ]
    },
    {
      title: 'II. La mesure des inégalités économiques',
      subsections: [
        {
          subtitle: 'A. La méthode des déciles et des quantiles',
          content: [
            'On divise la population triée par ordre croissant de revenu en 10 tranches égales de 10% (les déciles D1 à D9).',
            'Le rapport interdécile (D9/D1) mesure combien de fois le revenu plancher des 10% les plus riches dépasse le revenu plafond des 10% les plus pauvres.'
          ]
        },
        {
          subtitle: 'B. La Courbe de Lorenz',
          content: [
            'Représentation graphique où l\'abscisse représente le pourcentage cumulé de la population (de 0% à 100%) et l\'ordonnée le pourcentage cumulé des revenus perçus.',
            'La droite diagonale à 45° représente la ligne d\'égalité parfaite (10% de la population détient 10% des revenus).',
            'Plus la courbe de Lorenz s\'éloigne de la diagonale en s\'incurvant vers le bas, plus la répartition des revenus est inégalitaire dans le pays.'
          ]
        },
        {
          subtitle: 'C. Le Coefficient de Gini (Corrado Gini)',
          content: [
            'Indicateur synthétique calculé à partir de la surface comprise entre la ligne d\'égalité parfaite et la courbe de Lorenz.',
            'Il varie strictement entre 0 et 1 (ou 0% et 100%) :',
            '- 0 indique l\'égalité absolue (chaque individu gagne exactement la même somme).',
            '- 1 indique l\'inégalité maximale (un seul individu capte l\'intégralité des revenus nationaux).',
            'Généralement, un coefficient supérieur à 0,40 signale un niveau élevé d\'inégalités sociales.'
          ]
        }
      ]
    }
  ],
  summary: [
    'L\'État corrige les inégalités de la répartition primaire par des mécanismes de redistribution verticale et horizontale.',
    'Le Revenu Disponible des ménages = Revenus primaires + Transferts sociaux - Prélèvements obligatoires.',
    'La Courbe de Lorenz visualise graphiquement la concentration des revenus par rapport à la diagonale d\'égalité parfaite.',
    'Le Coefficient de Gini quantifie cette inégalité entre 0 (égalité totale) et 1 (inégalité totale).'
  ],
  vocabulary: [
    { word: 'Revenu disponible', definition: 'Part des revenus restant à la disposition d\'un ménage pour la consommation et l\'épargne après transferts et prélèvements.' },
    { word: 'Courbe de Lorenz', definition: 'Courbe illustrant la part cumulée des revenus détenue par les différentes fractions de la population.' },
    { word: 'Coefficient de Gini', definition: 'Indicateur compris entre 0 et 1 mesurant le degré d\'inégalité de répartition des revenus dans une société.' }
  ],
  exercises: [
    {
      question: 'Un ménage perçoit 600 000 FCFA de salaire net, 50 000 FCFA d\'intérêts d\'épargne, 40 000 FCFA d\'allocations familiales de la CSS, et paie 60 000 FCFA d\'impôt direct sur le revenu. Calculez son Revenu Disponible.',
      correction: 'Revenus primaires = 600 000 + 50 000 = 650 000 FCFA. Revenus de transfert = 40 000 FCFA. Prélèvements obligatoires = 60 000 FCFA. Revenu Disponible = 650 000 + 40 000 - 60 000 = 630 000 FCFA.'
    }
  ]
};

// -------------------------------------------------------------------------
// CHAPITRE V : LA CONSOMMATION DES MÉNAGES ET L'ÉPARGNE
// -------------------------------------------------------------------------

export const LESSON_9_ECO_1ERE: LessonContent = {
  id: 'eco-1ere-ch5-lecon-9',
  number: 'Leçon 9',
  title: 'La Consommation des Ménages et les Lois d\'Ernst Engel',
  subject: 'Économie',
  classLevel: 'Première L',
  module: 'Chapitre V : La Consommation des Ménages et l\'Épargne',
  level: 'Première (Série L)',
  readTime: '24 min',
  description: 'Définition de la consommation finale, déterminants économiques (revenu, prix, élasticité-prix) et sociologiques (effets Veblen et de démonstration), et formulation des 3 lois d\'Ernst Engel.',
  introduction: 'La consommation est l\'utilisation de biens et services dans le but de satisfaire directement les besoins humains, entraînant leur destruction immédiate ou progressive. Mais comment les ménages répartissent-ils leurs dépenses lorsque leur pouvoir d\'achat augmente ? Cette leçon analyse les ressorts économiques et sociaux de la consommation et explicite les célèbres lois d\'Ernst Engel.',
  sections: [
    {
      title: 'I. La consommation : formes et déterminants fondamentaux',
      subsections: [
        {
          subtitle: 'A. Les formes de consommation',
          content: [
            '1. Consommation individuelle : Biens ou services consommés par une seule personne de manière exclusive (un repas, un vêtement, une paire de chaussures).',
            '2. Consommation collective : Services consommés simultanément par plusieurs usagers sans exclusion (éclairage public d\'une avenue à Dakar, sécurité nationale, émissions de télévision publiques).'
          ]
        },
        {
          subtitle: 'B. Les déterminants économiques',
          content: [
            '1. Le Revenu disponible : Selon la théorie keynésienne, la consommation globale d\'une nation est une fonction croissante du revenu national (Loi psychologique fondamentale de Keynes).',
            '2. Le Niveau des prix : Lorsque le prix d\'un bien augmente, sa demande diminue généralement (sauf biens de luxe ou d\'extrême nécessité). L\'élasticité-prix de la demande mesure cette sensibilité.',
            '3. Les taux d\'intérêt : Des taux d\'intérêt élevés renchérissent le crédit à la consommation et incitent plutôt à différer l\'achat au profit de l\'épargne.'
          ]
        },
        {
          subtitle: 'C. Les déterminants sociologiques et culturels',
          content: [
            'La consommation n\'est pas qu\'un calcul comptable froid, c\'est un acte social identitaire :',
            '- L\'effet d\'imitation (ou effet de démonstration de Duesenberry) : Tendance des classes moyennes à copier les modes de consommation des classes supérieures.',
            '- L\'effet Veblen (consommation ostentatoire) : Phénomène où la demande d\'un bien de luxe très cher augmente justement parce que son prix élevé confère du prestige social (grosses voitures de luxe, cérémonies familiales et baptêmes somptueux au Sénégal).'
          ]
        }
      ]
    },
    {
      title: 'II. Les trois lois d\'Ernst Engel sur le budget familial (1857)',
      subsections: [
        {
          subtitle: 'A. Analyse empirique des coefficients budgétaires',
          content: [
            'Le statisticien allemand Ernst Engel a étudié l\'évolution de la part consacrée à chaque poste de dépense (coefficient budgétaire) lorsque le revenu d\'un ménage s\'élève :',
            '1. Première loi d\'Engel : La part relative des dépenses alimentaires dans le budget total diminue à mesure que le revenu du ménage augmente (même si la dépense alimentaire en valeur absolue augmente légèrement).',
            '2. Deuxième loi d\'Engel : La part relative des dépenses consacrées au logement, au chauffage, à l\'électricité et à l\'habillement reste approximativement stable.',
            '3. Troisième loi d\'Engel : La part relative des dépenses diverses (santé, loisirs, éducation, voyages, culture, transports) augmente fortement à mesure que le revenu s\'élève.'
          ]
        }
      ]
    }
  ],
  summary: [
    'La consommation répond à des déterminants économiques (revenu, prix, taux d\'intérêt) et socioculturels (effet Veblen, mimétisme social).',
    'La première loi d\'Engel démontre que la part de l\'alimentation diminue quand le revenu augmente.',
    'La part des dépenses de confort, d\'éducation et de loisirs s\'accroît avec le niveau de vie.',
    'Le coefficient budgétaire mesure le pourcentage d\'une dépense par rapport au revenu total disponible.'
  ],
  vocabulary: [
    { word: 'Coefficient budgétaire', definition: 'Rapport entre le montant d\'une dépense particulière et le montant total des dépenses de consommation d\'un ménage.' },
    { word: 'Effet Veblen', definition: 'Hausse de la consommation d\'un bien causée par l\'augmentation de son prix, motivée par la recherche de prestige social.' },
    { word: 'Loi d\'Engel', definition: 'Loi empirique montrant la baisse relative de la part de l\'alimentation dans le budget à mesure que le revenu progresse.' }
  ],
  exercises: [
    {
      question: 'Un ménage sénégalais gagne 200 000 FCFA par mois et consacre 120 000 FCFA à la nourriture. Son revenu passe à 500 000 FCFA et ses dépenses alimentaires passent à 175 000 FCFA. Vérifiez la première loi d\'Engel.',
      correction: 'Initialement : Coefficient alimentaire = (120 000 / 200 000) × 100 = 60%. Après augmentation : Nouveau coefficient alimentaire = (175 000 / 500 000) × 100 = 35%. La part relative de l\'alimentation est passée de 60% à 35% malgré une hausse en valeur absolue (175 000 contre 120 000) : la première loi d\'Engel est rigoureusement confirmée.'
    }
  ]
};

export const LESSON_10_ECO_1ERE: LessonContent = {
  id: 'eco-1ere-ch5-lecon-10',
  number: 'Leçon 10',
  title: 'L\'Épargne des Ménages : Formes, Motifs et Réalités Locales',
  subject: 'Économie',
  classLevel: 'Première L',
  module: 'Chapitre V : La Consommation des Ménages et l\'Épargne',
  level: 'Première (Série L)',
  readTime: '23 min',
  description: 'Définition de l\'épargne comme part non consommée du revenu disponible, formes d\'épargne (financière, liquide, thésaurisation, tontines traditionnelles), et analyse des motifs d\'épargne selon Keynes.',
  introduction: 'L\'épargne est la partie du revenu disponible qui n\'est pas consacrée à la consommation immédiate. Loin d\'être un résidu inerte, l\'épargne est la condition indispensable pour financer les investissements productifs d\'une nation. Comment les ménages épargnent-ils ? Pourquoi met-on de l\'argent de côté ? Cette leçon analyse les formes et les déterminants de l\'épargne, avec un éclairage particulier sur les pratiques d\'épargne informelle et communautaire au Sénégal.',
  sections: [
    {
      title: 'I. Définition et mesure de l\'épargne',
      subsections: [
        {
          subtitle: 'A. L\'égalité comptable fondamentale',
          content: [
            'Le revenu disponible d\'un ménage n\'a que deux débouchés possibles : être consommé ou être épargné.',
            'Revenu Disponible = Consommation (C) + Épargne (S)',
            'Par conséquent : Épargne (S) = Revenu Disponible - Consommation (C).',
            'Le Taux d\'épargne mesure l\'effort d\'épargne consenti par un ménage ou par la nation : Taux d\'épargne = (Épargne totale / Revenu disponible brut) × 100.'
          ]
        }
      ]
    },
    {
      title: 'II. Les formes de l\'épargne',
      subsections: [
        {
          subtitle: 'A. Épargne financière et non financière',
          content: [
            '1. L\'épargne financière liquide : Dépôts sur livrets d\'épargne bancaires, comptes de microfinance ou portefeuilles de monnaie électronique (Wave, Orange Money) disponibles immédiatement sans pénalité.',
            '2. L\'épargne financière bloquée : Achat d\'actions à la BRVM (Bourse Régionale des Valeurs Mobilières d\'Abidjan), obligations d\'État, contrats d\'assurance-vie.',
            '3. L\'épargne non financière (ou réelle) : Acquisition de biens immobiliers (maisons, terrains à bâtir à Diamniadio ou Touba) ou de bétail et bijoux en or (forme patrimoniale de réserve).'
          ]
        },
        {
          subtitle: 'B. La thésaurisation et les tontines au Sénégal',
          content: [
            '- La thésaurisation : Conserver des billets de banque ou des pièces de monnaie chez soi (« sous le matelas ») sans les placer dans une banque. Cette épargne improductive ne rapporte aucun intérêt et perd de sa valeur avec l\'inflation.',
            '- Les Tontines (Natt en wolof) : Système rotatif d\'épargne et de crédit traditionnel très populaire au Sénégal, géré principalement par les femmes des marchés et des quartiers. Chaque participant verse une cotisation périodique fixe et la cagnotte globale est remise à tour de rôle à un membre.'
          ]
        }
      ]
    },
    {
      title: 'III. Les motifs d\'épargne selon John Maynard Keynes',
      subsections: [
        {
          subtitle: 'A. Les trois grands motifs psychologiques',
          content: [
            'Dans sa « Théorie générale de l\'emploi, de l\'intérêt et de la monnaie » (1936), Keynes identifie trois motivations majeures pour garder de l\'épargne :',
            '1. Le motif de précaution : Se prémunir contre les aléas et imprévus de l\'existence (frais d\'ordonnance médicale imprévus, perte temporaire d\'emploi, panne de véhicule).',
            '2. Le motif de transaction : Disposer de liquidités entre la date de perception du revenu mensuel et les dates quotidiennes de dépenses courantes.',
            '3. Le motif de spéculation : Conserver de l\'argent disponible dans l\'attente d\'une opportunité d\'achat profitable ou d\'une hausse future des taux d\'intérêt.'
          ]
        }
      ]
    }
  ],
  summary: [
    'L\'épargne est la part non consommée du revenu disponible (S = R - C).',
    'Elle s\'exprime sous forme d\'épargne financière, réelle (immobilier, or) ou de thésaurisation improductive.',
    'Les tontines communautaires constituent un canal d\'épargne populaire et solidaire fondamental au Sénégal.',
    'Keynes distingue trois motifs pour détenir de la monnaie liquide : précaution, transaction et spéculation.'
  ],
  vocabulary: [
    { word: 'Taux d\'épargne', definition: 'Proportion du revenu disponible consacrée à l\'épargne (Épargne / RDB × 100).' },
    { word: 'Thésaurisation', definition: 'Conservation stérile de monnaie en dehors du circuit financier, ne rapportant aucun intérêt.' },
    { word: 'Tontine', definition: 'Association d\'épargne collective rotative où chaque membre cotise régulièrement pour alimenter un fonds remis tour à tour aux adhérents.' }
  ],
  exercises: [
    {
      question: 'Distinguez l\'épargne financière de la thésaurisation et expliquez laquelle est la plus utile pour l\'économie sénégalaise.',
      correction: 'L\'épargne financière est déposée dans une banque ou investie dans des titres financiers : elle est prêtée aux entreprises et à l\'État pour financer des investissements créateurs d\'emplois et de richesses. La thésaurisation consiste à conserver de l\'argent liquide chez soi sans l\'injecter dans le circuit bancaire. C\'est donc l\'épargne financière qui est la plus utile au développement économique national.'
    }
  ]
};

// -------------------------------------------------------------------------
// CHAPITRE VI : LE MARCHÉ ET LA DÉTERMINATION DES PRIX
// -------------------------------------------------------------------------

export const LESSON_11_ECO_1ERE: LessonContent = {
  id: 'eco-1ere-ch6-lecon-11',
  number: 'Leçon 11',
  title: 'Le Fonctionnement du Marché : Offre, Demande et Prix d\'Équilibre',
  subject: 'Économie',
  classLevel: 'Première L',
  module: 'Chapitre VI : Le Marché et la Détermination des Prix',
  level: 'Première (Série L)',
  readTime: '25 min',
  description: 'Définition du marché, loi de la demande décroissante, loi de l\'offre croissante, confrontation graphique, mécanisme d\'ajustement par les prix et détermination du prix d\'équilibre.',
  introduction: 'Dans une économie moderne, la plupart des biens et services s\'échangent sur des marchés. Qu\'il s\'agisse d\'un marché physique comme le marché Sandaga à Dakar ou d\'un marché virtuel dématérialisé, les prix ne sont pas fixés au hasard : ils résultent de la confrontation permanente entre la volonté des acheteurs et celle des vendeurs. Cette leçon étudie les lois de l\'offre et de la demande et le mécanisme d\'ajustement vers le prix d\'équilibre.',
  sections: [
    {
      title: 'I. La notion économique de marché',
      subsections: [
        {
          subtitle: 'A. Définition',
          content: [
            'En science économique, un marché est le lieu réel (physique) ou fictif (abstrait/numérique) où se rencontrent des offreurs (vendeurs) et des demandeurs (acheteurs) désireux d\'échanger des biens, des services, des capitaux ou du travail à un prix déterminé.'
          ]
        }
      ]
    },
    {
      title: 'II. Les lois fondamentales de la demande et de l\'offre',
      subsections: [
        {
          subtitle: 'A. La loi de la demande',
          content: [
            'La demande émane des acheteurs et représente la quantité d\'un bien qu\'ils sont prêts à acquérir pour un prix donné.',
            'Loi de la demande : La quantité demandée d\'un bien est généralement une fonction décroissante de son prix (toutes choses égales par ailleurs). Lorsque le prix monte, la demande baisse ; lorsque le prix baisse, la demande augmente.',
            'Raisons de cette relation inverse : L\'effet revenu (baisse du pouvoir d\'achat quand le prix grimpe) et l\'effet de substitution (report des achats vers d\'autres produits devenus moins chers).'
          ]
        },
        {
          subtitle: 'B. La loi de l\'offre',
          content: [
            'L\'offre émane des producteurs et représente la quantité d\'un bien qu\'ils sont prêts à vendre pour un prix donné.',
            'Loi de l\'offre : La quantité offerte d\'un bien est généralement une fonction croissante de son prix. Lorsque le prix de vente monte sur le marché, la rentabilité augmente, incitant les producteurs existants à produire davantage et de nouveaux concurrents à entrer sur le marché.'
          ]
        }
      ]
    },
    {
      title: 'III. L\'équilibre de marché et la fixation du prix',
      subsections: [
        {
          subtitle: 'A. La rencontre de l\'offre et de la demande',
          content: [
            'Le Prix d\'équilibre (Pe) est le prix unique pour lequel la quantité offerte par les producteurs est rigoureusement égale à la quantité demandée par les acheteurs (Qe).',
            'Sur un graphique cartésien où les prix sont en ordonnée et les quantités en abscisse, le point d\'équilibre correspond à l\'intersection exacte entre la courbe de demande (pente négative) et la courbe d\'offre (pente positive).'
          ]
        },
        {
          subtitle: 'B. Les déséquilibres et la régulation par les prix',
          content: [
            '1. Situation de Pénurie (Excès de demande) : Si le prix est inférieur au prix d\'équilibre, la demande est supérieure à l\'offre disponible. Les acheteurs se concurrencent pour obtenir les rares produits, ce qui fait monter le prix jusqu\'à rétablir l\'équilibre.',
            '2. Situation de Surproduction (Excès d\'offre) : Si le prix est supérieur au prix d\'équilibre, l\'offre dépasse la demande. Les vendeurs accumulent des stocks invendus et doivent baisser leurs prix pour attirer la clientèle, ramenant le marché vers l\'équilibre.'
          ]
        }
      ]
    }
  ],
  summary: [
    'Le marché est le lieu de rencontre entre l\'offre et la demande déterminant le prix et la quantité échangée.',
    'La demande est fonction décroissante du prix ; l\'offre est fonction croissante du prix.',
    'Le prix d\'équilibre égalise l\'offre et la demande.',
    'La variation libre des prix sert de signal automatique pour résorber les pénuries ou les surproductions.'
  ],
  vocabulary: [
    { word: 'Prix d\'équilibre', definition: 'Prix pour lequel la quantité offerte sur le marché est exactement égale à la quantité demandée.' },
    { word: 'Loi de l\'offre et de la demande', definition: 'Mécanisme régulateur selon lequel les variations de prix ajustent les quantités offertes et demandées.' },
    { word: 'Pénurie de marché', definition: 'Situation où la quantité demandée dépasse la quantité offerte en raison d\'un prix trop bas.' }
  ],
  exercises: [
    {
      question: 'Considérons sur le marché de l\'oignon les fonctions : Demande Q_d = 100 - 2P et Offre Q_o = 20 + 2P (avec P le prix en centaines de FCFA). Déterminez le prix d\'équilibre P_e et la quantité d\'équilibre Q_e.',
      correction: 'À l\'équilibre : Q_d = Q_o => 100 - 2P = 20 + 2P => 100 - 20 = 2P + 2P => 80 = 4P => P = 80 / 4 = 20 (soit 2 000 FCFA). Quantité d\'équilibre : Q_e = 100 - 2(20) = 100 - 40 = 60 tonnes.'
    }
  ]
};

export const LESSON_12_ECO_1ERE: LessonContent = {
  id: 'eco-1ere-ch6-lecon-12',
  number: 'Leçon 12',
  title: 'Les Structures de Marché : De la Concurrence Pure et Parfaite aux Monopoles',
  subject: 'Économie',
  classLevel: 'Première L',
  module: 'Chapitre VI : Le Marché et la Détermination des Prix',
  level: 'Première (Série L)',
  readTime: '26 min',
  description: 'Le modèle idéal de Concurrence Pure et Parfaite (les 5 conditions de Knight), et l\'analyse réaliste de la concurrence imparfaite : monopole (naturel, légal, d\'innovation), oligopole, cartel et concurrence monopolistique.',
  introduction: 'Tous les marchés réels ne fonctionnent pas de la même manière : certains comptent des milliers de petits vendeurs en concurrence féroce, tandis que d\'autres sont dominés par une seule entreprise géante ou une poignée de multinationales. Les économistes ont théorisé un modèle idéal de référence, la Concurrence Pure et Parfaite, avant d\'étudier les formes réelles de concurrence imparfaite.',
  sections: [
    {
      title: 'I. Le modèle théorique de Concurrence Pure et Parfaite (CPP)',
      subsections: [
        {
          subtitle: 'A. Les 5 conditions fondamentales de Frank Knight (1921)',
          content: [
            'Pour qu\'un marché soit en situation de CPP, cinq conditions cumulatives doivent être rigoureusement réunies :',
            '1. L\'atomicité du marché : Il existe un très grand nombre d\'acheteurs et de vendeurs de petite taille, de telle sorte qu\'aucun acteur ne peut influencer le prix par sa seule décision (les agents sont « price-takers » ou preneurs de prix).',
            '2. L\'homogénéité du produit : Tous les produits offerts sur le marché sont strictement identiques et interchangeables en termes de qualité, sans distinction de marque.',
            '3. La libre entrée et libre sortie du marché : Il n\'existe aucune barrière juridique, financière ou technologique empêchant une nouvelle entreprise de s\'installer ou d\'arrêter son activité.',
            '4. La transparence du marché : L\'information sur les prix, les quantités et les caractéristiques des produits est totale, gratuite et instantanément accessible à tous.',
            '5. La parfaite mobilité des facteurs de production : Le travail et le capital peuvent se déplacer librement et sans délai d\'une industrie à l\'autre.'
          ]
        }
      ]
    },
    {
      title: 'II. Les formes réelles de concurrence imparfaite',
      subsections: [
        {
          subtitle: 'A. Le Monopole : Un seul offreur face à une multitude de demandeurs',
          content: [
            'Dans un monopole, l\'entreprise est seule maîtresse du marché et fixe elle-même son prix : elle est « price-maker » (faiseuse de prix).',
            'On distingue plusieurs types de monopoles :',
            '- Monopole naturel : Dû à des coûts fixes d\'infrastructures colossaux rendant inefficace la présence de deux concurrents (réseau de distribution d\'eau de Sen\'Eau ou réseau électrique de la Senelec).',
            '- Monopole légal ou public : Protégé par la loi pour des raisons d\'intérêt public ou stratégique (La Poste pour l\'acheminement du courrier officiel).',
            '- Monopole d\'innovation : Conquis temporairement par une entreprise grâce à un brevet protégeant une invention technologique exclusive.'
          ]
        },
        {
          subtitle: 'B. L\'Oligopole et les ententes (cartels)',
          content: [
            'L\'oligopole est une structure de marché caractérisée par un petit nombre d\'offreurs face à une multitude d\'acheteurs (ex : le marché des télécommunications au Sénégal avec Sonatel/Orange, Free et Expresso).',
            'Chaque entreprise doit tenir compte des réactions prévisibles de ses rares rivaux dans sa stratégie.',
            'Le Cartel : Entente illicite ou officielle entre entreprises oligopolistiques pour fixer conjointement des prix élevés ou se répartir des quotas de production au détriment des consommateurs (ex : l\'OPEP pour le pétrole).'
          ]
        },
        {
          subtitle: 'C. La Concurrence monopolistique (Edward Chamberlin)',
          content: [
            'Situation où de nombreux producteurs vendent des produits qui satisfont le même besoin mais que chacun s\'efforce de différencier par la marque, le design, le service ou la publicité pour fidéliser sa clientèle (ex : restaurants de fast-food ou marques de vêtements à Dakar).'
          ]
        }
      ]
    }
  ],
  summary: [
    'La CPP repose sur 5 hypothèses strictes : atomicité, homogénéité, libre entrée/sortie, transparence et mobilité des facteurs.',
    'Dans la réalité économique, les marchés sont imparfaits : les entreprises cherchent à acquérir un pouvoir de marché pour fixer leurs prix.',
    'Le monopole compte un seul vendeur (Senelec) ; l\'oligopole compte quelques vendeurs puissants (télécoms).',
    'La concurrence monopolistique combine concurrence par le nombre et différenciation par la marque.'
  ],
  vocabulary: [
    { word: 'Atomicité', definition: 'Présence d\'un si grand nombre d\'acteurs qu\'aucun ne peut peser individuellement sur le prix de marché.' },
    { word: 'Monopole', definition: 'Structure de marché où une seule entreprise fait face à l\'ensemble des demandeurs.' },
    { word: 'Oligopole', definition: 'Structure de marché caractérisée par un petit nombre d\'entreprises face à un grand nombre de clients.' },
    { word: 'Cartel', definition: 'Accord formel entre firmes d\'un même secteur visant à restreindre la concurrence en fixant les prix ou en limitant la production.' }
  ],
  exercises: [
    {
      question: 'Citez les 5 conditions de la Concurrence Pure et Parfaite et indiquez pourquoi le marché des forfaits téléphoniques mobiles au Sénégal n\'est pas en CPP.',
      correction: 'Les 5 conditions sont : atomicité, homogénéité des produits, libre entrée/sortie, transparence de l\'information et mobilité des facteurs. Le marché des télécoms au Sénégal n\'est pas en CPP car : 1) Il viole l\'atomicité (il n\'y a que 3 opérateurs : Orange, Free, Expresso - c\'est un oligopole) ; 2) Il y a de très lourdes barrières à l\'entrée financières et réglementaires (licences d\'État de dizaines de milliards de FCFA) ; 3) Les produits sont différenciés par le marketing.'
    }
  ]
};

// -------------------------------------------------------------------------
// CHAPITRE VII : LA MONNAIE ET LE SYSTÈME BANCAIRE
// -------------------------------------------------------------------------

export const LESSON_13_ECO_1ERE: LessonContent = {
  id: 'eco-1ere-ch7-lecon-13',
  number: 'Leçon 13',
  title: 'Les Fonctions, Formes de la Monnaie et la Monnaie Électronique',
  subject: 'Économie',
  classLevel: 'Première L',
  module: 'Chapitre VII : La Monnaie et le Système Bancaire',
  level: 'Première (Série L)',
  readTime: '24 min',
  description: 'Inconvénients du troc, les 3 fonctions d\'Aristote (intermédiaire des échanges, unité de compte, réserve de valeur), évolution historique (marchandise, métallique, fiduciaire, scripturale) et révolution de la monnaie électronique (Wave, Orange Money).',
  introduction: 'Sans monnaie, l\'économie moderne ne pourrait tout simplement pas fonctionner : le commerce serait réduit au troc bilatéral inefficace. Mais qu\'est-ce que la monnaie ? D\'où tire-t-elle sa valeur ? Cette leçon analyse les trois fonctions traditionnelles de l\'instrument monétaire et retrace sa dématérialisation progressive jusqu\'à la révolution contemporaine du mobile money en Afrique de l\'Ouest.',
  sections: [
    {
      title: 'I. La monnaie et ses fonctions économiques fondamentales',
      subsections: [
        {
          subtitle: 'A. Le dépassement des blocages du troc',
          content: [
            'Le troc consiste à échanger directement un bien contre un autre bien sans recours à la monnaie.',
            'Les deux limites majeures du troc :',
            '1. La double coïncidence des besoins : L\'éleveur de zébu qui veut du riz doit trouver un producteur de riz qui désire précisément acquérir un zébu au même moment.',
            '2. L\'indivisibilité des biens et l\'absence d\'étalon commun : Établir la valeur d\'un taureau par rapport à des poissons ou des tomates exige de calculer une infinité de prix relatifs.'
          ]
        },
        {
          subtitle: 'B. Les trois fonctions d\'Aristote',
          content: [
            '1. Intermédiaire des échanges : La monnaie est acceptée par tous les membres d\'une communauté pour régler les transactions et éteindre immédiatement les dettes.',
            '2. Unité de compte (ou étalon de valeur) : Elle sert de langage commun permettant d\'exprimer les prix de tous les biens et services dans une seule référence numérique (le Franc CFA en zone UEMOA).',
            '3. Réserve de valeur : Elle permet de différer une dépense dans le temps en conservant du pouvoir d\'achat d\'une période à l\'autre (sous réserve que l\'inflation ne détruise pas sa valeur).'
          ]
        }
      ]
    },
    {
      title: 'II. L\'évolution historique des formes de la monnaie',
      subsections: [
        {
          subtitle: 'A. De la monnaie-marchandise à la monnaie fiduciaire',
          content: [
            '1. La monnaie-marchandise : Utilisation de biens précieux ou symboliques (sel, cauris en Afrique de l\'Ouest, bétail, tissus de soie).',
            '2. La monnaie métallique : Pièces frappées en métaux précieux (or et argent), possédant une valeur intrinsèque liée au poids de métal.',
            '3. La monnaie fiduciaire (du latin « fiducia », la confiance) : Billets de banque en papier et pièces métalliques de monnaie divisionnaire. La valeur faciale inscrite sur le billet est très supérieure à son coût matériel de fabrication ; elle ne repose que sur la confiance collective garantie par l\'État et la Banque Centrale.'
          ]
        },
        {
          subtitle: 'B. La monnaie scripturale et la monnaie électronique',
          content: [
            '4. La monnaie scripturale : Monnaie inscrite sous forme de simples écritures comptables dans les registres des banques commerciales (soldes des comptes à vue). Elle circule par des instruments comme les chèques, les virements bancaires et les cartes de crédit.',
            '5. La monnaie électronique et le Mobile Money : Valeur monétaire stockée électroniquement sur un support numérique ou téléphonique (Wave, Orange Money, Free Money). Au Sénégal, le mobile money a permis une inclusion financière spectaculaire en bancarisant de facto des millions de citoyens qui n\'avaient pas accès aux agences bancaires classiques.'
          ]
        }
      ]
    }
  ],
  summary: [
    'La monnaie élimine la double contrainte du troc.',
    'Elle assure trois fonctions : intermédiaire des échanges, unité de compte et réserve de valeur.',
    'L\'histoire monétaire est marquée par une dématérialisation croissante : des cauris aux billets, puis aux écritures scripturales.',
    'Le Mobile Money (Wave, Orange Money) a révolutionné le système des paiements au Sénégal en accélérant l\'inclusion financière.'
  ],
  vocabulary: [
    { word: 'Troc', definition: 'Échange direct d\'un bien ou service contre un autre bien ou service sans intervention de monnaie.' },
    { word: 'Monnaie fiduciaire', definition: 'Billets et pièces dont la valeur repose exclusivement sur la confiance du public envers l\'institution émettrice.' },
    { word: 'Monnaie scripturale', definition: 'Monnaie créée par les banques sous forme d\'écritures sur des comptes bancaires.' },
    { word: 'Mobile Money', definition: 'Service financier permettant de stocker, transférer et payer de la monnaie électronique via un numéro de téléphone portable.' }
  ],
  exercises: [
    {
      question: 'Expliquez pourquoi le succès foudroyant de Wave et Orange Money au Sénégal illustre la fonction d\'intermédiaire des échanges de la monnaie.',
      correction: 'Le Mobile Money simplifie radicalement les transactions quotidiennes en permettant le transfert instantané et sécurisé d\'argent d\'un individu à un autre, même à des centaines de kilomètres de distance (ex : de Dakar vers un village du Fouta). En réduisant drastiquement les coûts de transaction et en étant accepté par tous les commerçants, il accomplit parfaitement la fonction d\'intermédiaire des échanges.'
    }
  ]
};

export const LESSON_14_ECO_1ERE: LessonContent = {
  id: 'eco-1ere-ch7-lecon-14',
  number: 'Leçon 14',
  title: 'La Création Monétaire Bancaire et le Rôle Régulateur de la BCEAO',
  subject: 'Économie',
  classLevel: 'Première L',
  module: 'Chapitre VII : La Monnaie et le Système Bancaire',
  level: 'Première (Série L)',
  readTime: '25 min',
  description: 'Le mécanisme bancaire : « les crédits font les dépôts », limites à la création monétaire, et missions de la Banque Centrale des États de l\'Afrique de l\'Ouest (BCEAO) : stabilité des prix, taux directeurs et réserves obligatoires.',
  introduction: 'Contrairement à une idée reçue, ce ne sont pas les presses de la Banque Centrale qui créent la majorité de la monnaie en circulation : ce sont les banques commerciales ordinaires chaque fois qu\'elles accordent un crédit à un ménage ou à une entreprise. Mais comment ce pouvoir de création monétaire fonctionne-t-il ? Pourquoi ne peut-on pas imprimer de l\'argent à l\'infini ? Cette leçon explicite la création monétaire et le rôle protecteur de la BCEAO.',
  sections: [
    {
      title: 'I. Le mécanisme de la création monétaire',
      subsections: [
        {
          subtitle: 'A. « Les crédits font les dépôts »',
          content: [
            'Dans le sens commun, on imagine qu\'une banque doit d\'abord collecter des dépôts d\'épargne pour pouvoir ensuite prêter de l\'argent. La réalité bancaire est inverse : « Loans create deposits » (les crédits créent les dépôts).',
            'Lorsqu\'une banque commerciale (ex : CBAO ou Société Générale Sénégal) accorde un prêt de 10 millions de FCFA à un entrepreneur pour bâtir un entrepôt, elle ne prend pas l\'argent d\'un autre client : elle crédite le compte de l\'entrepreneur d\'un simple jeu d\'écritures informatiques. De la nouvelle monnaie scripturale vient d\'être créée « ex nihilo » (à partir de rien).',
            'Destruction monétaire : À chaque fois que l\'emprunteur rembourse une fraction du capital de sa dette, la monnaie correspondante est détruite et disparaît de la circulation.'
          ]
        },
        {
          subtitle: 'B. Les limites à la création monétaire des banques',
          content: [
            'Une banque ne peut pas créer de la monnaie de façon infinie pour trois raisons impérieuses :',
            '1. La fuite en billets : Les clients retirent une partie de leurs crédits en espèces fiduciaires au distributeur automatique.',
            '2. La fuite interbancaire : Lorsque l\'emprunteur paie ses fournisseurs chez d\'autres banques, la banque émettrice doit régler des soldes de compensation en monnaie centrale.',
            '3. L\'obligation de réserves imposée par la Banque Centrale.'
          ]
        }
      ]
    },
    {
      title: 'II. La Banque Centrale : La BCEAO et ses instruments',
      subsections: [
        {
          subtitle: 'A. Statut et mission de la BCEAO',
          content: [
            'La Banque Centrale des États de l\'Afrique de l\'Ouest (BCEAO), dont le siège est situé à Dakar sur l\'Avenue Abdoulaye Fadiga, est l\'institut d\'émission commun aux 8 États membres de l\'UEMOA.',
            'Sa mission primordiale : Assurer la stabilité des prix dans l\'Union (maintenir l\'inflation autour de l\'objectif cible de 1% à 3%).'
          ]
        },
        {
          subtitle: 'B. Les instruments de la politique monétaire',
          content: [
            '1. Les Taux Directeurs : Taux d\'intérêt auxquels la BCEAO prête des liquidités aux banques commerciales lors des opérations de refinancement hebdomadaires. Si la BCEAO augmente son taux directeur, les crédits bancaires deviennent plus chers pour les ménages, ce qui freine la création monétaire et combat l\'inflation.',
            '2. Le ratio de réserves obligatoires : Pourcentage minimum des dépôts de leurs clients que les banques doivent obligatoirement geler sur un compte non rémunéré à la BCEAO.',
            '3. Les opérations d\'Open Market : Achat ou vente de bons et obligations du Trésor sur le marché monétaire pour injecter ou absorber des liquidités.'
          ]
        }
      ]
    }
  ],
  summary: [
    'Les banques commerciales créent de la monnaie scripturale lorsqu\'elles accordent des crédits (« les crédits font les dépôts »).',
    'La monnaie est détruite au fur et à mesure du remboursement des crédits.',
    'La création monétaire est régulée par la BCEAO pour préserver la valeur du Franc CFA et maîtriser l\'inflation.',
    'Les trois instruments directeurs de la BCEAO sont : les taux directeurs de refinancement, les réserves obligatoires et les opérations d\'open market.'
  ],
  vocabulary: [
    { word: 'Création monétaire', definition: 'Opération par laquelle le volume total de monnaie en circulation au sein de l\'économie s\'accroît.' },
    { word: 'BCEAO', definition: 'Banque Centrale des États de l\'Afrique de l\'Ouest, institut d\'émission monétaire commun aux 8 pays de l\'UEMOA.' },
    { word: 'Taux directeur', definition: 'Taux d\'intérêt fixé par la Banque Centrale régulant le coût auquel les banques commerciales se refinancent en monnaie centrale.' },
    { word: 'Réserves obligatoires', definition: 'Fonds bloqués imposés aux banques commerciales auprès de la Banque Centrale pour limiter l\'octroi de crédits excessifs.' }
  ],
  exercises: [
    {
      question: 'Expliquez l\'adage économique : « Les crédits font les dépôts et les remboursements font la destruction monétaire ».',
      correction: 'Lorsqu\'une banque accorde un prêt, elle crédite le compte du client par simple écriture comptable sans prélever sur un autre compte : elle injecte donc un nouveau pouvoir d\'achat dans l\'économie (création monétaire). À l\'inverse, lorsque l\'emprunteur rembourse sa dette, la monnaie qui avait été créée est annulée des registres bancaires : il y a destruction monétaire nette.'
    }
  ]
};

// =========================================================================
// TABLEAU DES CHAPITRES OFFICIELS DE PREMIÈRE L
// =========================================================================

export const ECONOMIE_1ERE_CHAPTERS = [
  { id: 'all', label: 'Tous les chapitres (7 chapitres)', count: '14 leçons' },
  { id: 'chap-1', label: 'Chapitre I • Les Fondements de l\'Économie', count: '2 leçons' },
  { id: 'chap-2', label: 'Chapitre II • Les Agents & le Circuit Économique', count: '2 leçons' },
  { id: 'chap-3', label: 'Chapitre III • La Production & les Facteurs', count: '2 leçons' },
  { id: 'chap-4', label: 'Chapitre IV • Répartition des Revenus & Inégalités', count: '2 leçons' },
  { id: 'chap-5', label: 'Chapitre V • Consommation des Ménages & Épargne', count: '2 leçons' },
  { id: 'chap-6', label: 'Chapitre VI • Le Marché & Fixation des Prix', count: '2 leçons' },
  { id: 'chap-7', label: 'Chapitre VII • Monnaie & Système Bancaire', count: '2 leçons' }
];

// Compatibilité pour l'ancien filtre
export const ECONOMIE_1ERE_PARTS = ECONOMIE_1ERE_CHAPTERS;

export const COURSES_ECONOMIE_1ERE: ContentData[] = [
  // Chapitre 1
  {
    id: 'eco-1ere-cours-1',
    title: 'CHAPITRE I • LEÇON 1 : OBJET, MÉTHODE ET NOTIONS FONDAMENTALES',
    type: 'cours',
    badge: 'Chapitre I • Fondements',
    description: 'Sens étymologique, problème universel de la rareté des ressources, coût d\'opportunité, microéconomie versus macroéconomie, et approches positive et normative.',
    lessonData: LESSON_1_ECO_1ERE
  },
  {
    id: 'eco-1ere-cours-2',
    title: 'CHAPITRE I • LEÇON 2 : LES BESOINS HUMAINS ET LES BIENS ÉCONOMIQUES',
    type: 'cours',
    badge: 'Chapitre I • Fondements',
    description: 'Analyse et propriétés des besoins, pyramide d\'Abraham Maslow, biens libres versus biens économiques, consommations intermédiaires, biens substituables et complémentaires.',
    lessonData: LESSON_2_ECO_1ERE
  },
  // Chapitre 2
  {
    id: 'eco-1ere-cours-3',
    title: 'CHAPITRE II • LEÇON 3 : LES SECTEURS INSTITUTIONNELS ET LEURS FONCTIONS',
    type: 'cours',
    badge: 'Chapitre II • Circuit Économique',
    description: 'Les 5 secteurs institutionnels résidents (Ménages, SNF, SF/Banques, APU, ISBLSM) et le Reste du Monde : fonctions économiques, ressources et statut du secteur informel sénégalais.',
    lessonData: LESSON_3_ECO_1ERE
  },
  {
    id: 'eco-1ere-cours-4',
    title: 'CHAPITRE II • LEÇON 4 : LES FLUX ÉCONOMIQUES ET L\'ÉQUILIBRE RESSOURCES = EMPLOIS',
    type: 'cours',
    badge: 'Chapitre II • Circuit Économique',
    description: 'Flux réels versus flux monétaires, interdépendance des marchés, et équation fondamentale de la comptabilité nationale : PIB + M = C + FBCF + ΔS + X.',
    lessonData: LESSON_4_ECO_1ERE
  },
  // Chapitre 3
  {
    id: 'eco-1ere-cours-5',
    title: 'CHAPITRE III • LEÇON 5 : LA NATURE DE LA PRODUCTION ET LA VALEUR AJOUTÉE',
    type: 'cours',
    badge: 'Chapitre III • Production',
    description: 'Production marchande et non marchande, frontière officielle de la production, calcul et signification de la Valeur Ajoutée (VA = CA - CI) pour éviter le double compte.',
    lessonData: LESSON_5_ECO_1ERE
  },
  {
    id: 'eco-1ere-cours-6',
    title: 'CHAPITRE III • LEÇON 6 : LES FACTEURS DE PRODUCTION ET LA PRODUCTIVITÉ',
    type: 'cours',
    badge: 'Chapitre III • Production',
    description: 'Facteur travail et capital humain, capital fixe et circulant, ressources naturelles, substituabilité/complémentarité et calcul de la productivité du travail.',
    lessonData: LESSON_6_ECO_1ERE
  },
  // Chapitre 4
  {
    id: 'eco-1ere-cours-7',
    title: 'CHAPITRE IV • LEÇON 7 : LA FORMATION DES REVENUS PRIMAIRES',
    type: 'cours',
    badge: 'Chapitre IV • Revenus',
    description: 'Revenus primaires du travail (salaire brut, salaire net, cotisations), revenus du capital et du patrimoine (dividendes, intérêts, rentes foncières) et revenus mixtes des indépendants.',
    lessonData: LESSON_7_ECO_1ERE
  },
  {
    id: 'eco-1ere-cours-8',
    title: 'CHAPITRE IV • LEÇON 8 : LA REDISTRIBUTION DES REVENUS ET LES INÉGALITÉS',
    type: 'cours',
    badge: 'Chapitre IV • Revenus',
    description: 'Redistribution verticale et horizontale, formule du Revenu Disponible Brut, déciles, tracé de la Courbe de Lorenz et interprétation du Coefficient de Gini.',
    lessonData: LESSON_8_ECO_1ERE
  },
  // Chapitre 5
  {
    id: 'eco-1ere-cours-9',
    title: 'CHAPITRE V • LEÇON 9 : LA CONSOMMATION DES MÉNAGES ET LES LOIS D\'ENGEL',
    type: 'cours',
    badge: 'Chapitre V • Consommation & Épargne',
    description: 'Consommation individuelle et collective, déterminants économiques et sociologiques (effets Veblen et mimétisme), et les 3 lois empiriques d\'Ernst Engel sur les budgets.',
    lessonData: LESSON_9_ECO_1ERE
  },
  {
    id: 'eco-1ere-cours-10',
    title: 'CHAPITRE V • LEÇON 10 : L\'ÉPARGNE DES MÉNAGES ET LES PRATIQUES LOCALES',
    type: 'cours',
    badge: 'Chapitre V • Consommation & Épargne',
    description: 'Épargne comme part non consommée (S = R - C), formes financières et réelles, thésaurisation, tontines communautaires sénégalaises, et les 3 motifs keynésiens (précaution, transaction, spéculation).',
    lessonData: LESSON_10_ECO_1ERE
  },
  // Chapitre 6
  {
    id: 'eco-1ere-cours-11',
    title: 'CHAPITRE VI • LEÇON 11 : LE MARCHÉ : OFFRE, DEMANDE ET PRIX D\'ÉQUILIBRE',
    type: 'cours',
    badge: 'Chapitre VI • Marché & Prix',
    description: 'Définition du marché, loi de la demande décroissante, loi de l\'offre croissante, détermination du prix et des quantités d\'équilibre, et résorption des pénuries et surproductions.',
    lessonData: LESSON_11_ECO_1ERE
  },
  {
    id: 'eco-1ere-cours-12',
    title: 'CHAPITRE VI • LEÇON 12 : LES STRUCTURES DE MARCHÉ : CPP, MONOPOLES ET OLIGOPOLES',
    type: 'cours',
    badge: 'Chapitre VI • Marché & Prix',
    description: 'Les 5 conditions de la Concurrence Pure et Parfaite (CPP), réalités de la concurrence imparfaite : monopole naturel/légal/d\'innovation, oligopole, cartels et concurrence monopolistique.',
    lessonData: LESSON_12_ECO_1ERE
  },
  // Chapitre 7
  {
    id: 'eco-1ere-cours-13',
    title: 'CHAPITRE VII • LEÇON 13 : LES FONCTIONS ET FORMES DE LA MONNAIE',
    type: 'cours',
    badge: 'Chapitre VII • Monnaie & Banque',
    description: 'Limites du troc, les 3 fonctions d\'Aristote, dématérialisation historique (marchandise, métallique, fiduciaire, scripturale) et impact socio-économique du Mobile Money (Wave, Orange Money) au Sénégal.',
    lessonData: LESSON_13_ECO_1ERE
  },
  {
    id: 'eco-1ere-cours-14',
    title: 'CHAPITRE VII • LEÇON 14 : LA CRÉATION MONÉTAIRE ET LE RÔLE DE LA BCEAO',
    type: 'cours',
    badge: 'Chapitre VII • Monnaie & Banque',
    description: 'Mécanisme « les crédits font les dépôts », destruction monétaire, limites prudentielles, rôle régulateur de la BCEAO à Dakar, taux directeurs, réserves obligatoires et politique monétaire.',
    lessonData: LESSON_14_ECO_1ERE
  }
];
