/* ===== Chansons de la partie et palmarès =====
   Dans la partie, liste : [{id, r:[[partie de la réponse, [prénoms]], …]}], une entrée par chanson quittée.
   bt2-palmares : [{id, fin, n, j:[{nom, s}]}], une entrée par partie arrivée au podium.
   eq = partie en équipes ; enr = partie déjà dans un fichier, marque perdue si la partie continue et jamais écrite dans le fichier.
   bt2-palmares-enr : date du dernier enregistrement dans un fichier. */
const MAXPARTIES=200;
/* ne compte que les chansons révélées ou qui ont donné des points ; les règles sont celles de la partie, pas celles de l'accueil */
function noter(g){const c=CH[g.ch];if(!c||!(g.vu||g.j.some(j=>j.p.some(Boolean))))return;
 const l=libelles(c.th,g.sig.includes("|quiz")||g.pouce==="ouvert",g.sig.includes("|dec"));
 g.liste=[...(g.liste||[]),{id:g.ch,r:l.map((nom,x)=>[nom,g.j.filter(j=>j.p[x]).map(j=>j.nom)]).concat(g.an?[["Année "+g.an.an,g.j.map(j=>j.nom).filter(n=>g.an.rep[n]===g.an.an)]]:[])}]}
/* « Continuer avec ces scores » garde le même identifiant : la partie est remplacée, pas ajoutée */
function classer(){const n=G.id?G.liste.length:G.no;G.id=G.id||Date.now();
 const l=lire("bt2-palmares",[]).filter(p=>p.id!==G.id);
 if(G.j.some(j=>j.s>0))l.push({id:G.id,fin:Date.now(),n,j:G.j.map(({nom,s})=>({nom,s})),...(G.eq&&{eq:true})});
 ecrire("bt2-palmares",l.slice(-MAXPARTIES))}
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

const jour=t=>new Date(t).toLocaleDateString("fr-FR",{day:"numeric",month:"long",year:"numeric"});
function palmares(){const l=lire("bt2-palmares",[]).reverse(),t={};
 /* un joueur est reconnu à son prénom, une équipe à son nom, sans les majuscules */
 l.forEach(p=>{const g=premiers(p);p.j.forEach(j=>{const x=t[(p.eq?"équipe ":"joueur ")+j.nom.toLowerCase()]??={nom:j.nom,eq:p.eq,v:0,n:0};x.n++;if(g.includes(j.nom))x.v++})});
 $("victoires").innerHTML=Object.values(t).sort((a,b)=>b.v-a.v||b.n-a.n).map((x,i)=>`<li style="--j:${COUL[i%COUL.length]}"><strong>${esc(x.nom)}</strong><b class="gros">${x.v}</b><small>victoire${pluriel(x.v)} sur ${x.n} partie${pluriel(x.n)}</small>${x.eq?"<small>Équipe</small>":""}</li>`).join("");
 $("soirees").innerHTML=l.map(p=>{const g=premiers(p),j=[...p.j].sort((a,b)=>b.s-a.s);
  return`<li><div><strong>${jour(p.fin)}, ${g.length===1?p.eq?"équipe gagnante : "+esc(g[0]):esc(g[0])+" gagne":"égalité entre "+esc(g.slice(0,-1).join(", "))+" et "+esc(g.at(-1))}</strong><small>${p.n} chanson${pluriel(p.n)}. ${j.map(x=>esc(x.nom)+" "+x.s).join(", ")}</small></div><button class="btn leger" data-id="${p.id}">Retirer</button></li>`}).join("");
 const k=l.filter(p=>!p.enr).length,d=lire("bt2-palmares-enr",0);
 $("rappelpal").textContent=l.length?(d?"Dernier enregistrement : "+jour(d)+". ":"")+(k?k+" partie"+pluriel(k)+" à enregistrer.":"Tout est enregistré."):"Vous avez joué sur un autre ordinateur ? Ouvrez le fichier enregistré là-bas.";
 $("sauverpal").hidden=!l.length;
 $("sanspartie").hidden=!!l.length;$("avecparties").hidden=!l.length}
let depuisFin=false;
$("verspalmares").onclick=$("voirpalmares").onclick=()=>{depuisFin=!$("fin").hidden;$("retourpalmares").textContent=depuisFin?"Revenir au podium":"Revenir à l'accueil";$("msgpal").textContent="";palmares();voir("palmares")};
$("retourpalmares").onclick=()=>depuisFin?voir("fin"):accueil();
$("soirees").onclick=e=>{const b=e.target.closest("button");if(!b)return;
 if(!b.dataset.sur){b.dataset.sur=1;b.textContent="Appuyez encore pour retirer";setTimeout(()=>{delete b.dataset.sur;b.textContent="Retirer"},4000);return}
 ecrire("bt2-palmares",lire("bt2-palmares",[]).filter(p=>p.id!==+b.dataset.id));palmares()};

/* un fichier peut venir de n'importe où : on ne garde que ce qui a exactement la forme attendue */
const partieValide=p=>{if(!p||![p.id,p.fin].every(x=>Number.isSafeInteger(x)&&x>0)||p.fin>Date.now()+864e5||!Number.isSafeInteger(p.n)||p.n<0||!Array.isArray(p.j)||!p.j.length||p.j.length>10)return null;
 if(!p.j.every(j=>j&&typeof j.nom==="string"&&j.nom.trim()&&j.nom.length<=14&&Number.isSafeInteger(j.s))||new Set(p.j.map(j=>j.nom)).size<p.j.length)return null;
 return{id:p.id,fin:p.fin,n:p.n,j:p.j.map(({nom,s})=>({nom,s})),...(p.eq===true&&{eq:true})}};
$("sauverpal").onclick=()=>{const l=lire("bt2-palmares",[]),nom="palmares-"+new Date().toLocaleDateString("sv-SE")+".json";
 telecharger(nom,{version:1,palmares:l.map(({enr,...p})=>p)});
 ecrire("bt2-palmares",l.map(p=>({...p,enr:true})));ecrire("bt2-palmares-enr",Date.now());palmares();
 $("msgpal").textContent="Le palmarès est enregistré dans vos téléchargements : "+nom+"."};
$("ouvrirpal").onclick=()=>$("fichierpal").click();
$("fichierpal").onchange=async()=>{const f=$("fichierpal").files[0];if(!f)return;let l=null;
 try{if(f.size<1e6){const x=JSON.parse(await f.text());if(x.version===1&&Array.isArray(x.palmares))l=x.palmares.map(partieValide)}}catch{}
 $("fichierpal").value="";
 if(!l||!l.every(Boolean)){$("msgpal").textContent="Ce fichier n'est pas un palmarès du blind test, ou il est abîmé. Rien n'a changé.";return}
 /* même partie des deux côtés : la version finie en dernier l'emporte */
 const t=new Map(lire("bt2-palmares",[]).map(p=>[p.id,p])),neuves=new Set();let deja=0,maj=0;
 l.forEach(p=>{const y=t.get(p.id);if(!y)neuves.add(p.id);else if(p.fin>y.fin)maj++;else deja++;
  if(!y||p.fin>=y.fin)t.set(p.id,{...p,enr:true})});
 const tout=[...t.values()].sort((a,b)=>a.fin-b.fin),garde=tout.slice(-MAXPARTIES),trop=tout.length-garde.length,n=garde.filter(p=>neuves.has(p.id)).length;
 ecrire("bt2-palmares",garde);palmares();
 $("msgpal").textContent=n+" partie"+pluriel(n)+" ajoutée"+pluriel(n)+(deja?", "+deja+" déjà présente"+pluriel(deja):"")+(maj?", "+maj+" mise"+pluriel(maj)+" à jour":"")+"."
  +(trop?" "+trop+" trop ancienne"+pluriel(trop)+" laissée"+pluriel(trop)+" de côté : le palmarès garde "+MAXPARTIES+" parties.":"")};
