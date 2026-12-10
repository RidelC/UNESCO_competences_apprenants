(function(){
"use strict";
var app = document.getElementById("app");
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function norm(s){return String(s).normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();}
var byId = {}, cgIdx = {};
BLOCKS.forEach(function(b){ byId[b.id]=b; b.cg.forEach(function(c){ cgIdx[c.c]={b:b,c:c}; }); });
function slot(a,l){ return BLOCKS.filter(function(b){return b.aspect===a && b.level===l;})[0]; }
var ASP_ORDER = ["humain","ethique","technique","conception"];
function aChip(b){ var a=ASPECTS[b.aspect]; return '<span class="chip a-'+b.aspect+'"><span aria-hidden="true">'+a.sym+'</span>'+esc(a.n)+'</span>'; }
function lChip(l){ return '<span class="chip lvl">Niveau '+l+' · '+LEVELS[l].n+'</span>'; }
function famOf(id){ return FAMILIES.filter(function(f){return f.id===id;})[0]; }
function causeOf(id){ return CAUSES.filter(function(c){return c.id===id;})[0]; }

/* ---------- Cartographie ---------- */
var query = "";
function matrixHTML(){
  var h = '<div class="matrix" role="group" aria-label="Matrice des douze blocs de compétences : quatre aspects en lignes, trois niveaux en colonnes"><div class="mh" aria-hidden="true"></div>';
  [1,2,3].forEach(function(l){ h += '<div class="mh"><strong><a href="#/carte/niveau/'+l+'">'+LEVELS[l].n+'</a></strong>'+esc(LEVELS[l].d)+'</div>'; });
  ASP_ORDER.forEach(function(k){
    var a = ASPECTS[k];
    h += '<div class="ma a-'+k+'"><strong><span aria-hidden="true">'+a.sym+'</span> '+esc(a.n)+'</strong><span class="d">'+esc(a.d)+'</span></div>';
    [1,2,3].forEach(function(l){
      var b = slot(k,l);
      h += '<a class="mc a-'+k+'" href="#/bloc/'+b.id+'"><span class="lv">Niveau '+l+' · '+LEVELS[l].n+'</span><b>'+esc(b.name)+'</b><span class="q">'+esc(b.quick)+'</span><span class="meta">'+b.cg.length+' compétences · '+esc(b.pages)+'</span></a>';
    });
  });
  return h + '</div>';
}
function levelHTML(l){
  var h = '<div class="note" style="margin-bottom:14px"><strong>Niveau '+l+' · '+LEVELS[l].n+'.</strong> '+esc(LEVELS[l].note)+'</div><div class="blocklist">';
  ASP_ORDER.forEach(function(k){
    var b = slot(k,l);
    h += '<article class="card bcard a-'+k+'"><header>'+aChip(b)+'<span class="muted" style="font-size:.85rem">'+esc(b.id)+' · '+esc(b.pages)+'</span></header>'
      + '<h3><a href="#/bloc/'+b.id+'" style="color:inherit">'+esc(b.name)+'</a></h3>'
      + '<p style="margin:.2rem 0 .4rem" class="muted">'+esc(b.quick)+'</p>'
      + '<ul class="cgl">'+b.cg.map(function(c){return '<li><span class="code">'+c.c+'</span><span>'+esc(c.t)+'</span></li>';}).join('')+'</ul>'
      + '<details><summary>Méthodes recommandées et environnements</summary><div class="in"><div class="mlist">'
      + b.methodes.map(function(m){return '<div class="it"><b>'+esc(m.t)+'</b><p>'+esc(m.d)+'</p></div>';}).join('')
      + '</div><p style="margin:.8rem 0 .2rem"><strong>Environnements d’apprentissage</strong></p><ul>'+b.env.map(function(e){return '<li>'+esc(e)+'</li>';}).join('')+'</ul></div></details>'
      + '<a class="btn small" href="#/bloc/'+b.id+'">Ouvrir la fiche</a></article>';
  });
  return h + '</div>';
}
function searchHTML(q){
  var words = norm(q).split(/\s+/).filter(Boolean);
  if(!words.length) return "";
  var res = [];
  BLOCKS.forEach(function(b){
    var parts = {
      "intitulé": b.name+" "+b.alt+" "+b.quick,
      "ce que l’élève doit pouvoir faire": b.attendu.join(" "),
      "compétences": b.cg.map(function(c){return c.c+" "+c.t+" "+c.d;}).join(" "),
      "méthodes": b.methodes.map(function(m){return m.t+" "+m.d;}).join(" "),
      "environnements": b.env.join(" ")
    };
    var all = norm(Object.keys(parts).map(function(k){return parts[k];}).join(" "));
    var ok = words.every(function(w){return all.indexOf(w)>=0;});
    if(!ok) return;
    var where = Object.keys(parts).filter(function(k){ var n=norm(parts[k]); return words.some(function(w){return n.indexOf(w)>=0;}); });
    var cgs = b.cg.filter(function(c){ var n=norm(c.c+" "+c.t+" "+c.d); return words.some(function(w){return n.indexOf(w)>=0;}); });
    res.push({b:b, where:where, cgs:cgs});
  });
  if(!res.length) return '<p class="muted">Aucun bloc ne contient tous ces mots. Essayez un seul mot (« données », « biais », « responsabilité »…).</p>';
  return '<p class="muted">'+res.length+' bloc'+(res.length>1?'s':'')+' trouvé'+(res.length>1?'s':'')+'.</p><div class="blocklist">'+res.map(function(r){
    var b=r.b;
    return '<article class="card bcard a-'+b.aspect+'"><header>'+aChip(b)+lChip(b.level)+'</header><h3><a href="#/bloc/'+b.id+'" style="color:inherit">'+esc(b.name)+'</a></h3>'
      +'<p class="muted" style="margin:.2rem 0">Trouvé dans : '+esc(r.where.join(", "))+'.</p>'
      +(r.cgs.length?'<ul class="cgl">'+r.cgs.map(function(c){return '<li><span class="code">'+c.c+'</span><span>'+esc(c.t)+'</span></li>';}).join('')+'</ul>':'')
      +'<a class="btn small" href="#/bloc/'+b.id+'">Ouvrir la fiche</a></article>';
  }).join('')+'</div>';
}
function viewCarte(sub){
  var cur = (sub==="1"||sub==="2"||sub==="3") ? sub : "m";
  var tabs = '<nav class="tabs" aria-label="Vues de la cartographie"><a href="#/carte"'+(cur==="m"?' aria-current="page"':'')+'>Matrice (tableau 1)</a>'
    + [1,2,3].map(function(l){return '<a href="#/carte/niveau/'+l+'"'+(cur===String(l)?' aria-current="page"':'')+'>Niveau '+l+' · '+LEVELS[l].n+' (tableau '+(l+1)+')</a>';}).join('')+'</nav>';
  var body = cur==="m" ? matrixHTML() : levelHTML(+cur);
  var intro = cur==="m"
    ? '<h1 id="h" tabindex="-1">Les 12 blocs de compétences en IA des apprenants</h1><p class="lead">Quatre aspects (lignes) et trois niveaux de progression (colonnes). Chaque case ouvre une fiche qui reprend les quatre colonnes des tableaux du référentiel : ce que l’élève doit pouvoir faire, les objectifs du programme, les méthodes recommandées et les environnements d’apprentissage.</p>'
    : '<h1 id="h" tabindex="-1">Niveau '+cur+' · '+LEVELS[+cur].n+'</h1><p class="lead">'+esc(LEVELS[+cur].d)+'</p>';
  app.innerHTML = intro
    + '<div class="note" style="margin-bottom:16px">Vous cherchez la compétence qui répond à une pratique précise de vos élèves ? <a href="#/parcours"><strong>Lancez le parcours guidé</strong></a> : il part de ce que font vos élèves.</div>'
    + tabs
    + '<div class="search"><label for="q">Chercher dans le référentiel</label><input id="q" type="search" placeholder="par exemple : données personnelles, biais, responsabilité" value="'+esc(query)+'" autocomplete="off"></div>'
    + '<div id="results" aria-live="polite"></div><div id="cbody">'+body+'</div>';
  var q = document.getElementById("q"), r = document.getElementById("results"), b = document.getElementById("cbody");
  function upd(){ query=q.value; var h = searchHTML(query); r.innerHTML=h; b.hidden = !!h; }
  q.addEventListener("input", upd); upd();
}

/* ---------- Fiche d’un bloc ---------- */
function viewBloc(id){
  var b = byId[id];
  if(!b){ app.innerHTML='<h1 id="h" tabindex="-1">Bloc introuvable</h1><p><a href="#/carte">Retour à la cartographie</a></p>'; return; }
  var same = BLOCKS.filter(function(x){return x.level===b.level;});
  var i = same.indexOf(b), prev = same[i-1], next = same[i+1];
  var related = CAUSES.filter(function(c){ return (c.map[b.level]||[]).some(function(code){return cgIdx[code] && cgIdx[code].b===b;}); });
  var h = '<p class="crumbs"><a href="#/carte">Cartographie</a> › <a href="#/carte/niveau/'+b.level+'">Niveau '+b.level+' · '+LEVELS[b.level].n+'</a> › '+esc(b.name)+'</p>'
   + '<div class="fhead a-'+b.aspect+'"><div class="row">'+aChip(b)+lChip(b.level)+'<span class="muted" style="font-size:.85rem">Bloc '+esc(b.id)+' · '+esc(b.pages)+'</span></div>'
   + '<h1 id="h" tabindex="-1">'+esc(b.name)+'</h1>'
   + (b.alt?'<div class="muted" style="font-size:.9rem">Intitulé dans le chapitre 4 : « '+esc(b.alt)+' »</div>':'')
   + '<p class="quick"><small>Lecture rapide (reformulation)</small>'+esc(b.quick)+'</p></div>';
  h += '<h2 style="font-size:1rem" class="muted">Même aspect, trois niveaux</h2><div class="prog a-'+b.aspect+'">'+[1,2,3].map(function(l){var s=slot(b.aspect,l);return '<a href="#/bloc/'+s.id+'"'+(s===b?' aria-current="true"':'')+'><small>Niveau '+l+' · '+LEVELS[l].n+'</small><b>'+esc(s.name)+'</b></a>';}).join('')+'</div>';
  h += '<div class="row" style="justify-content:flex-end;margin-bottom:4px"><button class="btn ghost small" data-act="toggle">Tout replier / déplier</button></div>';
  h += '<details open class="a-'+b.aspect+'"><summary>Colonne 1 · Compétences des apprenants : ce que l’élève doit pouvoir faire</summary><div class="in"><ul>'+b.attendu.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul></div></details>';
  h += '<details open class="a-'+b.aspect+'"><summary>Colonne 2 · Objectifs du programme : ce que l’enseignement devrait viser ('+b.cg.length+' compétences)</summary><div class="in"><div class="cgbig">'
     + b.cg.map(function(c){return '<div class="it"><span class="code">'+c.c+'</span><b style="margin-top:4px">'+esc(c.t)+'</b><p>'+esc(c.d)+'</p></div>';}).join('')+'</div></div></details>';
  h += '<details open class="a-'+b.aspect+'"><summary>Colonne 3 · Méthodes pédagogiques recommandées</summary><div class="in"><div class="mlist">'
     + b.methodes.map(function(m){return '<div class="it"><b>'+esc(m.t)+'</b><p>'+esc(m.d)+'</p></div>';}).join('')+'</div></div></details>';
  h += '<details open class="a-'+b.aspect+'"><summary>Colonne 4 · Environnements d’apprentissage</summary><div class="in"><ul>'+b.env.map(function(e){return '<li>'+esc(e)+'</li>';}).join('')+'</ul></div></details>';
  if(related.length){
    h += '<details open><summary>Pratiques d’élèves que ce bloc permet de travailler</summary><div class="in"><p class="muted" style="margin-top:0">Liens vers le parcours guidé (association proposée par cet outil, hors référentiel).</p><div class="also">'
      + related.map(function(c){return '<a href="#/parcours/'+c.f+'/'+c.id+'/'+b.level+'">'+esc(c.t)+'<br><small>'+esc(famOf(c.f).t)+'</small></a>';}).join('')+'</div></div></details>';
  }
  h += '<div class="pn">'+(prev?'<a class="btn ghost small" href="#/bloc/'+prev.id+'">← '+esc(prev.name)+'</a>':'<span></span>')+(next?'<a class="btn ghost small" href="#/bloc/'+next.id+'">'+esc(next.name)+' →</a>':'<span></span>')+'</div>';
  app.innerHTML = h;
}

/* ---------- Parcours guidé : cibler (1-4) puis définir (5-7) ---------- */
var STEP_NAMES = ["Pratique observée","Précision","Niveau des élèves","Compétence","Activité","Objectifs","Évaluation"];
var NSTEPS = STEP_NAMES.length;
var mode = "simple";
try{ var sm = localStorage.getItem("unesco-mode"); if(sm==="expert") mode = "expert"; }catch(_){}
function applyMode(){ document.body.setAttribute("data-mode", mode); }

/* --- État de l’activité (mémoire + brouillon dans le navigateur) --- */
var KEY = "unesco-activite-v1";
function blank(){ return { f:"", c:"", lv:"", titre:"", classe:"", nature:"", fait:"", usageIA:"", trace:"", reflexif:"", duree:"",
  obj:{cog:[],meta:[],eth:[]}, custom:{cog:[],meta:[],eth:[]}, ev:{mode:"globale", crit:[], note:""}, touched:false }; }
var S = blank();
try{ var raw = localStorage.getItem(KEY); if(raw){ var o = JSON.parse(raw); if(o && o.ev && o.obj) S = o; } }catch(_){}
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(_){} }

function stepsHTML(n){
  var phase = n<=4 ? "Cibler la compétence" : "Définir l’activité de voie 2";
  return '<div class="stepbar" role="group" aria-label="Avancement du parcours">'
    + '<p class="stepno"><strong>Étape '+n+' sur '+NSTEPS+'</strong> · '+STEP_NAMES[n-1]+' <span class="muted">(' + phase + ')</span></p>'
    + '<div class="bar" aria-hidden="true"><i style="width:'+Math.round(n/NSTEPS*100)+'%"></i></div>'
    + '<ol class="steps x" aria-label="Étapes du parcours">'+STEP_NAMES.map(function(t,i){return '<li'+(i+1===n?' aria-current="step"':(i+1<n?' class="done"':''))+'>'+(i+1)+'. '+t+'</li>';}).join('')+'</ol></div>';
}
function modeBar(){
  return '<div class="modebar" role="group" aria-label="Affichage"><span class="muted">Affichage :</span>'
    + '<button type="button" data-act="mode" data-m="simple" aria-pressed="'+(mode==="simple")+'">Simple</button>'
    + '<button type="button" data-act="mode" data-m="expert" aria-pressed="'+(mode==="expert")+'">Détaillé</button></div>';
}
function levelWord(l){ return LEVELS[l].n; }
var ANGLE = {
  humain: "le jugement et la responsabilité de l’élève",
  ethique: "les règles, les risques et les bons réflexes",
  technique: "la compréhension de l’outil et de son fonctionnement",
  conception: "la question « faut-il vraiment utiliser l’IA ici ? » et la conception"
};
function mkItem(code, kind){ var x = cgIdx[code]; return x ? {b:x.b, c:x.c, kind:kind||"voisine"} : null; }
function picks(cause, level){
  var codes = cause.map[level], main = mkItem(codes[0], "main"), seen = {}; seen[codes[0]] = 1;
  var others = [];
  codes.slice(1).forEach(function(k){ if(!seen[k]){ seen[k]=1; var it = mkItem(k); if(it) others.push(it); } });
  [level+1, level-1, level+2, level-2].forEach(function(l){
    if(others.length>=2 || !cause.map[l]) return;
    var k = cause.map[l][0]; if(seen[k]) return; seen[k]=1;
    var it = mkItem(k, "niveau"); it.lvl = l; others.push(it);
  });
  return { main: main, others: others.slice(0,2) };
}
function whyMain(cause, main){
  return 'C’est la compétence la plus directe pour « '+cause.t.charAt(0).toLowerCase()+cause.t.slice(1)+' » : elle travaille '+ANGLE[main.b.aspect]+'.';
}
function whyOther(o, main){
  if(o.kind==="niveau") return 'Même pratique au niveau '+o.lvl+' · '+levelWord(o.lvl)+(o.lvl>main.b.level?' : pour prolonger quand le niveau visé sera acquis.':' : pour consolider les bases si besoin.');
  if(o.b.aspect===main.b.aspect) return 'Même angle ('+ASPECTS[o.b.aspect].s.toLowerCase()+'), pour aller plus loin sur le même point.';
  return 'Autre angle sur la même pratique : '+ANGLE[o.b.aspect]+'.';
}
function crumbs(fam, cause){
  var h = '<p class="crumbs"><a href="#/parcours">Parcours guidé</a>';
  if(fam) h += ' › <a href="#/parcours/'+fam.id+'">'+esc(fam.t)+'</a>';
  if(cause) h += ' › <a href="#/parcours/'+fam.id+'/'+cause.id+'">'+esc(cause.t)+'</a>';
  return h + '</p>';
}
function choiceHTML(href, title, sub, ex){
  return '<a class="choice" href="'+href+'"><b>'+esc(title)+'</b>'+(sub?'<span>'+esc(sub)+'</span>':'')+(ex?'<em class="ex">'+esc(ex)+'</em>':'')+'</a>';
}

/* --- Contexte courant (compétence ciblée) --- */
function ctx(){
  var cause = causeOf(S.c);
  if(!cause || !/^[1-3]$/.test(String(S.lv))) return null;
  var level = +S.lv, pk = picks(cause, level);
  return { cause:cause, fam:famOf(cause.f), level:level, pk:pk, main:pk.main, b:pk.main.b };
}
function needCtx(){ var x = ctx(); if(!x){ go("#/parcours"); return null; } return x; }
function chosenLine(x){
  return '<div class="recap"><span class="chip">Pratique : '+esc(x.cause.t)+'</span><span class="chip">'+esc(x.b.id)+' '+esc(x.b.name)+' · '+x.main.c.c+'</span><span class="chip">Niveau '+x.level+' · '+levelWord(x.level)+'</span></div>';
}
function pn(prev, nextHref, nextLabel){
  return '<div class="pn"><a class="btn ghost small" href="'+prev+'">← Retour</a><a class="btn" href="'+nextHref+'">'+nextLabel+'</a></div>';
}

/* --- Objectifs : suggestions --- */
function suggestions(x){
  var eth = ETHIQUES.filter(function(e){return e.fam.indexOf(x.cause.f)>=0;}).map(function(e){return e.t;});
  ETHIQUES.forEach(function(e){ if(eth.indexOf(e.t)<0) eth.push(e.t); });
  var meta = [x.cause.meta]; META_GEN.forEach(function(m){ meta.push(m); });
  return { cog: x.b.attendu.slice(), meta: meta, eth: eth,
    pre: { cog: [x.b.attendu[0]], meta: [x.cause.meta], eth: ETHIQUES.filter(function(e){return e.fam.indexOf(x.cause.f)>=0;}).slice(0,2).map(function(e){return e.t;}) } };
}
function ensureObjectives(x){
  var key = x.cause.id+"/"+x.level;
  if(S.objKey!==key){
    var s = suggestions(x);
    S.obj = { cog:s.pre.cog.slice(), meta:s.pre.meta.slice(), eth:s.pre.eth.slice() };
    S.custom = {cog:[],meta:[],eth:[]};
    S.ev.crit = []; S.objKey = key;
    if(!S.reflexif) S.reflexif = x.cause.meta;
    save();
  }
}
function objGroup(k, titre, aide, list){
  var all = list.concat(S.custom[k].filter(function(t){return list.indexOf(t)<0;}));
  return '<fieldset class="objg"><legend>'+esc(titre)+'</legend><p class="muted" style="margin:0 0 6px">'+esc(aide)+'</p>'
    + all.map(function(t,i){ var id = "o-"+k+"-"+i;
      return '<label class="chk" for="'+id+'"><input type="checkbox" id="'+id+'" data-obj="'+k+'" value="'+esc(t)+'"'+(S.obj[k].indexOf(t)>=0?' checked':'')+'><span>'+esc(t)+'</span></label>'; }).join('')
    + '<div class="addrow"><label class="sr" for="add-'+k+'" style="position:absolute;left:-999px">Ajouter un objectif</label><input type="text" id="add-'+k+'" placeholder="Ajouter un objectif à moi…" data-add="'+k+'"><button type="button" class="btn ghost small" data-act="add" data-k="'+k+'">Ajouter</button></div></fieldset>';
}

/* --- Évaluation --- */
function defaultCrit(){
  var parts = [["Objectifs cognitifs", S.obj.cog.length, 50], ["Objectifs métacognitifs", S.obj.meta.length, 30], ["Objectifs éthiques", S.obj.eth.length, 20]].filter(function(p){return p[1]>0;});
  var tot = parts.reduce(function(a,p){return a+p[2];},0) || 1, out = [], acc = 0;
  parts.forEach(function(p,i){ var w = (i===parts.length-1) ? 100-acc : Math.round(p[2]/tot*100); acc += w; out.push({nom:p[0], poids:w}); });
  return out.length ? out : [{nom:"Critère 1", poids:100}];
}
function critTotal(){ return S.ev.crit.reduce(function(a,c){ return a + (parseFloat(c.poids)||0); }, 0); }
function critRows(){
  return S.ev.crit.map(function(c,i){
    return '<div class="crit"><label class="sr" style="position:absolute;left:-999px" for="cn'+i+'">Nom du critère '+(i+1)+'</label><input type="text" id="cn'+i+'" data-crit="nom" data-i="'+i+'" value="'+esc(c.nom)+'">'
      + '<label class="sr" style="position:absolute;left:-999px" for="cp'+i+'">Poids du critère '+(i+1)+' en pourcent</label><input type="number" id="cp'+i+'" min="0" max="100" step="5" data-crit="poids" data-i="'+i+'" value="'+esc(c.poids)+'"><span>%</span>'
      + '<button type="button" class="btn ghost small" data-act="delcrit" data-i="'+i+'" aria-label="Retirer le critère '+(i+1)+'">✕</button></div>';
  }).join('');
}
function totalMsg(){
  var t = critTotal(), ok = Math.abs(t-100)<0.01;
  return '<p class="total '+(ok?'ok':'ko')+'" id="tot" role="status">Total : '+(Math.round(t*10)/10)+' %'+(ok?' ✔':' · il doit faire 100 %')+'</p>';
}

/* --- Données exportées / résumé --- */
function buildData(x){
  var ac = [], n = 0;
  [["cog","cognitif"],["meta","métacognitif"],["eth","éthique"]].forEach(function(p){ S.obj[p[0]].forEach(function(t){ n++; ac.push({id:"a"+n, text:t, type:p[1]}); }); });
  return {
    outil: "competences-ia", ver: 1,
    competence: { cg: x.main.c.c, bloc: x.b.id, bloc_nom: x.b.name, aspect: ASPECTS[x.b.aspect].n, niveau: x.level, niveau_nom: levelWord(x.level),
      intitule: x.main.c.t, voisines: x.pk.others.map(function(o){return {cg:o.c.c, intitule:o.c.t};}),
      pratique: x.fam.t+" → "+x.cause.t },
    v2: { titre:S.titre, classe:S.classe, cg:x.main.c.c, pratique:x.cause.t, nature:S.nature, fait:S.fait, usageIA:S.usageIA, trace:S.trace, reflexif:S.reflexif, duree:S.duree },
    objectifs: { cognitifs:S.obj.cog.slice(), metacognitifs:S.obj.meta.slice(), ethiques:S.obj.eth.slice() },
    acquis: ac,
    evaluation: { mode:S.ev.mode, criteres: S.ev.mode==="ponderee" ? S.ev.crit.map(function(c){return {nom:c.nom, poids:parseFloat(c.poids)||0};}) : [], note:S.ev.note }
  };
}
function ficheTexte(x){
  var d = buildData(x), L = function(a){ return a.length ? a.map(function(t){return "  - "+t;}).join("\n") : "  (aucun)"; };
  return "FICHE ACTIVITÉ · voie 2\n\n"
   + "Pratique observée chez les élèves :\n  " + d.competence.pratique + "\n\n"
   + "Compétence UNESCO ciblée :\n  " + x.b.id + " " + x.b.name + " (" + ASPECTS[x.b.aspect].n + ", niveau " + x.level + " · " + levelWord(x.level) + ")\n  " + x.main.c.c + " : " + x.main.c.t + "\n"
   + (x.pk.others.length ? "Compétences voisines à considérer :\n" + x.pk.others.map(function(o){return "  - " + o.c.c + " : " + o.c.t;}).join("\n") + "\n" : "") + "\n"
   + "Activité : " + (S.titre||"(sans titre)") + (S.nature?" · "+S.nature:"") + "\n"
   + (S.classe?"Classe : "+S.classe+"\n":"") + (S.duree?"Durée : "+S.duree+"\n":"")
   + "Ce que font les élèves :\n  " + (S.fait||"…") + "\n"
   + "Cadre d’usage de l’IA :\n  " + (S.usageIA||"…") + "\n"
   + "Trace demandée :\n  " + (S.trace||"…") + "\n"
   + "Retour réflexif :\n  " + (S.reflexif||"…") + "\n\n"
   + "Objectifs cognitifs :\n" + L(S.obj.cog) + "\nObjectifs métacognitifs :\n" + L(S.obj.meta) + "\nObjectifs éthiques :\n" + L(S.obj.eth) + "\n\n"
   + "Évaluation : " + EVAL_MODES[S.ev.mode].t + "\n"
   + (S.ev.mode==="ponderee" ? S.ev.crit.map(function(c){return "  - "+c.nom+" : "+c.poids+" %";}).join("\n")+"\n" : (S.ev.note ? "  "+S.ev.note+"\n" : ""));
}
function ficheHTML(x){
  var d = buildData(x);
  function ul(a){ return a.length ? '<ul>'+a.map(function(t){return '<li>'+esc(t)+'</li>';}).join('')+'</ul>' : '<p class="muted">Aucun.</p>'; }
  function row(k,v){ return v ? '<p><strong>'+k+' :</strong> '+esc(v)+'</p>' : ''; }
  return '<article class="card ficheact a-'+x.b.aspect+'"><div class="row">'+aChip(x.b)+lChip(x.level)+'<span class="code">'+x.main.c.c+'</span></div>'
    + '<h2>'+esc(S.titre||"Activité sans titre")+'</h2>'
    + row("Nature", S.nature) + row("Classe", S.classe) + row("Durée", S.duree)
    + '<p class="muted">Pratique visée : '+esc(d.competence.pratique)+'<br>Compétence : '+esc(x.main.c.t)+'</p>'
    + '<h3>Ce que font les élèves</h3><p class="pre">'+esc(S.fait||"…")+'</p>'
    + '<h3>Cadre d’usage de l’IA</h3><p class="pre">'+esc(S.usageIA||"…")+'</p>'
    + '<h3>Trace demandée</h3><p class="pre">'+esc(S.trace||"…")+'</p>'
    + '<h3>Retour réflexif</h3><p class="pre">'+esc(S.reflexif||"…")+'</p>'
    + '<div class="three"><div><h3>Objectifs cognitifs</h3>'+ul(S.obj.cog)+'</div><div><h3>Objectifs métacognitifs</h3>'+ul(S.obj.meta)+'</div><div><h3>Objectifs éthiques</h3>'+ul(S.obj.eth)+'</div></div>'
    + '<h3>Évaluation · '+esc(EVAL_MODES[S.ev.mode].t)+'</h3>'
    + (S.ev.mode==="ponderee" ? '<ul>'+S.ev.crit.map(function(c){return '<li>'+esc(c.nom)+' : <strong>'+esc(c.poids)+' %</strong></li>';}).join('')+'</ul>' : (S.ev.note?'<p class="pre">'+esc(S.ev.note)+'</p>':''))
    + '</article>';
}

/* --- Vues --- */
function viewParcours(parts){
  var fId = parts[0], cId = parts[1], lv = parts[2];
  var fam = fId && famOf(fId), cause = cId && causeOf(cId);
  if(fId && !fam){ go("#/parcours"); return; }
  if(cId && (!cause || cause.f!==fId)){ go("#/parcours/"+fId); return; }
  var h = "";
  if(!fam){
    var mainF = FAMILIES.filter(function(f){return f.main;}), otherF = FAMILIES.filter(function(f){return !f.main;});
    h = '<h1 id="h" tabindex="-1">Qu’est-ce que vous voyez chez vos élèves ?</h1>'
      + '<p class="lead">Partez de ce que font vos élèves, pas du référentiel. Quelques courtes étapes vous conduisent à la compétence à travailler, puis à la définition de votre activité.</p>'
      + modeBar() + stepsHTML(1)
      + '<h2>Choisissez la situation la plus proche</h2><div class="choices big">'
      + mainF.map(function(f){return choiceHTML('#/parcours/'+f.id, f.t, f.s);}).join('')+'</div>'
      + '<details class="other"'+(mode==="expert"?' open':'')+'><summary>Une autre situation</summary><div class="in"><div class="choices">'
      + otherF.map(function(f){return choiceHTML('#/parcours/'+f.id, f.t, f.s);}).join('')+'</div></div></details>'
      + '<div class="note x" style="margin-top:18px"><strong>Pourquoi partir de la pratique ?</strong> Le référentiel compte douze blocs et une trentaine d’objectifs : difficile d’y trouver son chemin en partant de la liste. Ici, chaque pratique d’élève est reliée à une compétence par des associations proposées par cet outil (hors référentiel), que vous pouvez discuter ou contredire.</div>'
      + '<div class="row" style="margin-top:16px"><span class="muted">Vous connaissez déjà la compétence ? <a href="#/carte">Ouvrez la cartographie</a>.</span>'
      + '<label class="btn ghost small" for="openjson" style="margin-left:auto">Reprendre une activité enregistrée (.json)</label><input type="file" id="openjson" accept=".json,application/json" class="sr" style="position:absolute;left:-999px"><span class="copied" id="opm" role="status"></span></div>';
  } else if(!cause){
    h = crumbs(fam) + '<h1 id="h" tabindex="-1">Qu’est-ce qui se passe, précisément ?</h1>'
      + '<p class="lead">Pratique : <strong>'+esc(fam.t)+'</strong>. Quelle description colle le mieux à ce que vous voyez ? Les propos entre guillemets sont des exemples pour vous aider à reconnaître la situation.</p>'
      + modeBar() + stepsHTML(2)
      + '<div class="choices big">'+CAUSES.filter(function(c){return c.f===fam.id;}).map(function(c){return choiceHTML('#/parcours/'+fam.id+'/'+c.id, c.t, "", c.ex);}).join('')+'</div>'
      + '<p style="margin-top:16px"><a class="btn ghost small" href="#/parcours">← Changer de situation</a></p>';
  } else if(lv===undefined || !/^[0-3]$/.test(lv)){
    h = crumbs(fam, cause) + '<h1 id="h" tabindex="-1">Où en sont vos élèves sur ce point ?</h1>'
      + '<p class="lead">Le référentiel progresse de « Comprendre » (niveau 1, pour tous) à « Créer » (niveau 3). En cas de doute, répondez « Je ne sais pas » : on commence par Comprendre.</p>'
      + modeBar() + stepsHTML(3)
      + '<div class="choices big">'+LEVEL_Q.map(function(q){return choiceHTML('#/parcours/'+fam.id+'/'+cause.id+'/'+q.l, q.t, q.s+(q.l?'  Niveau '+q.l+' · '+LEVELS[q.l].n+'.':''));}).join('')+'</div>'
      + '<p style="margin-top:16px"><a class="btn ghost small" href="#/parcours/'+fam.id+'">← Préciser autrement</a></p>';
  } else {
    var level = +lv, unknown = (level===0); if(unknown) level = 1;
    var pk = picks(cause, level), main = pk.main, b = main.b;
    /* mémorise la compétence ciblée (sans effacer l’activité déjà saisie) */
    S.f = fam.id; S.c = cause.id; S.lv = String(level); save();
    h = crumbs(fam, cause) + '<h1 id="h" tabindex="-1">La compétence à travailler</h1>' + modeBar() + stepsHTML(4)
      + '<div class="recap"><span class="chip">Pratique : '+esc(cause.t)+'</span><span class="chip">'+(unknown?'Niveau non précisé : on part de Comprendre':'Niveau '+level+' · '+levelWord(level))+'</span></div>';
    h += '<section class="result a-'+b.aspect+'" aria-labelledby="rt"><div class="row">'+aChip(b)+lChip(level)+'<span class="code x">'+main.c.c+'</span></div>'
      + '<h2 id="rt">'+esc(b.name)+'</h2>'
      + '<p class="big">'+esc(main.c.t)+'</p>'
      + '<p class="enclair"><strong>En clair :</strong> '+esc(b.quick)+'</p>'
      + '<p class="why"><strong>Pourquoi celle-ci ?</strong> '+esc(whyMain(cause, main))+'</p>'
      + '<p class="x" style="margin:.4rem 0 .6rem">'+esc(main.c.d)+'</p>'
      + '<a class="btn small x" href="#/bloc/'+b.id+'">Ouvrir la fiche du bloc '+b.id+'</a></section>';
    h += '<div class="notice" role="note"><strong>Une suggestion, pas une prescription.</strong> Cette association est proposée par un outil non officiel, à partir de règles simples. Vous connaissez vos élèves : vous pouvez la contredire. En cas de doute, le texte du référentiel UNESCO fait foi.</div>';
    h += '<details'+(mode==="expert"?' open':'')+'><summary>Deux compétences voisines à garder en tête</summary><div class="in"><p class="muted" style="margin-top:0">Une seule compétence à la fois : elle se travaille mieux que cinq effleurées. Les voisines sont là pour ne pas les oublier.</p><div class="also">'
      + pk.others.map(function(o){return '<a href="#/bloc/'+o.b.id+'"><span class="code">'+o.c.c+'</span> <strong>'+esc(o.b.name)+'</strong> (niveau '+o.b.level+')<br>'+esc(o.c.t)+'<br><small>'+esc(whyOther(o, main))+'</small></a>';}).join('')+'</div></div></details>';
    h += '<div class="x"><h2 style="font-size:1.05rem;margin-top:18px">Cette pratique, niveau après niveau</h2><div class="three">'+[1,2,3].map(function(l){
        var m = cgIdx[cause.map[l][0]], on = (l===level&&!unknown);
        return '<div class="card a-'+m.b.aspect+(on?' cur':'')+'"><small class="muted" style="font-weight:700;text-transform:uppercase;font-size:.75rem">Niveau '+l+' · '+levelWord(l)+'</small><p style="margin:.3rem 0"><strong>'+esc(m.b.name)+'</strong><br><span class="code">'+m.c.c+'</span></p><p class="muted" style="margin:0 0 8px;font-size:.88rem">'+esc(m.c.t)+'</p>'+(on?'<span class="muted" style="font-size:.85rem">Niveau choisi</span>':'<a class="btn ghost small" href="#/parcours/'+fam.id+'/'+cause.id+'/'+l+'">Voir ce niveau</a>')+'</div>';
      }).join('')+'</div></div>';
    h += pn('#/parcours/'+fam.id+'/'+cause.id, '#/activite', 'Cette compétence me convient : définir l’activité →');
  }
  app.innerHTML = h;
}

function viewActivite(){
  var x = needCtx(); if(!x) return;
  ensureObjectives(x);
  var b = x.b;
  var h = '<p class="crumbs"><a href="#/parcours/'+x.fam.id+'/'+x.cause.id+'/'+x.level+'">Compétence ciblée</a> › Activité</p>'
    + '<h1 id="h" tabindex="-1">Votre activité de voie 2</h1>'
    + '<p class="lead">C’est le travail où l’IA est possible, hors surveillance. Décrivez-le simplement ; vous pourrez tout modifier.</p>'
    + modeBar() + stepsHTML(5) + chosenLine(x)
    + '<div class="fld"><label for="f-titre">Titre de l’activité</label><input type="text" id="f-titre" data-f="titre" value="'+esc(S.titre)+'" placeholder="par exemple : Corriger un devoir produit par une IA"></div>'
    + '<div class="fld"><span class="lab" id="nat-l">Nature de l’activité</span><div class="pills" role="radiogroup" aria-labelledby="nat-l">'
    + NATURES.map(function(n){ return '<button type="button" class="pill" role="radio" aria-checked="'+(S.nature===n)+'" data-act="nature" data-v="'+esc(n)+'">'+esc(n)+'</button>'; }).join('')+'</div></div>'
    + '<details class="insp"'+(S.fait?'':' open')+'><summary>S’inspirer des pistes du référentiel pour ce bloc</summary><div class="in"><div class="mlist a-'+b.aspect+'">'
    + b.methodes.map(function(m,i){ return '<div class="it"><b>'+esc(m.t)+'</b><p>'+esc(m.d)+'</p><button type="button" class="btn ghost small" data-act="inspire" data-i="'+i+'">Partir de cette piste</button></div>'; }).join('')+'</div></div></details>'
    + '<div class="fld"><label for="f-fait">Ce que font les élèves</label><textarea id="f-fait" data-f="fait" rows="4" placeholder="Les étapes de l’activité, dans l’ordre.">'+esc(S.fait)+'</textarea></div>'
    + '<div class="fld"><label for="f-usageIA">Cadre d’usage de l’IA</label><div class="pills small">'
    + USAGES.map(function(u,i){ return '<button type="button" class="pill" data-act="usage" data-i="'+i+'">'+esc(u)+'</button>'; }).join('')+'</div>'
    + '<textarea id="f-usageIA" data-f="usageIA" rows="2" placeholder="Ce qui est permis, interdit, à déclarer.">'+esc(S.usageIA)+'</textarea></div>'
    + '<div class="fld"><label for="f-trace">Trace demandée</label><textarea id="f-trace" data-f="trace" rows="2" placeholder="Historique des échanges, captures, journal de bord…">'+esc(S.trace)+'</textarea></div>'
    + '<div class="fld"><label for="f-reflexif">Retour réflexif demandé à l’élève</label><textarea id="f-reflexif" data-f="reflexif" rows="2">'+esc(S.reflexif)+'</textarea><p class="muted" style="margin:.2rem 0 0">Proposition de départ : la question métacognitive liée à la pratique (hors référentiel).</p></div>'
    + '<div class="two"><div class="fld"><label for="f-classe">Classe</label><input type="text" id="f-classe" data-f="classe" value="'+esc(S.classe)+'"></div><div class="fld"><label for="f-duree">Durée</label><input type="text" id="f-duree" data-f="duree" value="'+esc(S.duree)+'" placeholder="par exemple : 2 séances"></div></div>'
    + pn('#/parcours/'+x.fam.id+'/'+x.cause.id+'/'+x.level, '#/objectifs', 'Suite : les objectifs →');
  app.innerHTML = h;
}

function viewObjectifs(){
  var x = needCtx(); if(!x) return;
  ensureObjectives(x);
  var s = suggestions(x);
  var h = '<p class="crumbs"><a href="#/activite">Activité</a> › Objectifs</p>'
    + '<h1 id="h" tabindex="-1">Que doit-on viser avec cette activité ?</h1>'
    + '<p class="lead">Cochez ce qui compte pour vous, retirez le reste, ajoutez les vôtres. Les propositions cognitives viennent du référentiel (bloc '+esc(x.b.id)+') ; les autres sont des propositions de cet outil.</p>'
    + modeBar() + stepsHTML(6) + chosenLine(x)
    + objGroup("cog", "Objectifs cognitifs", "Ce que l’élève doit comprendre ou savoir faire.", s.cog)
    + objGroup("meta", "Objectifs métacognitifs", "Ce que l’élève doit pouvoir dire de sa propre démarche.", s.meta)
    + objGroup("eth", "Objectifs éthiques", "Les bons réflexes et les responsabilités à tenir.", s.eth)
    + pn('#/activite', '#/evaluation', 'Suite : l’évaluation →');
  app.innerHTML = h;
}

function viewEvaluation(){
  var x = needCtx(); if(!x) return;
  ensureObjectives(x);
  if(S.ev.mode==="ponderee" && !S.ev.crit.length) S.ev.crit = defaultCrit();
  var h = '<p class="crumbs"><a href="#/objectifs">Objectifs</a> › Évaluation</p>'
    + '<h1 id="h" tabindex="-1">Qu’allez-vous évaluer dans cette activité ?</h1>'
    + '<p class="lead">Le travail de voie 2 donne une note ou plusieurs. Le contrôle sans IA (voie 1) se définit dans l’outil suivant.</p>'
    + modeBar() + stepsHTML(7) + chosenLine(x)
    + '<div class="choices big" role="radiogroup" aria-label="Mode d’évaluation">'
    + Object.keys(EVAL_MODES).map(function(k){ return '<button type="button" class="choice btnchoice" role="radio" aria-checked="'+(S.ev.mode===k)+'" data-act="evmode" data-v="'+k+'"><b>'+esc(EVAL_MODES[k].t)+'</b><span>'+esc(EVAL_MODES[k].s)+'</span></button>'; }).join('')+'</div>'
    + '<div id="evbody" style="margin-top:14px">'+evBody()+'</div>'
    + pn('#/objectifs', '#/fiche', 'Terminer : voir la fiche activité →');
  app.innerHTML = h;
}
function evBody(){
  if(S.ev.mode==="ponderee"){
    return '<p class="muted" style="margin-top:0">Critères proposés d’après vos objectifs. Modifiez les noms et les poids à votre guise.</p><div id="crits">'+critRows()+'</div>'
      + '<div class="row" style="margin-top:8px"><button type="button" class="btn ghost small" data-act="addcrit">+ Ajouter un critère</button><button type="button" class="btn ghost small" data-act="resetcrit">Revenir aux critères proposés</button></div>'+totalMsg();
  }
  return '<div class="fld"><label for="f-note">Ce que la note évalue (facultatif)</label><textarea id="f-note" data-f="ev.note" rows="3" placeholder="par exemple : la qualité de la démarche autant que le résultat.">'+esc(S.ev.note)+'</textarea></div>';
}

function viewFiche(){
  var x = needCtx(); if(!x) return;
  ensureObjectives(x);
  var warn = (S.ev.mode==="ponderee" && Math.abs(critTotal()-100)>=0.01) ? '<div class="notice" role="alert"><strong>Attention :</strong> les poids ne font pas 100 % (total '+Math.round(critTotal()*10)/10+' %). <a href="#/evaluation">Corriger</a></div>' : '';
  var h = '<p class="crumbs"><a href="#/evaluation">Évaluation</a> › Fiche activité</p>'
    + '<h1 id="h" tabindex="-1">Votre fiche activité</h1>'
    + '<p class="lead">Enregistrez le fichier : vous l’importerez dans l’outil suivant (séquençage et évaluation de voie 1).</p>' + warn
    + '<div class="row noprint" style="margin-bottom:12px"><button type="button" class="btn" data-act="savejson">Enregistrer (.json)</button><button type="button" class="btn ghost" data-act="print">Imprimer / PDF</button><button type="button" class="btn ghost" data-act="copyfiche">Copier le texte</button><span class="copied" id="cp" role="status"></span></div>'
    + ficheHTML(x)
    + '<textarea id="fa" class="sr" aria-hidden="true" tabindex="-1" style="position:absolute;left:-9999px">'+esc(ficheTexte(x))+'</textarea>'
    + '<div class="note noprint" style="margin-top:14px"><strong>Et ensuite ?</strong> '+(LIENS.atelier2?'<a href="'+esc(LIENS.atelier2)+'" target="_blank" rel="noopener">Ouvrez l’outil suivant</a> et importez le fichier .json.':'Ouvrez l’outil suivant et importez le fichier .json.')+' Si vous modifiez ici votre activité plus tard, enregistrez à nouveau.</div>'
    + '<div class="row noprint" style="margin-top:14px"><a class="btn ghost small" href="#/evaluation">← Modifier</a><button type="button" class="btn ghost small" data-act="newact">Nouvelle activité</button></div>';
  app.innerHTML = h;
}

function importJSON(d){
  if(!d || d.outil!=="competences-ia" || !d.v2 || !d.competence) throw new Error("Ce fichier ne ressemble pas à une activité enregistrée par cet outil.");
  var code = d.competence.cg, hit = null;
  CAUSES.forEach(function(c){ [1,2,3].forEach(function(l){ if(!hit && cgIdx[code] && c.map[l][0]===code && String(l)===String(d.competence.niveau) && (c.f+" → "+c.t)===d.competence.pratique) hit = {c:c,l:l}; }); });
  if(!hit) CAUSES.forEach(function(c){ if(!hit && d.competence.pratique && d.competence.pratique.indexOf(c.t)>=0) hit = {c:c,l:+d.competence.niveau||1}; });
  if(!hit) throw new Error("Pratique ou compétence non reconnue dans ce fichier.");
  var n = blank(), v = d.v2;
  n.f = hit.c.f; n.c = hit.c.id; n.lv = String(hit.l); n.objKey = hit.c.id+"/"+hit.l;
  ["titre","classe","nature","fait","usageIA","trace","reflexif","duree"].forEach(function(k){ n[k] = v[k]||""; });
  var o = d.objectifs||{};
  n.obj = { cog:(o.cognitifs||[]).slice(), meta:(o.metacognitifs||[]).slice(), eth:(o.ethiques||[]).slice() };
  n.custom = { cog:n.obj.cog.slice(), meta:n.obj.meta.slice(), eth:n.obj.eth.slice() };
  var e = d.evaluation||{};
  n.ev = { mode: e.mode==="ponderee"?"ponderee":"globale", crit:(e.criteres||[]).map(function(c){return {nom:c.nom, poids:c.poids};}), note:e.note||"" };
  S = n; save();
}

/* ---------- Repères ---------- */
function viewReperes(){
  app.innerHTML = '<h1 id="h" tabindex="-1">Repères et sources</h1>'
   + '<p class="lead">Ce que contient le référentiel, comment lire ses tableaux, et ce qui relève de cet outil plutôt que de l’UNESCO.</p>'
   + '<div class="card"><h2>Comment le référentiel est construit</h2><ul>'
   + '<li><strong>Une matrice à deux dimensions</strong> (tableau 1, p. 19) : quatre aspects interdépendants et trois niveaux de progression. Leurs croisements donnent <strong>douze blocs de compétences</strong>.</li>'
   + '<li><strong>Trois niveaux</strong> à aborder de façon itérative (p. 20-21) : Comprendre, Appliquer, Créer. Ils peuvent s’organiser en spirale sur plusieurs années.</li>'
   + '<li><strong>Chaque bloc est détaillé dans les tableaux 2, 3 et 4</strong> (chapitre 4, p. 27-52) en quatre colonnes : compétences des apprenants, objectifs du programme (codes CG), méthodes pédagogiques recommandées, environnements d’apprentissage.</li>'
   + '<li><strong>Les codes CG</strong> (par exemple CG4.2.2.1) désignent un objectif du programme : chapitre 4, niveau 2, bloc 2, objectif 1.</li></ul></div>'
   + '<div class="card" style="margin-top:14px"><h2>Intitulés : tableau 1 et chapitre 4</h2><p>Quelques blocs portent un intitulé légèrement différent dans le tableau 1 et dans le chapitre 4. Ce site affiche l’intitulé du tableau 1 et rappelle celui du chapitre 4.</p><ul>'
   + BLOCKS.filter(function(b){return b.alt && b.alt!=="Embodied ethics" && b.alt!=="Ethics by design";}).map(function(b){return '<li>'+esc(b.id)+' : « '+esc(b.name)+' » / « '+esc(b.alt)+' »</li>';}).join('')+'</ul></div>'
   + '<div class="card" style="margin-top:14px"><h2>Ce qui vient de l’UNESCO, ce qui vient de cet outil</h2><dl class="gl">'
   + '<dt>Repris du référentiel</dt><dd>Les intitulés des blocs, les libellés des objectifs (CG), la liste des méthodes pédagogiques et des environnements, les références de pages. Les textes longs sont condensés sans en changer le sens.</dd>'
   + '<dt>Ajouté par cet outil</dt><dd>Les « lectures rapides » en tête de fiche, le parcours guidé en six étapes (pratiques d’élèves, exemples de propos, associations avec les compétences et raisons proposées), les questions métacognitives et le gabarit d’extrait de fiche action. Ces associations sont des propositions de travail, à discuter entre collègues.</dd>'
   + '<dt>À vérifier</dt><dd>Le parcours choisit une compétence principale par niveau, mais une même pratique peut relever de plusieurs blocs : les « compétences voisines » le signalent. Les raisons affichées sont générées à partir de règles simples, pas par une IA.</dd></dl></div>'
   + '<div class="card" style="margin-top:14px"><h2>Sources</h2><ul><li>UNESCO, <em>Référentiel de compétences en IA pour les apprenants</em>, chapitre 3 « Structure du référentiel » (p. 18-21) et chapitre 4 « Spécifications des compétences en IA pour les apprenants » (p. 27-52), tableaux 1 à 4.</li></ul></div>';
}

/* ---------- Routage ---------- */
var cur = "";
try{ cur = location.hash || ""; }catch(_){ cur = ""; }
function go(h){
  cur = h;
  try{ if(history.replaceState) history.replaceState(null,"",h); }catch(_){}
  route();
}
function route(){
  var parts = cur.replace(/^#\/?/,"").split("/").filter(Boolean);
  var top = parts[0] || "parcours";
  Array.prototype.forEach.call(document.querySelectorAll("nav.main a"), function(a){
    var nv = a.getAttribute("data-nav");
    var on = (nv===top) || (top==="bloc" && nv==="carte") || (nv==="parcours" && /^(activite|objectifs|evaluation|fiche)$/.test(top));
    if(on) a.setAttribute("aria-current","page"); else a.removeAttribute("aria-current");
  });
  if(top==="bloc") viewBloc(parts[1]);
  else if(top==="parcours") viewParcours(parts.slice(1));
  else if(top==="activite") viewActivite();
  else if(top==="objectifs") viewObjectifs();
  else if(top==="evaluation") viewEvaluation();
  else if(top==="fiche") viewFiche();
  else if(top==="reperes") viewReperes();
  else viewCarte(parts[1]==="niveau" ? parts[2] : "");
  applyMode();
  var t = (document.getElementById("h")||{}).textContent;
  document.title = (t ? t + " · " : "") + "Compétences IA des apprenants";
  window.scrollTo(0,0);
  var hh = document.getElementById("h"); if(hh) hh.focus({preventScroll:true});
}
window.addEventListener("hashchange", function(){ try{ if(location.hash && location.hash!==cur){ cur=location.hash; route(); } }catch(_){} });
window.addEventListener("click", function(e){
  var el = e.target; if(el && el.nodeType===3) el = el.parentNode;
  var a = el && el.closest && el.closest('a[href^="#/"]');
  if(!a || e.button || e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault(); e.stopImmediatePropagation();
  try{ go(a.getAttribute("href")); }catch(err){ showErr(err); }
}, true);
function showErr(err){
  var d=document.getElementById("errbox");
  if(!d){ d=document.createElement("div"); d.id="errbox"; d.setAttribute("role","alert"); d.style.cssText="position:fixed;left:8px;right:8px;bottom:8px;z-index:99;background:#fff3f0;color:#7a1a10;border:2px solid #a3261b;border-radius:8px;padding:8px 12px;font:13px system-ui"; document.body.appendChild(d); }
  d.textContent="Erreur technique (à transmettre) : "+(err&&err.message?err.message:err);
}
window.addEventListener("error", function(e){ showErr(e.message); });
function copyText(txt, cp){
  function ok(){ cp.textContent = "Copié."; setTimeout(function(){cp.textContent="";},2500); }
  function fb(){ var ta = document.getElementById("fa"); if(ta){ ta.style.left="8px"; ta.select(); try{document.execCommand("copy"); ok();}catch(_){cp.textContent="Sélectionnez le texte et copiez-le.";} ta.style.left="-9999px"; } }
  if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(txt).then(ok, fb); } else fb();
}
function setPath(k, v){ if(k==="ev.note") S.ev.note = v; else S[k] = v; }
function refresh(){ var y = window.scrollY; route(); window.scrollTo(0,y); }
document.addEventListener("click", function(e){
  var t = e.target.closest("[data-act]"); if(!t) return;
  var act = t.getAttribute("data-act"), x;
  if(act==="mode"){
    mode = t.getAttribute("data-m")==="expert" ? "expert" : "simple";
    try{ localStorage.setItem("unesco-mode", mode); }catch(_){}
    refresh();
  } else if(act==="toggle"){
    var ds = document.querySelectorAll("#app details"), anyClosed = Array.prototype.some.call(ds,function(d){return !d.open;});
    Array.prototype.forEach.call(ds,function(d){d.open = anyClosed;});
  } else if(act==="nature"){ S.nature = (S.nature===t.getAttribute("data-v")) ? "" : t.getAttribute("data-v"); save(); refresh();
  } else if(act==="inspire"){ x = ctx(); if(!x) return; var m = x.b.methodes[+t.getAttribute("data-i")];
    if(!S.titre) S.titre = m.t; S.fait = m.d; save(); refresh();
  } else if(act==="usage"){ var u = USAGES[+t.getAttribute("data-i")]; S.usageIA = S.usageIA ? S.usageIA.replace(/\s*$/,"")+"\n"+u : u; save(); refresh();
  } else if(act==="add"){
    var k = t.getAttribute("data-k"), inp = document.getElementById("add-"+k), v = inp.value.trim();
    if(v){ if(S.custom[k].indexOf(v)<0) S.custom[k].push(v); if(S.obj[k].indexOf(v)<0) S.obj[k].push(v); save(); refresh(); }
  } else if(act==="evmode"){ S.ev.mode = t.getAttribute("data-v"); if(S.ev.mode==="ponderee" && !S.ev.crit.length) S.ev.crit = defaultCrit(); save(); refresh();
  } else if(act==="addcrit"){ S.ev.crit.push({nom:"Nouveau critère", poids:0}); save(); refresh();
  } else if(act==="delcrit"){ S.ev.crit.splice(+t.getAttribute("data-i"),1); save(); refresh();
  } else if(act==="resetcrit"){ S.ev.crit = defaultCrit(); save(); refresh();
  } else if(act==="savejson"){
    x = ctx(); if(!x) return;
    var blob = new Blob([JSON.stringify(buildData(x), null, 2)], {type:"application/json"});
    var a = document.createElement("a"), nm = (S.titre||"activite").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-zA-Z0-9]+/g,"-").replace(/^-|-$/g,"").toLowerCase() || "activite";
    a.href = URL.createObjectURL(blob); a.download = "activite-"+nm+".json"; document.body.appendChild(a); a.click();
    setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); }, 500);
    document.getElementById("cp").textContent = "Fichier enregistré.";
  } else if(act==="newact"){ if(confirm("Effacer l’activité en cours et recommencer ?")){ S = blank(); save(); go("#/parcours"); }
  } else if(act==="print"){ window.print();
  } else if(act==="copyfiche"){ x = ctx(); if(x) copyText(ficheTexte(x), document.getElementById("cp")); }
});
document.addEventListener("input", function(e){
  var t = e.target;
  if(t.hasAttribute("data-f")){ setPath(t.getAttribute("data-f"), t.value); save(); }
  else if(t.hasAttribute("data-crit")){
    var i = +t.getAttribute("data-i"), c = S.ev.crit[i]; if(!c) return;
    c[t.getAttribute("data-crit")] = t.value; save();
    var tot = document.getElementById("tot"); if(tot){ tot.outerHTML = totalMsg(); }
  }
});
document.addEventListener("change", function(e){
  var t = e.target;
  if(t.hasAttribute("data-obj")){
    var k = t.getAttribute("data-obj"), v = t.value, i = S.obj[k].indexOf(v);
    if(t.checked && i<0) S.obj[k].push(v); else if(!t.checked && i>=0) S.obj[k].splice(i,1);
    save();
  } else if(t.id==="openjson" && t.files && t.files[0]){
    var rd = new FileReader(), m = document.getElementById("opm");
    rd.onload = function(){ try{ importJSON(JSON.parse(rd.result)); go("#/activite"); }catch(err){ m.textContent = err.message; m.style.color = "#a3261b"; } };
    rd.onerror = function(){ m.textContent = "Lecture impossible."; };
    rd.readAsText(t.files[0]);
  }
});
document.addEventListener("keydown", function(e){
  if(e.key==="Enter" && e.target.hasAttribute && e.target.hasAttribute("data-add")){ e.preventDefault(); var b = document.querySelector('[data-act="add"][data-k="'+e.target.getAttribute("data-add")+'"]'); if(b) b.click(); }
});
route();
})();
