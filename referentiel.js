/* Données du référentiel UNESCO (Référentiel de compétences en IA pour les apprenants, chap. 3-4, tableaux 1 à 4).
   Les libellés de compétences (CG) sont repris du PDF ; les champs « d » (détail), « quick » et les méthodes sont des condensés fidèles.
   Ce fichier ne contient que le référentiel. Les associations pratiques d’élèves → compétences sont dans parcours.js. */
const ASPECTS = {
  humain:     { n: "Perspective centrée sur l’humain", s: "Humain", sym: "◆", d: "Valeurs, esprit critique et responsabilités : pourquoi, quand et comment utiliser l’IA, et qui en répond." },
  ethique:    { n: "Éthique de l’IA", s: "Éthique", sym: "●", d: "Composantes sociales et éthiques : les principes qui encadrent le comportement humain tout au long du cycle de vie de l’IA." },
  technique:  { n: "Techniques et applications de l’IA", s: "Techniques", sym: "▲", d: "Connaissances conceptuelles sur l’IA et compétences pour utiliser des outils sur des tâches authentiques." },
  conception: { n: "Conception de systèmes d’IA", s: "Conception", sym: "■", d: "Compétences d’ingénierie : définir le problème, construire l’architecture, former, tester et optimiser." }
};
const LEVELS = {
  1: { n: "Comprendre", d: "Pour tous les apprenants : comprendre ce qu’est l’IA et ce qui la sous-tend (valeurs, éthique, concepts, processus).",
       note: "Niveau qui s’adresse à tous les apprenants. Il fournit les bases attitudinales, cognitives et pratiques de la poursuite de l’apprentissage." },
  2: { n: "Appliquer", d: "Utilisateur responsable, actif et efficace : transférer et adapter ses acquis à des situations plus complexes.",
       note: "Pertinent pour tous les apprenants. Pour beaucoup, ce niveau marquera la sortie du dispositif d’acquisition de compétences en IA à l’école." },
  3: { n: "Créer", d: "Cocréateur d’IA : concevoir, évaluer, améliorer des solutions, et défendre des pratiques éthiques.",
       note: "Niveau plus spécialisé, qui demande un semestre ou plus. Pour les élèves peu intéressés, il est plutôt à proposer en option qu’en tronc commun." }
};
const BLOCKS = [
{ id: "4.1.1", aspect: "humain", level: 1, name: "Agentivité humaine", alt: "Pouvoir d’action humain", pages: "p. 29-30",
  quick: "L’élève comprend que l’IA est conçue, pilotée et contrôlée par des humains, et que leurs choix ont des conséquences.",
  attendu: [
    "Reconnaître que l’IA est dirigée par les êtres humains et que les décisions de ses créateurs influencent son impact sur les droits humains.",
    "Comprendre ce que signifie le contrôle humain de l’IA et quelles seraient les conséquences s’il faisait défaut.",
    "Saisir ce que protéger l’agentivité humaine implique à chaque étape : conception, mise à disposition, utilisation."],
  cg: [
    { c: "CG4.1.1.1", t: "Faire comprendre que l’IA est pilotée par l’humain.", d: "À partir d’outils concrets : propriété et confidentialité des données, explicabilité, contrôle humain, décision humaine. L’IA ne peut pas remplacer la pensée humaine ni le développement intellectuel." },
    { c: "CG4.1.1.2", t: "Faciliter la compréhension de la nécessité d’exercer un contrôle humain approprié sur l’IA.", d: "Exposer à des scénarios réels de négligence humaine : réglementation faible, IA qui remplace l’humain pour des décisions cruciales, absence de validation humaine de l’exactitude des résultats." },
    { c: "CG4.1.1.3", t: "Favoriser la réflexion critique sur la relation dynamique entre l’action des êtres humains et celle de la machine.", d: "Cas où l’IA soutient l’agentivité humaine (correcteur orthographique, traduction, diagnostic) ; débat sur la limite entre part humaine et part machine." }],
  methodes: [
    { t: "Cartes conceptuelles de l’agentivité humaine", d: "Dessiner où l’humain décide aux étapes-clés du cycle de vie d’un outil d’IA ; réfléchir aux conséquences d’une perte d’autonomie." },
    { t: "Simuler un procès sur la loi sur l’IA", d: "Jouer le jury pour évaluer des exemples de systèmes d’IA qui devraient être interdits et délibérer sur les intentions de leurs créateurs." },
    { t: "Interaction humain-IA à partir de scénarios", d: "Analyser des exemples du lieu de travail ou de la vie quotidienne : qui fait quoi, de l’humain ou de l’outil." },
    { t: "Débat sur la frontière dynamique humain / machine", d: "À partir de dilemmes de dépendance à la machine, débattre de l’évolution des rôles dans la résolution de problèmes et la décision." }],
  env: ["Supports papier et hors connexion (articles, lectures imprimées, feuilles de travail)", "Outils d’IA disponibles localement, dont les téléphones avec applications d’IA", "Vidéos préchargées, études de cas, scénarios à dilemme", "Moteurs de recherche, vidéos et cours en ligne"] },

{ id: "4.1.2", aspect: "ethique", level: 1, name: "Intériorisation de l’éthique", alt: "Embodied ethics", pages: "p. 31-32",
  quick: "L’élève connaît les principes éthiques de l’IA et les traduit dans sa façon de réfléchir et d’utiliser les outils.",
  attendu: [
    "Comprendre les questions éthiques de base liées à l’IA et son impact potentiel sur les droits humains, la justice sociale, l’inclusion, l’équité et le changement climatique, dans son contexte local et personnel.",
    "Comprendre, intérioriser et traduire dans ses pratiques les principes clés : ne pas nuire, proportionnalité, non-discrimination (avec inclusivité et durabilité), détermination humaine, transparence."],
  cg: [
    { c: "CG4.1.2.1", t: "Illustrer les dilemmes liés à l’IA et identifier les principales raisons des conflits éthiques.", d: "Avec des outils concrets, faire apparaître les décisions à dilemme des créateurs : collecter beaucoup de données ou protéger leur propriété, utiliser les données privées pour l’entraînement ou protéger la vie privée, privilégier la sécurité ou accélérer l’itération." },
    { c: "CG4.1.2.2", t: "Faciliter la compréhension, sur la base de scénarios, des principes éthiques de l’IA et de leurs implications personnelles.", d: "Discuter de cas réels adaptés à l’âge autour des six principes : ne pas nuire, proportionnalité, non-discrimination, durabilité, détermination humaine, transparence et explicabilité." },
    { c: "CG4.1.2.3", t: "Guider la réflexion et l’intériorisation quant aux principes éthiques sur l’IA.", d: "Mesurer les implications pour les droits, la confidentialité des données, la sécurité, l’équité, l’inclusion, la justice sociale et la durabilité ; réfléchir à des attitudes personnelles (plaider pour des interfaces inclusives, signaler des préjugés discriminatoires)." }],
  methodes: [
    { t: "Études de cas sur des controverses autour de l’IA", d: "Scénarios réels ou simulés ; discuter des raisons des conflits éthiques ; dessiner des infographies ou cartes conceptuelles des principes." },
    { t: "Réflexion individuelle ou collective sur les dilemmes", d: "Discussion de groupe et prise de position (les grands modèles de langage doivent-ils utiliser les données des communautés locales ? quelle part de vie privée céder contre les services de l’IA ?) ; essais, affiches, dessins, story-boards." },
    { t: "Recherche et validation d’exemples d’« IA pour le bien public »", d: "Chercher, valider et catégoriser des exemples d’IA qui servent vraiment l’équité, l’inclusion, la diversité linguistique et culturelle, la justice sociale ou l’environnement." }],
  env: ["Cadres et supports hors connexion (histoires imprimées, études de cas, feuilles de travail, affiches)", "Outils d’IA disponibles localement, dont applications mobiles", "Vidéos préchargées, ressources liées à des cas ou scénarios à dilemme", "Moteurs de recherche, vidéos en ligne"] },

{ id: "4.1.3", aspect: "technique", level: 1, name: "Fondements de l’IA", alt: "Fondations de l’IA", pages: "p. 32-34",
  quick: "L’élève sait ce qu’est — et n’est pas — l’IA, comment elle apprend à partir de données et d’algorithmes, et ce qu’elle doit aux autres disciplines.",
  attendu: [
    "Acquérir des connaissances, une compréhension et des compétences de base sur les données et les algorithmes.",
    "Mesurer l’importance des connaissances interdisciplinaires nécessaires pour approfondir la compréhension de l’IA.",
    "Relier ces connaissances à leurs activités dans la société et la vie quotidienne, avec une perspective centrée sur l’humain et des principes éthiques."],
  cg: [
    { c: "CG4.1.3.1", t: "Expliquer la définition et la portée de l’IA.", d: "À partir d’exemples (reconnaissance faciale, recommandations de réseaux sociaux, diagnostics médicaux, voitures autonomes…), comprendre ce qu’est l’IA et ce qu’elle n’est pas ; trouver et partager des outils exemplaires des grandes catégories." },
    { c: "CG4.1.3.2", t: "Acquérir et développer des connaissances conceptuelles sur la manière dont l’IA est entraînée à partir de données et d’algorithmes.", d: "Comprendre les trois types d’algorithmes (apprentissage supervisé, non supervisé, par renforcement) et comment les données sont acquises et étiquetées ; réfuter l’idée que l’IA automatisera la programmation et que les humains n’ont plus à apprendre les algorithmes." },
    { c: "CG4.1.3.3", t: "Favoriser une réflexion ouverte sur l’IA et une base interdisciplinaire pour l’IA.", d: "Découvrir des méthodes et sujets de recherche (réseaux de neurones artificiels, IA forte et faible) ; comprendre l’interaction entre l’IA et les sciences, les langues et les sciences sociales." },
    { c: "CG4.1.3.4", t: "Concrétiser les considérations centrées sur l’humain dans la conception et l’utilisation de l’IA.", d: "Réfléchir à l’impact de l’IA sur la vie quotidienne, le travail et les relations sociales ; souligner le rôle des humains à chaque étape du cycle de vie (chercheurs, ingénieurs des données, travailleurs des données, bêta-testeurs, régulateurs…) ; questions éthiques sur les données d’entraînement." }],
  methodes: [
    { t: "Définition et portée de l’IA à partir d’exemples", d: "Étudier et expérimenter des exemples d’outils (médical, commercial, IA générative…) pour comprendre ce qu’est l’IA et ce qu’elle n’est pas." },
    { t: "Apprentissage en spirale, des exemples aux concepts", d: "Guider l’abstraction de la formation d’un modèle : définition du problème, données, formation, évaluation, déploiement, itération ; dessiner le diagramme du cycle de vie d’un système." },
    { t: "Analyse de cas d’outils innovants", d: "Rechercher des outils ou usages innovants, identifier leurs techniques et catégories, rédiger un essai argumenté ou présenter une soutenance orale." },
    { t: "Consolider les bases multidisciplinaires, avec accent sur les mathématiques", d: "Montrer que l’IA moderne est enracinée dans les mathématiques (algèbre, probabilités, statistiques, K plus proches voisins, régression linéaire, arbres de décision…)." }],
  env: ["Manuels, essais, feuilles de travail et matériel imprimé (hors connexion)", "Vidéos en ligne ou téléchargées présentant des innovations ou des outils d’IA", "Outils d’IA disponibles localement, dont applications de base assistées par l’IA sur smartphones", "Outils en ligne : créateurs d’images ou de vidéos, IA générative, recommandations de vidéos"] },

{ id: "4.1.4", aspect: "conception", level: 1, name: "Délimitation des problèmes", alt: "Détermination du champ d’application du problème", pages: "p. 35-36",
  quick: "L’élève se demande si l’IA est la bonne réponse avant de l’utiliser, et sait définir clairement un problème avant d’y appliquer l’IA.",
  attendu: [
    "Comprendre l’importance de la « définition du problème d’IA » comme point de départ de l’innovation.",
    "Examiner si l’IA devrait être utilisée dans une situation donnée d’un point de vue juridique, éthique et logique.",
    "Définir les limites, objectifs et contraintes d’un problème avant d’entraîner un modèle ; acquérir les compétences de planification de projet nécessaires pour concevoir un système d’IA."],
  cg: [
    { c: "CG4.1.4.1", t: "Développer la pensée critique quant aux cas où l’IA ne devrait pas être utilisée.", d: "Analyser pourquoi l’IA devrait ou non être utilisée face à un défi réel, au regard des implications humaines et environnementales ; préciser quand elle ne peut ou ne doit pas être appliquée (solution non-IA équivalente avec moins de risque, affaiblissement de la conscience humaine, manipulation des actions)." },
    { c: "CG4.1.4.2", t: "Favoriser l’acquisition et le renforcement des compétences en matière de définition d’un problème à résoudre par un système d’IA.", d: "Par un projet de simulation, identifier et définir un problème qui devrait et pourrait être résolu par un nouveau modèle ; formuler des énoncés de problème précis pour ne pas perdre temps et efforts." },
    { c: "CG4.1.4.3", t: "Développer des compétences pour évaluer les besoins des systèmes d’IA en matière de données, d’algorithmes et de ressources informatiques.", d: "Évaluer les besoins en données, algorithmes, logiciels, capacités informatiques et matériel ; étudier la faisabilité au regard des restrictions réglementaires et éthiques et des coûts." }],
  methodes: [
    { t: "Simuler l’examen d’une proposition de projet", d: "Débat pour décider si l’IA devrait être utilisée (données suffisantes, implications éthiques, impact environnemental, solutions alternatives) ; prévoir dans l’examen une case à cocher." },
    { t: "Simuler la définition du problème et la justification d’un nouveau système d’IA", d: "Chercher un problème dans la vie quotidienne ou la communauté (arrosage automatique du jardin de l’école…), le cerner et produire un énoncé de problème." },
    { t: "Laboratoire de prétraitement des données", d: "Expérimenter sur un jeu de données de base et observer comment le prétraitement affecte les performances du modèle." }],
  env: ["Feuilles de travail et études de cas sur papier, impressions de prototypes ou de plans (hors connexion)", "Appareils numériques avec connexion à Internet", "Systèmes d’IA en ligne dûment sélectionnés"] },

{ id: "4.2.1", aspect: "humain", level: 2, name: "Responsabilité humaine", alt: "", pages: "p. 37-39",
  quick: "L’élève comprend que responsabilité et décision restent humaines même quand l’IA aide, et défend ce principe.",
  attendu: [
    "Reconnaître que les responsabilités humaines sont des obligations légales des créateurs et fournisseurs de services d’IA, et comprendre ses propres responsabilités quand il conçoit ou utilise l’IA.",
    "Prendre conscience que la responsabilité est juridique et sociale quand l’IA aide à décider, et défendre le principe de ne pas céder le pouvoir de décision à l’IA pour les enjeux cruciaux.",
    "Améliorer son jugement et son esprit critique face aux affirmations trompeuses et aux prédictions selon lesquelles l’IA peut se substituer à la pensée et à la décision humaines."],
  cg: [
    { c: "CG4.2.1.1", t: "Adopter un point de vue selon lequel la responsabilité humaine constitue une obligation légale pour les créateurs d’IA et les fournisseurs de services.", d: "Comprendre que créateurs, prestataires et institutions qui déploient des outils d’IA répondent des problèmes juridiques et des violations que le système peut causer ; et quelles responsabilités les apprenants assumeront en créant des outils d’IA." },
    { c: "CG4.2.1.2", t: "Faire comprendre que la responsabilité humaine est une responsabilité juridique et sociale lorsqu’on utilise l’IA pour prendre des décisions concernant l’humanité.", d: "Poser des questions critiques sur les capacités réelles des outils et démystifier le battage médiatique ; évaluer les conséquences de l’usage institutionnel de l’IA pour décider (profilage, employabilité) ; comprendre pourquoi ne pas l’utiliser pour remplacer l’humain dans les décisions à fort enjeu (notes, admissions)." },
    { c: "CG4.2.1.3", t: "Cultiver une posture réflexive selon laquelle la responsabilité humaine exige des compétences personnelles pour orienter l’utilisation intentionnelle de l’IA.", d: "S’interroger sur la manière dont l’automatisation des analyses documentaires, de la rédaction et de la création artistique peut nuire à la réflexion et au développement intellectuel ; discuter d’actions concrètes pour se protéger et protéger ses pairs contre l’usurpation de la pensée humaine par les résultats de l’IA." }],
  methodes: [
    { t: "Rédiger des lignes directrices sur la responsabilité humaine", d: "Jouer des créateurs d’IA et des propriétaires de données, discuter de leurs responsabilités juridiques et éthiques ; rédiger des lignes directrices d’autodiscipline." },
    { t: "Étudier l’impact des décisions prises par l’IA et les voies de recours", d: "Chercher des exemples où l’IA détermine ou influence fortement des décisions (prêt étudiant, profilage…) ; révéler le rôle des humains et de l’IA dans les boucles de décision." },
    { t: "Pratiques sur des scénarios d’utilisation de l’IA dans un but précis", d: "Utiliser l’IA pour exercer volontairement ses compétences d’écriture, de recherche, de réflexion ; discuter de la façon dont l’usage de l’IA sans responsabilité humaine (remettre une dissertation produite par l’IA) peut réduire le développement intellectuel ; définir des actions concrètes." }],
  env: ["Paramètres et ressources hors connexion (études de cas imprimées, scénarios de jeux de rôle, vidéos, feuilles de travail)", "Outils d’IA en ligne : systèmes de gestion de l’apprentissage, plateformes de médias sociaux et d’IA générative"] },

{ id: "4.2.2", aspect: "ethique", level: 2, name: "Utilisation sûre et responsable", alt: "Usage sécuritaire et responsable", pages: "p. 39-41",
  quick: "L’élève utilise l’IA de façon responsable : il protège ses données et celles des autres, respecte les droits d’auteur et signale ce qui vient de l’IA.",
  attendu: [
    "Mettre en œuvre des pratiques d’IA responsables, dans le respect des principes éthiques et des réglementations locales.",
    "Être conscient des risques liés à la divulgation de données personnelles et agir pour qu’elles ne soient collectées, utilisées, partagées, archivées et supprimées qu’avec son consentement délibéré et éclairé.",
    "Connaître les incidents typiques de l’IA et les risques de certains systèmes, et savoir protéger sa sécurité et celle de ses pairs."],
  cg: [
    { c: "CG4.2.2.1", t: "Favoriser la conscience de soi et le respect usuel des principes éthiques pour l’utilisation responsable de l’IA.", d: "Construire et mettre à jour une « case à cocher » de principes : protection des données personnelles et de la vie privée, droits d’auteur, indication claire de l’endroit où apparaît le contenu généré par l’IA, éviter les entrées qui impliquent désinformation, discours haineux ou détails sensibles sur des personnes identifiables." },
    { c: "CG4.2.2.2", t: "Offrir des possibilités de renforcer l’autodiscipline dans l’utilisation responsable de l’IA.", d: "Comprendre ses responsabilités personnelles, juridiques et éthiques et les conséquences d’une violation des règles ; s’autodiscipliner sur les données personnelles sensibles, les documents protégés, les images de personnes identifiables, le contenu généré par l’IA, la diffusion de fausses informations et de discours haineux." },
    { c: "CG4.2.2.3", t: "Approfondir les connaissances pratiques sur l’utilisation sécuritaire de l’IA et la sensibilisation aux réglementations locales en vigueur.", d: "Catégoriser les risques de sécurité généraux et ceux d’outils précis, ainsi que les incidents typiques ; connaître ses droits sur les données et la vie privée ; s’exercer, sur des incidents simulés, à des stratégies de précaution." }],
  methodes: [
    { t: "Concevoir un « kit éthique » pour une utilisation autodisciplinée et responsable de l’IA", d: "À partir de scénarios de conflit éthique (partager des données privées ou protégées avec une IA, insérer du contenu généré par l’IA dans un travail scolaire, créer une vidéo avec les images d’autres personnes, diffuser de la désinformation), rédiger un kit à vérifier régulièrement." },
    { t: "Simulation d’incidents typiques liés à l’IA et gestion des risques", d: "Simulations d’incidents ; stratégies préventives pour que les données personnelles ne soient utilisées qu’avec consentement éclairé ; conseils de sécurité ; sensibilisation aux réglementations protectrices." },
    { t: "Commentaires des utilisateurs sur les politiques de confidentialité", d: "Rechercher des politiques de confidentialité de créateurs d’IA, vérifier leur conformité ; en cas de violation, rédiger une plainte ou une recommandation." },
    { t: "Débattre de la propriété des contenus générés par l’IA", d: "Débat sur la propriété des contenus créés avec l’IA ; examiner les règles de droit d’auteur applicables à ces contenus." }],
  env: ["Paramètres hors connexion (feuilles de travail, affiches, listes de contrôle des principes éthiques)", "Politiques de confidentialité et réglementations préalablement téléchargées, exemples de cas juridiques ou éthiques", "Outils d’IA disponibles localement, dont applications pour smartphones", "Outils d’IA en ligne, en particulier plateformes à algorithmes de recommandation et générateurs de contenu"] },

{ id: "4.2.3", aspect: "technique", level: 2, name: "Compétences pour l’application", alt: "", pages: "p. 41-43",
  quick: "L’élève sait manier des outils, données et bibliothèques d’IA libres et les évaluer de façon critique : il passe de la compréhension au maniement.",
  attendu: [
    "Construire une structure de connaissances adaptée à son âge sur les données, les algorithmes d’IA et la programmation, et acquérir des compétences d’application transférables.",
    "Évaluer de manière critique et exploiter des outils d’IA, des bibliothèques de programmation et des ensembles de données gratuits et/ou libres."],
  cg: [
    { c: "CG4.2.3.1", t: "Offrir des possibilités de renforcer les connaissances et les compétences en matière de modélisation, d’ingénierie et d’analyse des données.", d: "Apprentissage par tâches concrètes sur les jeux de données : acquérir, nettoyer et transformer les données dans un format adapté au stockage, au traitement et à l’analyse." },
    { c: "CG4.2.3.2", t: "Offrir des possibilités d’acquérir des compétences techniques adaptées à l’âge en matière de programmation de l’IA.", d: "Expliquer des exemples de systèmes par catégorie d’algorithmes (supervisé, non supervisé, par renforcement) : comment ils recueillent et traitent les données, sont entraînés, fonctionnent." },
    { c: "CG4.2.3.3", t: "Encourager les apprenants à développer des compétences d’analyse et de synthèse pour exploiter des ensembles de données et des outils d’IA libres (open source).", d: "Apprentissage par problèmes pour évaluer de manière critique et exploiter des jeux de données libres (MNIST, CIFAR, ImageNet) et des outils (Teachable Machine, PyTorch, Keras) sur des tâches réelles ; améliorer la transférabilité des acquis." }],
  methodes: [
    { t: "Laboratoire sur les biais des données", d: "Expériences pratiques sur l’impact des valeurs aberrantes ou du déséquilibre des classes sur les performances du modèle ; éliminer les biais identifiables et comparer les résultats." },
    { t: "Cours modulaires optionnels sur divers algorithmes d’IA", d: "Soutenir l’apprentissage par cohortes, selon les intérêts." },
    { t: "Hackathons sur l’IA à partir de variantes de tâches authentiques", d: "Série de tâches avec variantes pour mettre en pratique des compétences transférables en programmation de l’IA." },
    { t: "Démentir l’idée que l’IA automatisera le codage", d: "Rechercher les connaissances professionnelles requises ; réfléchir aux inégalités qui s’aggraveraient si moins de personnes acquièrent ces compétences fondamentales." }],
  env: ["Ordinateurs avec connexion Internet", "Échantillons ou jeux de données publics accessibles localement", "Applications de programmation de l’IA ou bibliothèques open source", "Outils d’IA informatisés ou accessibles en ligne"] },

{ id: "4.2.4", aspect: "conception", level: 2, name: "Conception de l’architecture", alt: "", pages: "p. 43-44",
  quick: "L’élève sait comparer des solutions techniques et monter un prototype simple de système d’IA en y intégrant éthique et durabilité.",
  attendu: [
    "Cultiver des connaissances méthodologiques et des compétences techniques de base pour configurer une architecture évolutive, maintenable et réutilisable (couches de données, d’algorithmes, de modèles, d’interfaces).",
    "Construire un prototype de système d’IA à partir de jeux de données, d’outils de programmation et de ressources informatiques.",
    "Appliquer des valeurs humanistes et des principes éthiques approfondis dans la configuration, la construction et l’optimisation."],
  cg: [
    { c: "CG4.2.4.1", t: "Étayer l’acquisition de connaissances méthodologiques et de compétences techniques sur l’architecture de l’IA.", d: "Évaluer des architectures pour choisir une solution adaptée à un énoncé de problème ; configurer un prototype avec structure de données anti-biaisée, modèle économe en énergie, conception centrée sur l’humain, mesures pour tester et améliorer." },
    { c: "CG4.2.4.2", t: "Soutenir l’élaboration des compétences techniques avancées et des compétences de gestion de projet nécessaires à la construction d’un système d’IA.", d: "Projet de prototype pour une tâche simple (par exemple un chatbot imitant les réponses d’un enseignant expérimenté) ; simuler l’entraînement d’un modèle ; gestion de projet : équilibrer la portée avec les ressources, répartir les responsabilités, évaluer de façon critique les ressources d’IA." }],
  methodes: [
    { t: "Simuler l’évaluation de cadres et de composants d’architecture", d: "Évaluer des cadres (TensorFlow, PyTorch, Scikit-learn), configurer un prototype, partager la configuration par organigrammes, diagrammes ou pseudo-code." },
    { t: "Simuler l’exploitation des ressources pour construire un système d’IA", d: "Construire un système simulé sur dispositifs locaux ou en nuage ; chercher des compromis entre coûts et capacité de calcul, et entre robustesse des modèles et impact environnemental." },
    { t: "Simuler l’amélioration de l’architecture", d: "Optimisation des hyper-paramètres et/ou réglage fin de modèles existants pour résoudre des problèmes simples." }],
  env: ["Vidéos et indicateurs montrant comment mener des évaluations éthiques et techniques de modèles d’IA", "Exemples de systèmes d’IA sur ordinateur ou en ligne localement", "Jeux de données publics, bibliothèques open source", "Ressources de calcul en nuage hébergées localement ou partagées par les institutions"] },

{ id: "4.3.1", aspect: "humain", level: 3, name: "Citoyenneté à l’ère de l’IA", alt: "La citoyenneté dans la société de l’IA", pages: "p. 45-47",
  quick: "L’élève se pense comme citoyen d’une société où l’IA est partout : regard critique, responsabilités assumées, curiosité durable.",
  attendu: [
    "Développer une pensée critique sur les conséquences de l’IA pour les sociétés et élargir ses valeurs pour promouvoir une conception et une utilisation de l’IA au service d’un développement inclusif et écoresponsable.",
    "Renforcer ses valeurs civiques et son sens de la responsabilité sociale comme citoyen d’une société de l’IA.",
    "Accroître son ouverture d’esprit et sa curiosité permanente pour l’apprentissage et l’utilisation de l’IA, au service de l’épanouissement personnel."],
  cg: [
    { c: "CG4.3.1.1", t: "Être un citoyen critique en matière d’IA : favoriser cette prise de conscience.", d: "Connaissances factuelles sur l’adoption généralisée de l’IA comme infrastructure des activités sociales ; critique des préjugés amplifiés par l’IA envers les femmes, les groupes ethniques marginalisés et les personnes défavorisées ; effets sur les relations et structures sociales ; adaptation des règles juridiques, éthiques et sociales." },
    { c: "CG4.3.1.2", t: "Favoriser les responsabilités personnelles et sociales dans les sociétés d’IA.", d: "Partager ses points de vue sur des sociétés d’IA souhaitables et définir les responsabilités des citoyens pour construire une société inclusive, écoresponsable et juste ; examiner les défis du respect des principes éthiques dans des situations authentiques complexes." },
    { c: "CG4.3.1.3", t: "Nourrir le sentiment d’accomplissement personnel en tant que citoyen de l’IA et l’attitude d’apprentissage tout au long de la vie à l’égard de l’IA.", d: "Examiner l’impact de l’adoption de l’IA dans tous les secteurs et les compétences que la vie et le travail pourront exiger ; réfléchir à ses objectifs personnels dans une société où l’IA est omniprésente." }],
  methodes: [
    { t: "Études de cas : société de l’IA juste et inclusive contre les menaces de l’IA", d: "Analyser des cas où l’IA amplifie les préjugés, creuse les inégalités, affaiblit l’agentivité humaine, aggrave le changement climatique ; prendre et défendre des positions sur la régulation de l’IA existante et l’orientation des prochaines générations." },
    { t: "Étude des responsabilités sociales personnelles des citoyens", d: "Discussions de groupe sur les droits et obligations des citoyens d’une société d’IA, en tenant compte du contexte mondial et local." },
    { t: "Études de cas sur l’accomplissement personnel et l’apprentissage tout au long de la vie", d: "Adoption de l’IA dans le travail, la vie et les pratiques sociales ; implications pour les objectifs personnels et la carrière." }],
  env: ["Paramètres et ressources hors connexion (feuilles de travail, rapports ou vidéos sur l’emploi et l’évolution de carrière, études de cas imprimées)", "Systèmes d’IA en ligne ou outils locaux pour tests expérimentaux et analytiques : assistants personnels, chatbots, systèmes de tutorat intelligents sur smartphones"] },

{ id: "4.3.2", aspect: "ethique", level: 3, name: "Éthique dès la conception", alt: "Ethics by design", pages: "p. 47-48",
  quick: "L’élève sait évaluer, auditer et critiquer un outil d’IA selon des critères éthiques, et proposer d’adapter les règles.",
  attendu: [
    "Adopter une approche éthique pour la conception, l’évaluation et l’utilisation des outils d’IA, et pour l’examen et l’adaptation des réglementations.",
    "Comprendre que l’évaluation de l’intention de conception doit commencer dès la conceptualisation et couvrir tout le cycle de vie.",
    "Appliquer des paramètres pour évaluer la conformité d’un outil aux règles éthiques et utiliser une matrice éthique qui prend en compte toutes les parties prenantes."],
  cg: [
    { c: "CG4.3.2.1", t: "Sensibiliser à l’« éthique dès la conception » et la faire comprendre.", d: "Apprentissage à base de conflits pour appliquer un ensemble complet de principes éthiques tout au long du cycle de conception ; évaluer la pertinence éthique d’outils en cours de conceptualisation : lutte contre les préjugés dans la collecte de données, méthodes sans discrimination, « garde-fous » centrés sur l’humain, tests et audits inclusifs." },
    { c: "CG4.3.2.2", t: "Développer une attitude critique à l’égard des principes d’éthique dès la conception qui sous-tendent les systèmes et algorithmes d’IA existants.", d: "Évaluer de façon holistique l’« éthique dès la conception » de systèmes précis ; proposer des recommandations aux créateurs pour remédier aux violations identifiées et atténuer les préjudices." },
    { c: "CG4.3.2.3", t: "Cultiver les responsabilités sociales pour défendre l’« éthique dès la conception » dans les réglementations sur l’IA.", d: "Évaluer comment des réglementations s’alignent sur cette approche et si leurs mesures suffisent ; recommander des modifications des réglementations locales ou rédiger des propositions." }],
  methodes: [
    { t: "Simuler le devoir de diligence d’un « responsable de l’éthique »", d: "Jouer ce rôle dans une équipe de développement : liste de critères éthiques d’audit, procédures de diligence raisonnable." },
    { t: "Simuler l’usage d’un « label éthique » pour auditer des outils d’IA", d: "Audit fictif ; label analogue à l’étiquette nutritionnelle des aliments ; vérifier l’intention des concepteurs au-delà de leurs déclarations publiques ; rédiger un rapport d’audit." },
    { t: "Simuler l’usage d’une matrice éthique pour examiner les réglementations", d: "Colonnes : principes éthiques ; lignes : parties prenantes (créateurs, régulateurs, institutions, utilisateurs) ; analyser les articles d’une réglementation et recommander des adaptations." }],
  env: ["Feuilles de travail, tableaux papier, exemples imprimés de contrôles et de rapports de diligence, labels éthiques, matrices, politiques de confidentialité", "Outils d’IA disponibles localement ; systèmes d’IA en ligne pour l’analyse éthique", "Sites web partageant des réglementations sur l’IA, des procès ou des affaires judiciaires"] },

{ id: "4.3.3", aspect: "technique", level: 3, name: "Création d’outils d’IA", alt: "", pages: "p. 49-50",
  quick: "L’élève personnalise ou crée un petit outil d’IA pour une tâche réelle, le teste et l’améliore, avec une perspective humaine et éthique.",
  attendu: [
    "Approfondir et appliquer ses connaissances sur les données et les algorithmes pour personnaliser des outils d’IA existants et créer des outils pour des tâches précises.",
    "Intégrer les principes d’une perspective centrée sur l’humain et ses considérations éthiques dans l’évaluation des ressources d’IA et le test de ses propres outils.",
    "Développer les compétences sociales et émotionnelles (adaptabilité, communication, travail d’équipe) nécessaires pour créer avec l’IA."],
  cg: [
    { c: "CG4.3.3.1", t: "Mettre au défi et activer des compétences avancées pour développer des outils d’IA basés sur des tâches.", d: "Analyse critique de la pertinence d’outils existants pour des tâches précises, évaluation des besoins de collecte et de traitement des données, choix entre programmation schématisée (low code) ou algorithmes d’IA et langage de programmation." },
    { c: "CG4.3.3.2", t: "Renforcer la créativité des apprenants en appliquant les connaissances d’IA.", d: "Tâches de personnalisation d’outils d’IA pour résoudre des tâches authentiques ; utiliser des plateformes ou boîtes à outils de développement ; explorer et tester des idées créatives." },
    { c: "CG4.3.3.3", t: "Donner aux apprenants les compétences nécessaires pour tester et optimiser les outils d’IA qu’ils ont eux-mêmes créés.", d: "Personnaliser les méthodes d’évaluation pour tester la robustesse et la facilité d’usage ; organiser des évaluations par les pairs et partager le retour d’information ; collaborer comme cocréateurs." }],
  methodes: [
    { t: "Améliorer jeux de données et codes pour créer un outil d’IA", d: "Modifier ou créer un jeu de données pour des contextes réels (consommation d’énergie de l’école, prévisions météo, suivi d’une épidémie) ; outils de collecte automatique de données." },
    { t: "Laboratoire de test des performances des applications d’IA", d: "Tester performance et robustesse avec des mesures (exactitude, précision, score F-1, matrices de confusion, courbes ROC) ; simuler le retour d’utilisateurs sur le respect de l’éthique." },
    { t: "Comparer création par code et par plateformes de programmation schématisée", d: "Discuter des différences en termes d’agentivité humaine, d’inclusion de données locales, de diversité culturelle, d’évolutivité et de réutilisation." }],
  env: ["Jeux de données en ligne, outils et bibliothèques gratuits ou libres accessibles localement", "Outils d’analyse de données gratuits ou open source accessibles localement", "Ressources de calcul en nuage accessibles localement, ou partagées par des institutions ou industries dignes de confiance"] },

{ id: "4.3.4", aspect: "conception", level: 3, name: "Itérations et boucles de rétroaction", alt: "Itération et retour d’information", pages: "p. 50-52",
  quick: "L’élève teste un système d’IA, en critique l’impact humain et éthique, et décide de l’optimiser, de le reconfigurer ou de l’arrêter.",
  attendu: [
    "Améliorer et appliquer ses connaissances interdisciplinaires et sa maîtrise de méthodes pratiques pour évaluer l’adéquation humaniste et la robustesse méthodologique d’un modèle d’IA, et son impact sur les utilisateurs, les sociétés et l’environnement.",
    "Améliorer la qualité des jeux de données, reconfigurer les algorithmes et les architectures selon les résultats des tests et de la rétroaction.",
    "Simuler la décision d’arrêter un système d’IA et d’atténuer son impact négatif ; cultiver son identité de cocréateur au sein de la communauté de l’IA."],
  cg: [
    { c: "CG4.3.4.1", t: "Développer les compétences pour faire la critique des systèmes d’IA.", d: "Tester de manière critique la robustesse et critiquer la pertinence éthique d’un système : renforce-t-il ou affaiblit-il les capacités, l’action et la conscience humaines ? explicabilité, protection des données, performances, réactions des utilisateurs, impact sociétal et environnemental." },
    { c: "CG4.3.4.2", t: "Soutenir l’acquisition de compétences techniques et de responsabilités sociales dans l’optimisation, la reconfiguration ou l’arrêt d’un système d’IA.", d: "Trois scénarios : optimisation ; reconfiguration (réexamen de la définition du problème) ; arrêt, lorsqu’il est prouvé que le système viole les droits humains ou nuit à des groupes vulnérables, avec stratégies de remédiation." },
    { c: "CG4.3.4.3", t: "Favoriser l’identité des apprenants en tant que cocréateurs à l’ère de l’IA.", d: "Assumer ses responsabilités de cocréateur et de « pilote » de la conception de la prochaine génération d’IA ; analyser de façon critique les impacts à long terme sur les relations sociales et les comportements individuels ; discuter de l’adaptation des réglementations et politiques." }],
  methodes: [
    { t: "Simuler le test de performance d’un système d’IA", d: "Mesures pour déterminer si un modèle renforce ou affaiblit les capacités, l’agentivité et la conscience humaines, et son degré d’explicabilité ; visualisations ; retours d’utilisateurs finaux (par simulation)." },
    { t: "Simuler la décision professionnelle d’ingénieurs en IA sur l’itération d’un modèle", d: "Jouer le rôle d’ingénieurs et choisir entre optimisation, reconfiguration ou arrêt, en tenant compte de la responsabilité sociale de l’entreprise." },
    { t: "S’engager auprès de communautés de créateurs d’IA", d: "Rejoindre des communautés locales ou en ligne de cocréateurs ; participer à des discussions ou au développement collaboratif ; partager des jeux de données en libre accès." }],
  env: ["Outils d’IA en ligne accessibles localement, gratuits ou libres (analyse de données, bibliothèques)", "Ressources de calcul en nuage hébergées ou accessibles localement", "Outils téléchargés et adaptés pour l’audit éthique et le test de performance", "Accès aux réglementations applicables et aux cadres de gouvernance de l’IA", "Plateformes de collaboration en ligne (GitHub, arXiv, forums de discussion)"] }
];
