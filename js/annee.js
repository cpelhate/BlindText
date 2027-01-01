/* ===== Année exacte (option) =====
   Après la révélation, une question en plus : l'année, à taper sur son téléphone en 10 secondes. 1 point si elle est exacte, 2 en manche finale.
   Le salon reste seul arbitre. Les années du catalogue sont dans js/annees.js, celles de « Nos chansons » dans c.an.
   qa : question en cours, jamais enregistrée. reps : nom -> {a, k}, a = année tapée, k = numéro de l'envoi.
   G.an : résultat, enregistré avec le point : {an, rep: nom -> année tapée, abs: noms sans téléphone}. */
const DUREEAN=10000,RETARD=1000;
let qa=null,ticAn=0;
const anDe=c=>c.th.id==="nc"?c.an:ANNEES[c.th.id][c.th.mode==="di"?c.b:c.th.mode?c.a:c.a+" | "+c.b];
const enAnnee=()=>!!G&&(!!qa||!!G.an);
const anPossible=()=>cfg.an&&!!G&&!!G.ch&&G.vu&&!enAnnee()&&!$("jeu").hidden&&!!anDe(CH[G.ch]);
const resteAn=()=>Math.max(0,qa.fin-Date.now());
const oeuvre=c=>[c.a,c.b].filter(Boolean).join(", ");
function oublierAn(){clearTimeout(ticAn);qa=null}
$("lancean").onclick=()=>{if(!anPossible()||!unTelephone())return;
 qa={id:Date.now(),fin:Date.now()+DUREEAN,clos:false,reps:{}};
 /* un buzz ou la fin de l'extrait a pu arrêter la musique */
 if(son.paused||son.ended)bascule();
 dessiner();diffuser();raconter();ticAn=setTimeout(suivreAn,200)};
/* le temps court même sans musique */
function suivreAn(){clearTimeout(ticAn);if(!resteAn())return clore();majAn();ticAn=setTimeout(suivreAn,Math.min(200,resteAn()))}
/* fin du temps, ou année demandée plus tôt : les téléphones ont encore une seconde pour envoyer ce qui est tapé */
function clore(){if(!qa||qa.clos)return;clearTimeout(ticAn);qa.clos=true;qa.fin=Date.now();majAn();diffuser();raconter();ticAn=setTimeout(corrigerAn,RETARD)}
function repondreAn(nom,m){if(!qa||m.id!==qa.id||typeof m.a!=="string"||!/^\d{4}$/.test(m.a))return;
 qa.reps[nom]={a:m.a,k:+m.k||0};majAn();raconter();regrouper()}
function corrigerAn(){const an=anDe(CH[G.ch]);G.an={an,rep:Object.fromEntries(Object.entries(qa.reps).map(([n,x])=>[n,+x.a])),abs:G.j.map(j=>j.nom).filter(n=>!present(n))};
 qa=null;G.j.forEach(j=>{if(G.an.rep[j.nom]===an)j.s+=fois()});garder();dessiner();if(bz)diffuser();raconter()}
const trouveAn=()=>G.j.map(j=>j.nom).filter(n=>G.an.rep[n]===G.an.an);

/* écran du salon */
const etatAn=n=>{if(qa)return qa.reps[n]?"A répondu":present(n)?"Réfléchit":absent();
 const a=G.an.rep[n];return a?a+(a===G.an.an?", +"+fois():", raté"):G.an.abs.includes(n)?absent():"Pas de réponse"};
function majAn(){$("lancean").hidden=!anPossible();$("lancean").disabled=!G||!unTelephone();$("debut").hidden=!!qa;$("secondes").hidden=!qa;
 if(!enAnnee()||$("jeu").hidden)return;
 $("titre").textContent=qa?"En quelle année ?":G.an.an;$("titre").className="";$("artiste").textContent=oeuvre(CH[G.ch]);
 const l=qa?[]:trouveAn();$("info").textContent=qa?"":l.length?"Bonne année trouvée par "+(l.length>1?l.slice(0,-1).join(", ")+" et ":"")+l.at(-1)+".":"Personne n'a trouvé la bonne année.";
 if(qa){const s=Math.ceil(resteAn()/1000);$("secondes").innerHTML=qa.clos||!s?"Temps écoulé":`<b class="gros">${s}</b> seconde${s>1?"s":""}`;
  $("suite").textContent="Afficher l'année";$("suite").disabled=qa.clos;$("suite").onclick=clore}
 [...$("joueurs").children].forEach((x,i)=>{const e=x.querySelector(".etatq");if(e&&G.j[i])e.textContent=etatAn(G.j[i].nom)})}

/* pour les téléphones des joueurs : jamais l'année avant la fin */
function messageAn(){if(!enAnnee()||$("jeu").hidden)return;const t=oeuvre(CH[G.ch]);
 if(!qa)return{t,an:G.an.an,rep:G.an.rep,pts:fois()};
 return{t,id:qa.id,reste:resteAn(),clos:qa.clos,recus:Object.fromEntries(Object.entries(qa.reps).map(([n,x])=>[n,x.k])),
  /* en équipes, les autres membres voient la réponse du capitaine */
  ...(cfg.eq&&{vus:Object.fromEntries(Object.entries(qa.reps).map(([n,x])=>[n,x.a]))})}}
/* et pour celui du maître du jeu */
function ficheAn(){if(!cfg.an&&!enAnnee())return;const l=G.j.map(j=>j.nom);
 return{an:anDe(CH[G.ch])||null,peut:anPossible(),tel:unTelephone(),gains:G.an?l.map(n=>n+" : "+etatAn(n)).join(". ")+".":undefined,
  q:qa?{pouce:!cfg.quiz,reste:resteAn(),clos:qa.clos,oui:l.filter(n=>qa.reps[n]),non:l.filter(n=>!qa.reps[n]&&present(n)),absents:l.filter(n=>!qa.reps[n]&&!present(n))}:undefined}}
