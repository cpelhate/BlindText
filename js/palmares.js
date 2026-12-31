/* ===== Chansons de la partie et palmarès =====
   Dans la partie, liste : [{id, r:[[partie de la réponse, [prénoms]], …]}], une entrée par chanson quittée.
   bt2-palmares : [{id, fin, n, j:[{nom, s}]}], une entrée par partie arrivée au podium. */
/* ne compte que les chansons révélées ou qui ont donné des points ; les règles sont celles de la partie, pas celles de l'accueil */
function noter(g){const c=CH[g.ch];if(!c||!(g.vu||g.j.some(j=>j.p.some(Boolean))))return;
 const l=libelles(c.th,g.sig.includes("|quiz")||g.pouce==="ouvert",g.sig.includes("|dec"));
 g.liste=[...(g.liste||[]),{id:g.ch,r:l.map((nom,x)=>[nom,g.j.filter(j=>j.p[x]).map(j=>j.nom)]).concat(g.an?[["Année "+g.an.an,g.j.map(j=>j.nom).filter(n=>g.an.rep[n]===g.an.an)]]:[])}]}
/* « Continuer avec ces scores » garde le même identifiant : la partie est remplacée, pas ajoutée */
function classer(){const n=G.id?G.liste.length:G.no;G.id=G.id||Date.now();
 const l=lire("bt2-palmares",[]).filter(p=>p.id!==G.id);
 if(G.j.some(j=>j.s>0))l.push({id:G.id,fin:Date.now(),n,j:G.j.map(({nom,s})=>({nom,s})),...(G.eq&&{eq:true})});
 ecrire("bt2-palmares",l.slice(-200))}
const premiers=p=>{const m=Math.max(...p.j.map(j=>j.s));return p.j.filter(j=>j.s===m).map(j=>j.nom)};
const pluriel=n=>Math.abs(n)>1?"s":"";

/* un seul extrait à la fois ; demande : numéro du dernier appui, pour ignorer un extrait arrivé trop tard */
let demande=0,parFin=false;
function quitterListe(){demande++;son.pause();parFin?voir("fin"):accueil()}
function chansons(){parFin=!$("fin").hidden;const v=lire("bt2-partie",G),l=(v.liste||[]).filter(x=>CH[x.id]),r=l.flatMap(x=>x.r);
 const c=Object.fromEntries(v.j.map(j=>[j.nom,j.c]));
 $("bilanliste").textContent=`${l.length} chanson${pluriel(l.length)}, ${r.filter(x=>x[1].length).length} réponse${pluriel(r.filter(x=>x[1].length).length)} trouvée${pluriel(r.filter(x=>x[1].length).length)} sur ${r.length}.`;
 $("lc").innerHTML=l.map((x,i)=>{const noms=[...new Set(x.r.flatMap(p=>p[1]))],non=x.r.filter(p=>!p[1].length).map(p=>p[0].toLowerCase()),a=esc(CH[x.id].a);
  return`<li data-id="${esc(x.id)}" data-non="${non.length}"><b class="gros">${i+1}</b><button aria-label="Écouter ${a}">${IC.p}</button><div><strong>${a}</strong><small>${esc(CH[x.id].b||"")}</small></div><div>${noms.map(n=>`<span class="qui" style="--j:${c[n]||"#fff"}">${esc(n)} : ${x.r.filter(p=>p[1].includes(n)).map(p=>p[0].toLowerCase()).join(", ")}</span>`).join("")}${noms.length?non.length?`<span class="manque">Pas trouvé : ${non.join(", ")}</span>`:"":'<span class="manque">Personne n\'a trouvé</span>'}</div></li>`}).join("");
 $("retourliste").textContent=parFin?"Revenir au podium":"Revenir à l'accueil";filtrer("");voir("chansons")}
function filtrer(f){[...$("filtre").children].forEach(b=>b.setAttribute("aria-pressed",b.dataset.f===f));
 [...$("lc").children].forEach(e=>e.hidden=!!f&&e.dataset.non==="0")}
$("filtre").onclick=e=>{if(e.target.dataset.f!==undefined)filtrer(e.target.dataset.f)};
$("lc").onclick=async e=>{const b=e.target.closest("button");if(!b)return;const li=b.closest("li"),id=li.dataset.id,t=++demande;
 if(son.dataset.v===id&&!son.paused)return son.pause();
 son.pause();let r=null;try{r=await trouver(CH[id])}catch{}
 if(t!==demande)return;
 if(!r)return li.querySelector("small").textContent="Extrait introuvable pour le moment.";
 son.dataset.v=id;son.src=r.url;son.play().catch(()=>{})};
["play","pause","ended"].forEach(e=>son.addEventListener(e,()=>{if($("chansons").hidden)return;
 [...$("lc").children].forEach(li=>li.querySelector("button").innerHTML=!son.paused&&!son.ended&&li.dataset.id===son.dataset.v?IC.s:IC.p)}));
$("versliste").onclick=$("voirliste").onclick=chansons;$("retourliste").onclick=quitterListe;

function palmares(){const l=lire("bt2-palmares",[]).reverse(),t={};
 /* un joueur est reconnu à son prénom, une équipe à son nom, sans les majuscules */
 l.forEach(p=>{const g=premiers(p);p.j.forEach(j=>{const x=t[(p.eq?"équipe ":"joueur ")+j.nom.toLowerCase()]??={nom:j.nom,eq:p.eq,v:0,n:0};x.n++;if(g.includes(j.nom))x.v++})});
 $("victoires").innerHTML=Object.values(t).sort((a,b)=>b.v-a.v||b.n-a.n).map((x,i)=>`<li style="--j:${COUL[i%COUL.length]}"><strong>${esc(x.nom)}</strong><b class="gros">${x.v}</b><small>victoire${pluriel(x.v)} sur ${x.n} partie${pluriel(x.n)}</small>${x.eq?"<small>Équipe</small>":""}</li>`).join("");
 $("soirees").innerHTML=l.map(p=>{const g=premiers(p),j=[...p.j].sort((a,b)=>b.s-a.s);
  return`<li><div><strong>${new Date(p.fin).toLocaleDateString("fr-FR",{day:"numeric",month:"long",year:"numeric"})}, ${g.length===1?p.eq?"équipe gagnante : "+esc(g[0]):esc(g[0])+" gagne":"égalité entre "+esc(g.slice(0,-1).join(", "))+" et "+esc(g.at(-1))}</strong><small>${p.n} chanson${pluriel(p.n)}. ${j.map(x=>esc(x.nom)+" "+x.s).join(", ")}</small></div><button class="btn leger" data-id="${p.id}">Retirer</button></li>`}).join("");
 $("sanspartie").hidden=!!l.length;$("avecparties").hidden=!l.length}
let depuisFin=false;
$("verspalmares").onclick=$("voirpalmares").onclick=()=>{depuisFin=!$("fin").hidden;$("retourpalmares").textContent=depuisFin?"Revenir au podium":"Revenir à l'accueil";palmares();voir("palmares")};
$("retourpalmares").onclick=()=>depuisFin?voir("fin"):accueil();
$("soirees").onclick=e=>{const b=e.target.closest("button");if(!b)return;
 if(!b.dataset.sur){b.dataset.sur=1;b.textContent="Appuyez encore pour retirer";setTimeout(()=>{delete b.dataset.sur;b.textContent="Retirer"},4000);return}
 ecrire("bt2-palmares",lire("bt2-palmares",[]).filter(p=>p.id!==+b.dataset.id));palmares()};
