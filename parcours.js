/* Parcours guidé : pratiques d’élèves → compétences.
   Tout ce fichier est propre à cet outil (hors référentiel UNESCO) : formulations, exemples de propos, associations et questions
   métacognitives sont des PROPOSITIONS de travail, à discuter entre collègues. Le texte du référentiel fait foi.

   Pour modifier le parcours sans toucher au code : éditer ce fichier.
   - FAMILIES : les grandes pratiques (étape 1). « main: true » = affichées en grand ; les autres sont sous « Une autre situation ».
   - CAUSES   : la cause précise (étape 2). « map » donne, par niveau, les codes CG : le premier est la compétence principale,
                les suivants sont les compétences voisines. « ex » est un propos d’élève typique (illustration). */

/* Liens facultatifs vers les autres outils (laisser "" tant que l’adresse n’est pas connue : le bouton n’apparaît pas). */
const LIENS = {
  fiche: "",     /* ex. "https://VOTRE-COMPTE.github.io/fiche/" */
  atelier2: ""   /* ex. "https://VOTRE-COMPTE.github.io/atelier2/" */
};

const FAMILIES = [
 { id: "f2", main: true, t: "L’IA fait le travail à leur place",
   s: "Ils demandent la réponse ou le devoir tout fait et ne réfléchissent plus eux-mêmes." },
 { id: "f1", main: true, t: "Ils ne vérifient rien",
   s: "Ils recopient la réponse de l’IA telle quelle, sans la contrôler." },
 { id: "f4", main: true, t: "Ils ne savent pas comment l’IA fonctionne",
   s: "Ils lui prêtent des pouvoirs qu’elle n’a pas : « elle sait », « c’est comme Google »." },
 { id: "f3", main: true, t: "Ils donnent des données personnelles sans y penser",
   s: "Noms, photos, travaux, informations sur les autres : tout est envoyé à l’outil." },
 { id: "f5", t: "Ils utilisent l’IA par réflexe",
   s: "Usage systématique, sans se demander si c’est utile ni quelles en sont les conséquences." },
 { id: "f6", t: "Ils ne voient pas les enjeux éthiques et sociaux",
   s: "Biais, désinformation, hypertrucages, impact sur la société." },
 { id: "f7", t: "Ils veulent aller plus loin : tester, analyser, construire",
   s: "Élèves moteurs, projets, curiosité technique." }
];

const CAUSES = [
 /* --- f2 · L’IA fait le travail à leur place --- */
 { id: "c2a", f: "f2", t: "Ils ne mesurent pas ce qu’ils perdent en déléguant",
   ex: "« Pourquoi je ferais l’exercice, l’IA le fait en dix secondes. »",
   map: { 1: ["CG4.1.1.3", "CG4.1.1.1"], 2: ["CG4.2.1.3", "CG4.2.1.2"], 3: ["CG4.3.1.3", "CG4.3.1.2"] },
   meta: "Qu’est-ce que j’ai appris en faisant ce travail moi-même, que je n’aurais pas appris en le déléguant ?" },
 { id: "c2b", f: "f2", t: "Ils ne savent pas où passe la limite entre une aide légitime et la substitution",
   ex: "« J’ai juste demandé à l’IA de reformuler mon texte. »",
   map: { 1: ["CG4.1.1.3", "CG4.1.2.2"], 2: ["CG4.2.2.1", "CG4.2.1.3"], 3: ["CG4.3.1.2"] },
   meta: "Dans ce travail, qu’est-ce qui vient de moi et qu’est-ce qui vient de l’IA ? Où ai-je placé la limite, et pourquoi ?" },
 { id: "c2c", f: "f2", t: "Ils veulent aller vite : la tâche leur paraît longue ou sans intérêt",
   ex: "« J’avais pas le temps, je l’ai fait faire. »",
   map: { 1: ["CG4.1.1.3", "CG4.1.2.2"], 2: ["CG4.2.1.3", "CG4.2.2.2"], 3: ["CG4.3.1.3", "CG4.3.1.2"] },
   meta: "Qu’est-ce que cette tâche pouvait m’apporter à moi, et qu’ai-je gagné ou perdu en la faisant faire ?" },
 { id: "c3a", f: "f2", t: "Ils ne disent pas où ils ont utilisé l’IA",
   ex: "« Je n’ai pas dit que j’avais utilisé l’IA, personne n’a demandé. »",
   map: { 1: ["CG4.1.2.2"], 2: ["CG4.2.2.1", "CG4.2.2.2"], 3: ["CG4.3.1.2"] },
   meta: "Ai-je indiqué clairement à quel endroit et pour quoi j’ai utilisé l’IA ? Un lecteur pourrait-il s’y retrouver ?" },

 /* --- f1 · Ils ne vérifient rien --- */
 { id: "c1b", f: "f1", t: "Ils savent qu’elle peut se tromper, mais s’en remettent à elle",
   ex: "« Je me doutais qu’elle pouvait se tromper, mais ça avait l’air bon. »",
   map: { 1: ["CG4.1.1.2", "CG4.1.1.3"], 2: ["CG4.2.1.2", "CG4.2.1.3"], 3: ["CG4.3.4.1"] },
   meta: "Qu’ai-je vérifié dans la réponse de l’IA, et comment ? Qu’est-ce que j’ai corrigé ou refusé, et pourquoi ?" },
 { id: "c1c", f: "f1", t: "Ils ne savent pas comment vérifier",
   ex: "« Vérifier ? Je ne sais pas comment on fait. »",
   map: { 1: ["CG4.1.1.2", "CG4.1.3.2"], 2: ["CG4.2.1.2", "CG4.2.3.3"], 3: ["CG4.3.4.1", "CG4.3.3.3"] },
   meta: "Quelle méthode ai-je utilisée pour contrôler cette réponse ? Qu’est-ce qui m’a convaincu qu’elle était juste, ou fausse ?" },
 { id: "c1d", f: "f1", t: "Ils ignorent que l’IA peut inventer (sources, chiffres, citations)",
   ex: "« Elle m’a donné des sources, donc c’est vrai. »",
   map: { 1: ["CG4.1.3.2", "CG4.1.3.1"], 2: ["CG4.2.1.2", "CG4.2.3.3"], 3: ["CG4.3.4.1"] },
   meta: "Ai-je retrouvé moi-même chaque source ou chaque chiffre ? Qu’ai-je découvert sur la façon dont l’IA fabrique ses réponses ?" },

 /* --- f4 · Ils ne savent pas comment l’IA fonctionne --- */
 { id: "c1a", f: "f4", t: "Ils pensent que l’IA « sait » ou « comprend » comme une personne",
   ex: "« L’IA sait tout, elle a lu tout Internet. »",
   map: { 1: ["CG4.1.3.1", "CG4.1.3.2"], 2: ["CG4.2.1.2", "CG4.2.3.3"], 3: ["CG4.3.4.1", "CG4.3.3.1"] },
   meta: "Qu’est-ce que je croyais que l’IA faisait quand je lui posais la question ? Qu’ai-je découvert sur la façon dont elle produit sa réponse ?" },
 { id: "c4a", f: "f4", t: "Ils la confondent avec un moteur de recherche ou une encyclopédie",
   ex: "« Je cherche sur ChatGPT comme sur Google. »",
   map: { 1: ["CG4.1.3.1"], 2: ["CG4.2.3.2", "CG4.2.3.3"], 3: ["CG4.3.3.1"] },
   meta: "Qu’est-ce qui distingue ce que fait l’IA de ce que fait un moteur de recherche ? Que me dit chacun, et que ne me dit-il pas ?" },
 { id: "c4b", f: "f4", t: "Ils ignorent d’où viennent ses réponses (données, entraînement, biais)",
   ex: "« Elle répond ça parce que c’est la vérité. »",
   map: { 1: ["CG4.1.3.2"], 2: ["CG4.2.3.1"], 3: ["CG4.3.4.1"] },
   meta: "Sur quelles données cette IA a-t-elle pu apprendre ? Qu’est-ce que cela change dans la confiance que je lui accorde ?" },

 /* --- f3 · Ils donnent des données personnelles sans y penser --- */
 { id: "c3b", f: "f3", t: "Ils envoient leurs propres données (nom, photo, travaux, situation personnelle)",
   ex: "« J’ai collé mon texte avec mon nom et ma classe. »",
   map: { 1: ["CG4.1.2.3", "CG4.1.1.1"], 2: ["CG4.2.2.2", "CG4.2.2.3"], 3: ["CG4.3.2.2"] },
   meta: "Qu’est-ce que j’ai envoyé à l’outil ? Ai-je le droit de le partager, et que deviendra cette information ?" },
 { id: "c3d", f: "f3", t: "Ils envoient des données sur les autres (camarades, famille, enseignants)",
   ex: "« J’ai envoyé la photo de ma copine pour voir ce que ça donnait. »",
   map: { 1: ["CG4.1.2.3", "CG4.1.2.2"], 2: ["CG4.2.2.1", "CG4.2.2.2"], 3: ["CG4.3.2.2"] },
   meta: "La personne concernée était-elle d’accord ? Qu’est-ce que j’ai le droit de partager sur quelqu’un d’autre ?" },
 { id: "c3e", f: "f3", t: "Ils ne savent pas que ce qu’ils écrivent est conservé ou réutilisé",
   ex: "« C’est privé, c’est juste entre moi et l’IA. »",
   map: { 1: ["CG4.1.1.1", "CG4.1.3.2"], 2: ["CG4.2.2.3", "CG4.2.2.2"], 3: ["CG4.3.2.2"] },
   meta: "Que devient ce que j’écris à l’outil ? Où ai-je lu ou vérifié sa politique de confidentialité ?" },
 { id: "c3c", f: "f3", t: "Ils ignorent le droit d’auteur et la propriété des contenus générés",
   ex: "« C’est moi qui l’ai fait, puisque c’est moi qui ai donné la consigne. »",
   map: { 1: ["CG4.1.1.1", "CG4.1.2.2"], 2: ["CG4.2.2.2", "CG4.2.1.1", "CG4.2.2.1"], 3: ["CG4.3.2.3"] },
   meta: "À qui appartient ce que j’ai produit avec l’IA ? Quelles sources ou quels auteurs ai-je utilisés sans le dire ?" },

 /* --- f5 · Par réflexe --- */
 { id: "c5a", f: "f5", t: "Ils ne se demandent pas si l’IA est la bonne solution pour la tâche",
   ex: "« Je l’utilise pour tout, même pour un petit calcul. »",
   map: { 1: ["CG4.1.4.1"], 2: ["CG4.2.1.3", "CG4.2.2.2"], 3: ["CG4.3.3.1", "CG4.3.4.1"] },
   meta: "Pourquoi ai-je choisi d’utiliser l’IA ici ? Aurais-je obtenu le même résultat autrement, avec quel avantage ou quel risque ?" },
 { id: "c5b", f: "f5", t: "Ils ne considèrent pas les conséquences de leur usage (environnement, autres personnes)",
   ex: "« C’est gratuit, ça ne fait de mal à personne. »",
   map: { 1: ["CG4.1.2.3", "CG4.1.4.1"], 2: ["CG4.2.2.2", "CG4.2.1.3"], 3: ["CG4.3.1.1", "CG4.3.1.2"] },
   meta: "Qui ou quoi est touché par mon usage de l’IA, au-delà de moi ? Que ferais-je différemment ?" },

 /* --- f6 · Enjeux éthiques et sociaux --- */
 { id: "c6a", f: "f6", t: "Ils ne repèrent pas les biais ni les discriminations",
   ex: "« La réponse est neutre, c’est une machine. »",
   map: { 1: ["CG4.1.2.2", "CG4.1.2.1"], 2: ["CG4.2.3.1", "CG4.2.2.3"], 3: ["CG4.3.1.1", "CG4.3.2.2"] },
   meta: "Qui est bien représenté dans cette réponse, et qui ne l’est pas ? Qu’est-ce qui m’a fait remarquer (ou ne pas remarquer) le biais ?" },
 { id: "c6b", f: "f6", t: "Ils ne perçoivent pas les risques de désinformation, d’hypertrucages ou de contenus nuisibles",
   ex: "« J’ai partagé l’image, elle avait l’air vraie. »",
   map: { 1: ["CG4.1.2.1"], 2: ["CG4.2.2.3", "CG4.2.2.2"], 3: ["CG4.3.1.2", "CG4.3.2.2"] },
   meta: "Comment aurais-je pu savoir que ce contenu était faux ou fabriqué ? Qu’aurais-je dû vérifier avant de le partager ?" },
 { id: "c6c", f: "f6", t: "Ils ne se sentent pas concernés par l’impact de l’IA sur la société et sur leur avenir",
   ex: "« Ça ne me concerne pas, je ne vais pas travailler dans l’informatique. »",
   map: { 1: ["CG4.1.2.3", "CG4.1.1.3"], 2: ["CG4.2.1.2"], 3: ["CG4.3.1.1", "CG4.3.1.3"] },
   meta: "En quoi l’IA touche-t-elle déjà ma vie et celle de mon entourage ? Quelle position est-ce que je prends, et pourquoi ?" },

 /* --- f7 · Aller plus loin --- */
 { id: "c7a", f: "f7", t: "Ils souhaitent construire un petit outil ou un projet avec l’IA",
   ex: "« Je voudrais faire mon propre chatbot. »",
   map: { 1: ["CG4.1.4.2"], 2: ["CG4.2.3.2", "CG4.2.4.2"], 3: ["CG4.3.3.1", "CG4.3.3.2"] },
   meta: "Quel problème précis veux-je résoudre, et pour qui ? Comment saurai-je que mon outil fonctionne et qu’il ne nuit pas ?" },
 { id: "c7b", f: "f7", t: "Ils souhaitent évaluer ou auditer un outil d’IA (fiabilité, éthique)",
   ex: "« Est-ce que cet outil est fiable ? On pourrait le tester. »",
   map: { 1: ["CG4.1.4.1", "CG4.1.2.2"], 2: ["CG4.2.2.3", "CG4.2.3.3"], 3: ["CG4.3.2.2", "CG4.3.2.1", "CG4.3.4.1"] },
   meta: "Selon quels critères est-ce que j’évalue cet outil ? Qu’est-ce que mon évaluation m’apprend sur ses concepteurs et sur mes propres critères ?" }
];

/* Étape 3 : où en sont les élèves ? */
const LEVEL_Q = [
 { l: 1, t: "Ils découvrent le sujet", s: "Il n’a jamais été travaillé en classe, ou seulement en passant." },
 { l: 2, t: "Ils savent, mais ne le font pas", s: "L’écart se situe entre ce qu’ils savent et ce qu’ils font." },
 { l: 3, t: "Ils le font déjà bien", s: "On peut leur demander d’analyser, d’auditer, de concevoir ou de défendre une position." },
 { l: 0, t: "Je ne sais pas", s: "On part du niveau 1 « Comprendre » et on vous montre les trois niveaux." }
];

/* Étape 4 : où se joue la pratique ? (lien avec la démarche à deux voies) */
const VOIES = {
  a: { t: "À la maison, dans les travaux où l’IA est possible",
       s: "Devoirs, projets, recherches faits hors de votre surveillance.",
       lieu: "travaux faits hors surveillance, avec IA possible (voie 2)",
       conseil: "Travaillez la pratique dans une activité de voie 2 : cadrez l’usage de l’IA, demandez que l’élève le déclare, qu’il garde une trace de ses échanges et qu’il fasse un court retour réflexif." },
  b: { t: "En classe ou en contrôle, sans IA",
       s: "Ce que l’élève sait faire seul, devant vous.",
       lieu: "travaux faits en classe ou en contrôle, sans IA (voie 1)",
       conseil: "Vérifiez la pratique en voie 1 : un contrôle sans IA montre ce que l’élève maîtrise vraiment. C’est lui qui certifie ; la compétence visée se travaille avant, en voie 2." },
  c: { t: "Un peu partout, ou je ne sais pas",
       s: "On propose les deux : un travail encadré, puis une vérification.",
       lieu: "à la fois hors surveillance et en classe",
       conseil: "Combinez les deux voies : un travail de voie 2 où l’usage de l’IA est cadré et déclaré, puis un contrôle de voie 1 qui vérifie ce que l’élève a réellement acquis." }
};

/* ===== Outil 1 : définition de l’activité de voie 2 (après le ciblage de la compétence) ===== */

/* Nature de l’activité (écran « Activité ») */
const NATURES = [
  "Produire un écrit avec l’IA comme aide",
  "Analyser et corriger une réponse de l’IA",
  "Comparer des outils ou des sources",
  "Mener une recherche documentaire",
  "Débat ou étude de cas",
  "Projet : créer, tester, améliorer",
  "Autre"
];

/* Cadres d’usage de l’IA proposés (cliquer ajoute la phrase au champ) */
const USAGES = [
  "L’IA est interdite pour la production finale ; elle est permise pour s’informer.",
  "L’IA est permise pour reformuler ou corriger, pas pour produire le contenu.",
  "L’IA est permise librement, à condition de déclarer où et comment elle a servi.",
  "L’élève doit d’abord produire seul une première version, puis peut la confronter à l’IA."
];

/* Objectifs : propositions de départ (l’enseignant coche, retire ou ajoute les siens).
   Cognitifs : repris du référentiel (colonne « ce que l’élève doit pouvoir faire » du bloc ciblé). */
const META_GEN = [
  "Expliquer ce que j’ai fait moi-même et ce que l’IA a fait.",
  "Dire ce que j’ai vérifié dans la réponse de l’IA, et comment.",
  "Identifier ce que ce travail m’a appris, que je n’aurais pas appris en le déléguant."
];
const ETHIQUES = [
  { t: "Déclarer où et comment l’IA a été utilisée.", fam: ["f2"] },
  { t: "Protéger les données personnelles (les siennes et celles des autres).", fam: ["f3"] },
  { t: "Respecter le droit d’auteur et citer ses sources.", fam: ["f3"] },
  { t: "Ne pas déléguer à l’IA son jugement ni sa décision.", fam: ["f2", "f1"] },
  { t: "Repérer et signaler un biais ou un contenu trompeur.", fam: ["f1", "f6"] },
  { t: "Assumer la responsabilité de ce que l’on remet.", fam: ["f2", "f1", "f5"] }
];

/* Évaluation de la voie 2 */
const EVAL_MODES = {
  globale: { t: "Une note globale", s: "Une seule note pour l’ensemble de l’activité." },
  ponderee: { t: "Plusieurs notes pondérées", s: "Plusieurs critères, chacun avec son poids. Le total doit faire 100 %." }
};
