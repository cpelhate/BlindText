/* ===== Quiz à choix multiples (option) =====
   Quatre propositions au salon et sur les téléphones des joueurs, 20 secondes, 1 point par bonne réponse.
   Le salon reste seul arbitre ; les téléphones passent par la connexion des buzzers.
   G.qcm : propositions de la chanson en cours. G.rep : réponses, connues de tous une fois révélées.
   qz : question en cours, jamais enregistrée. reps : nom -> {r, d, k}, r et d = numéros choisis, k = numéro de l'envoi.
   reste : temps restant à la dernière pause ; depuis : reprise de la musique, null si elle est arrêtée. */
const DUREE=20000,LETTRES="ABCD",PROPOS=["#ffb02e","#7fd6ef","#ff8fb1","#a6e05a"];
let qz=null,ticquiz=0;
/* le quiz pour toute la partie, ou le coup de pouce pour la chanson en cours */
const enQuiz=()=>cfg.quiz||!!G&&G.pouce==="ouvert";
const question=th=>th.mode==="di"?"Quelle chanson ?":th.q||"Quel est ce titre ?";
const decsQuiz=()=>bonusDec()?DECS.filter(d=>cfg.decs.includes(d[0])):[];
/* trois autres réponses du même disque, d'abord pas encore jouées, puis de décennie proche.
   Avec le bonus décennie, la proximité donnerait un indice : elle est ignorée.
   Un petit disque « Nos chansons » est complété avec le disque Chansons. */
function proposer(c){const rang=d=>DECS.findIndex(x=>x[0]===d),poids=x=>((G.faits||[]).includes(x.id)?10:0)+(bonusDec()?0:Math.abs(rang(x.d)-rang(c.d)));
 const l=[c.a];for(const th of[c.th,THEMES[0]])if(l.length<4)for(const x of melange([...th.ch]).sort((a,b)=>poids(a)-poids(b)))if(l.length<4&&!l.some(a=>net(a)===net(x.a)))l.push(x.a);
 return melange(l)}
function poser(){clearTimeout(ticquiz);ecoule=0;qz=enQuiz()&&!G.vu?{id:Date.now(),reps:{},reste:DUREE,depuis:null,ouverte:false,clos:0}:null}
const restant=()=>qz?Math.max(0,qz.reste-(qz.depuis?Date.now()-qz.depuis:0)):0;
const present=n=>!!bz&&!!bz.pris[n];
const aRepondu=n=>{const x=qz&&qz.reps[n];return!!x&&x.r!==null&&(!bonusDec()||x.d!==null)};
const tousOnt=()=>{const l=G.j.filter(j=>present(j.nom));return l.length>0&&l.every(j=>aRepondu(j.nom))};
function signaler(){if(bz)return void diffuser();peindre();raconter()}
/* le temps suit la musique ; à la fin de l'extrait, il continue */
function tic(){clearTimeout(ticquiz);if(!qz||!qz.depuis)return;
 if(!restant()){qz.reste=0;qz.depuis=null;qz.clos=Date.now();return signaler()}
 $("temps").textContent=chrono();ticquiz=setTimeout(tic,Math.min(200,restant()))}
son.addEventListener("playing",()=>{if(!qz||$("jeu").hidden||qz.depuis||qz.clos)return;qz.depuis=Date.now();qz.ouverte=true;signaler();tic()});
son.addEventListener("pause",()=>{if(!qz||!qz.depuis||son.ended)return;qz.reste=restant();qz.depuis=null;tic();signaler()});
/* une réponse partie à temps peut arriver juste après la fin */
function repondre(nom,m){const choix=(x,n)=>Number.isInteger(x)&&x>=0&&x<n?x:null;
 if(qz&&qz.ouverte&&m.id===qz.id&&(!qz.clos||Date.now()-qz.clos<1000))qz.reps[nom]={r:choix(m.r,4),d:choix(m.d,decsQuiz().length),k:+m.k||0};
 signaler()}
/* à la révélation : j.p = [réponse, décennie] */
function corriger(){const c=CH[G.ch],bon=G.qcm.indexOf(c.a),dec=decsQuiz().findIndex(d=>d[0]===c.d);G.rep={};
 G.j.forEach(j=>{const x=qz&&qz.reps[j.nom];if(x)G.rep[j.nom]=[x.r,x.d];j.p=[!!x&&x.r===bon,!!x&&dec>=0&&x.d===dec].map(ok=>ok?fois():0);j.s+=j.p[0]+j.p[1]});
 clearTimeout(ticquiz);qz=null}
const duree=()=>{const s=Math.ceil(restant()/1000);return qz.clos?"Temps écoulé":(tousOnt()?"Tout le monde a répondu, ":"")+s+" seconde"+(s>1?"s":"")+(qz.depuis?"":", en pause")};
const chrono=()=>(cfg.quiz?"":question(CH[G.ch].th)+" ")+duree();

/* écran du salon */
const absent=()=>cfg.quiz?"Déconnecté":"Sans téléphone";
const gain=j=>{const n=(j.p[0]||0)+(j.p[1]||0),x=(G.rep||{})[j.nom];return n?"+"+n:x&&(x[0]!==null||x[1]!==null)?"Raté":cfg.quiz||present(j.nom)?"Pas de réponse":absent()};
function peindre(){if(!enQuiz()||enAnnee()||!G||$("jeu").hidden)return;const c=G.ch&&CH[G.ch],vu=G.vu,montre=!!c&&!!G.qcm&&(vu||!!qz&&qz.ouverte),d=decsQuiz();
 $("qcm").hidden=!montre;
 if(c&&!vu)$("titre").textContent=montre?cfg.quiz?question(c.th):"Coup de pouce !":"Prêts ?";
 [...$("joueurs").children].forEach((x,i)=>{const j=G.j[i],e=x.querySelector(".etatq");if(e)e.textContent=!c?"":vu?gain(j):!present(j.nom)?absent():aRepondu(j.nom)?"A répondu":"Réfléchit"});
 if(!montre)return;
 $("temps").hidden=vu;if(!vu)$("temps").textContent=chrono();
 $("propos").innerHTML=G.qcm.map((t,i)=>{const bon=vu&&t===c.a;return`<li class="${vu?bon?"bon":"autre":""}" style="--k:${PROPOS[i]}"><b>${LETTRES[i]}</b> ${esc(t)}${bon?" <span>Bonne réponse</span>":""}</li>`}).join("");
 $("propdecs").hidden=!d.length;$("propdecs").innerHTML=d.length?(vu?"":"<b>Et "+decennie(c)+" ?</b>")+d.map(x=>`<span class="${vu&&x[0]===c.d?"bon":""}">${x[1]}</span>`).join(""):""}

/* ce que reçoivent les téléphones des joueurs : jamais la bonne réponse avant la révélation */
function etatQuiz(){if(!cfg.quiz&&!cfg.pouce&&!cfg.an)return;
 /* en attendant le coup de pouce, les buzzers restent affichés */
 if(!cfg.quiz&&cfg.buzz&&($("jeu").hidden||!enQuiz()))return;
 if(G&&G.fini&&["fin","chansons","palmares"].some(x=>!$(x).hidden))return{attente:$("gagnant").textContent};
 if(G&&!$("annonce").hidden)return{attente:"Attendez la musique."};
 if(!G||$("jeu").hidden)return{attente:(cfg.quiz?"Le quiz":"La partie")+" va commencer."};
 if(!enQuiz())return{attente:!G.ch?"Attendez la musique.":G.vu?"La réponse est à l'écran.":"Écoutez bien…"};
 const c=G.ch&&CH[G.ch];if(!c||!G.qcm||!G.vu&&!(qz&&qz.ouverte))return{attente:"Attendez la musique."};
 const q={pouce:cfg.quiz?undefined:true,q:question(c.th),choix:G.qcm,qd:"Et "+decennie(c)+" ?",decs:decsQuiz().map(d=>d[1])};
 if(G.vu)return{...q,vu:{bon:G.qcm.indexOf(c.a),dec:decsQuiz().findIndex(d=>d[0]===c.d),rep:G.rep||{},pts:Object.fromEntries(G.j.map(j=>[j.nom,(j.p[0]||0)+(j.p[1]||0)]))}};
 return{...q,id:qz.id,reste:restant(),marche:!!qz.depuis,clos:!!qz.clos,recus:Object.fromEntries(Object.entries(qz.reps).map(([n,x])=>[n,x.k])),
  /* en équipes, les autres membres voient le choix du capitaine */
  ...(cfg.eq&&{vus:Object.fromEntries(Object.entries(qz.reps).map(([n,x])=>[n,[x.r,x.d]]))})}}
/* et celui du maître du jeu */
const ficheQuiz=()=>!enQuiz()||!G.ch?undefined:G.vu?{gains:G.j.map(j=>j.nom+" : "+gain(j)).join(". ")+"."}
 :{pouce:cfg.quiz?undefined:true,ouverte:!!qz&&qz.ouverte,reste:restant(),marche:!!qz&&!!qz.depuis,clos:!!qz&&!!qz.clos,tous:tousOnt(),
  oui:G.j.filter(j=>aRepondu(j.nom)).map(j=>j.nom),non:G.j.filter(j=>!aRepondu(j.nom)&&present(j.nom)).map(j=>j.nom),absents:G.j.filter(j=>!present(j.nom)).map(j=>j.nom)};

/* chaque joueur doit avoir son téléphone pour lancer ou reprendre */
function quizPret(){const l=cfg.noms.filter(n=>cfg.eq?membres(n).length<taille(n):!present(n));if(bz&&bz.enligne&&!l.length)return true;
 $("msg").textContent=!bz||bz.enligne===false?"Le quiz a besoin d'Internet pour relier les téléphones.":bz.enligne===null?"Les téléphones se connectent, réessayez dans un instant."
  :cfg.eq?"Il manque "+l.map(n=>telephones(taille(n)-membres(n).length)+" chez "+n).join(", ")+"."
  :"Il manque "+(l.length>1?"les téléphones de "+l.slice(0,-1).join(", ")+" et "+l.at(-1):"le téléphone de "+l[0])+".";
 if(bz&&bz.enligne)$("qr").showModal();return false}
