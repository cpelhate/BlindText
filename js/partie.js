/* ===== Partie ===== */
const melange=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const signe=()=>choisis().map(t=>t.id).sort()+"|"+[...cfg.decs].sort()+(bonusDec()?"|dec":"")+(cfg.intro?"|intro":"")+(cfg.quiz?"|quiz":"")+(cfg.pouce?"|pouce":"");
/* règles en option. Bonus décennie : sans intérêt si une seule décennie est choisie.
   Extrait court : [secondes, points de la réponse principale], G.pal = palier en cours */
const bonusDec=()=>cfg.dec&&cfg.decs.length>1;
const PAL=[[3,3],[10,2],[30,1]];
const limite=()=>cfg.intro&&!$("jeu").hidden&&G&&G.ch&&!G.vu&&G.pal<2?PAL[G.pal][0]:Infinity;
/* manche finale : G.dbl marque la chanson doublée quand elle démarre ; un réglage changé ensuite ne la touche pas */
const fois=()=>G.dbl?2:1;
const valeur=x=>(cfg.intro&&+x===0?PAL[G.pal][1]:1)*fois();
const classement=()=>[...G.j].sort((a,b)=>b.s-a.s);
const phraseFinale=()=>{const n=G.total-G.no+1;return n>1?"Les "+n+" dernières chansons comptent double.":"La dernière chanson compte double."};
/* rien n'est enregistré avant le départ : recharger la page ramène à la chanson précédente.
   Un double appui ne doit sauter ni l'annonce ni la réponse : bouton inactif à l'arrivée, départ un peu après l'appui. */
function annoncer(){$("txtfinale").textContent=phraseFinale();$("rangs").innerHTML=classement().map(j=>`<span style="--j:${j.c}">${esc(j.nom)} <b>${j.s}</b></span>`).join("");
 const b=$("partir");b.disabled=true;voir("annonce");setTimeout(()=>{b.disabled=false;b.focus()},600);
 return new Promise(ok=>b.onclick=()=>{b.disabled=true;setTimeout(ok,400)})}
/* alterne les thèmes, écarte ce qui a été joué dans la partie, garde pour la fin les titres des parties précédentes */
function composer(faits){
 const piles=choisis().map(t=>melange(titres(t).map(c=>c.id).filter(i=>!faits.includes(i))));
 const pool=[];while(piles.some(p=>p.length))melange(piles.filter(p=>p.length)).forEach(p=>pool.push(p.shift()));
 return pool.sort((a,b)=>joues.includes(a)-joues.includes(b))}
function pret(){if($("nom").value.trim())$("ajout").requestSubmit();
 if(!choisis().length){$("msg").textContent="Choisissez au moins un disque.";return false}
 if(!cfg.noms.length){$("msg").textContent="Ajoutez au moins un joueur.";$("nom").focus();return false}
 if(cfg.eq&&cfg.noms.length<2){$("msg").textContent="Ajoutez au moins deux équipes.";$("nom").focus();return false}
 return!cfg.quiz||quizPret()}
/* ===== Jugement par le maître du jeu =====
   juge : numéro du joueur dont on attend le verdict. bravo : nom du dernier à avoir trouvé une partie seulement.
   bloc : nom -> fin du blocage après une erreur. Rien n'est enregistré : recharger la page abandonne le jugement. */
let juge=null,bravo=null,bloc={},horloge=0;
const reste=nom=>Math.max(0,(bloc[nom]||0)-Date.now());
const bloques=()=>Object.fromEntries(Object.keys(bloc).filter(reste).map(n=>[n,reste(n)]));
/* les parties de la réponse, et qui les a trouvées, au téléphone ou au salon */
const libelles=(th,quiz,dec)=>[...(quiz?th.pts.slice(0,1):th.pts),...(dec?["Décennie"]:[])];
const parties=()=>libelles(CH[G.ch].th,enQuiz(),bonusDec()).map((nom,x)=>({nom,pts:valeur(x),par:G.j.filter(j=>j.p[x]).map(j=>j.nom).join(", ")}));
const cliquer=s=>{const b=$("joueurs").querySelector(s);if(b)b.click()};
function interroger(i){juge=i;bravo=null;ecoute=false;son.pause();if(bz)fermer();etat();surligner()}
function juger(ok){const nom=G.j[juge].nom,l=parties();let n=0;
 ok.forEach(x=>{if(l[x]&&!l[x].par){cliquer(`[data-i="${juge}"][data-p="${x}"]`);n++}});if(!n)return;
 juge=null;if(parties().every(p=>p.par))return reveler();bravo=nom;etat();surligner()}
function refuser(){bloc[G.j[juge].nom]=Date.now()+5000;relancer()}
function relancer(){juge=bravo=null;if(son.paused||son.ended)bascule();surligner()}
function oublier(){juge=bravo=null;bloc={};qz=null;oublierAn()}
son.addEventListener("play",()=>{if(juge!==null||bravo){juge=bravo=null;surligner();etat()}});
let raz=0;
$("go").onclick=()=>{if(!pret())return;
 if(!$("encours").hidden&&Date.now()-raz>4000){raz=Date.now();$("go").textContent="Appuyez encore pour effacer les scores";setTimeout(()=>{if(!$("encours").hidden)$("go").textContent="Nouvelle partie, scores à zéro"},4000);return}
 raz=0;const pool=composer([]);
 if(!pool.length)return $("msg").textContent="Aucun titre ne correspond. Élargissez les décennies.";
 G={j:cfg.noms.map((nom,i)=>({nom,c:COUL[i],s:0,p:[0,0]})),pool,total:Math.min(cfg.nb,pool.length),base:0,no:0,ch:null,r:null,vu:false,faits:[],sig:signe(),id:Date.now(),liste:[],...(cfg.eq&&{eq:true})};
 suivante=null;voir("jeu");avancer()};
/* reprend la partie : mêmes disques = même chanson ; nouveaux disques = chanson suivante. Les scores restent. */
$("reprendre").onclick=()=>{const v=lire("bt2-partie",null);if(!v||!pret())return;
 const base=v.fini?v.no:v.base||0,faits=v.faits||[],nouveau=v.fini||v.sig!==signe()||!v.ch||!v.r;
 const j=cfg.noms.map((nom,i)=>{const x=v.j.find(y=>y.nom===nom);return x?{...x,c:COUL[i]}:{nom,c:COUL[i],s:0,p:[0,0]}});
 if(!nouveau){v.pool=v.pool.filter(id=>CH[id]);G={...v,j,base,total:Math.max(v.no,Math.min(base+cfg.nb,v.no+v.pool.length))};suivante=null;poser();voir("jeu");dessiner();garder();charger(false);if(G.pool.length)preparer();return}
 const pool=composer(faits);
 if(!pool.length)return $("msg").textContent="Tous les titres de cette sélection ont déjà été joués. Ajoutez un disque ou une décennie.";
 /* la chanson interrompue ne compte que si elle a été révélée ou a donné des points */
 const no=v.fini||(v.ch&&(v.vu||v.j.some(x=>x.p.some(Boolean))))?v.no:Math.max(0,v.no-1);
 if(!v.fini)noter(v);
 G={...v,j,pool,base,no,total:Math.max(no+1,Math.min(base+cfg.nb,no+pool.length)),dbl:!v.fini&&v.dbl,faits,sig:signe(),fini:false,ch:null,r:null,vu:false,pouce:null,an:undefined};
 suivante=null;voir("jeu");avancer()};
$("categorie").onclick=()=>{garder();accueil()};
$("manche").onclick=accueil;
const garder=()=>ecrire("bt2-partie",G);
/* prépare la chanson suivante en avance ; saute les introuvables */
function preparer(){if(suivante)return suivante;const g=G;grouper(g.pool);
 const p=(async()=>{while(g.pool.length){const id=g.pool[0],c=CH[id];if(!c){g.pool.shift();continue}
   const r=await trouver(c);g.pool.shift();if(r){return{id,r}}}return null})();
 p.then(x=>{p.x=x;raconter()},()=>{if(suivante===p)suivante=null});return suivante=p}
const marque=()=>G.j.some(j=>j.p.some(Boolean));
async function avancer(change){const t=++tour;oublier();if(change&&marque())change=false;son.pause();fermer(true);arc(0);
 if(!change&&G.no>=G.total)return finir();
 noter(G);
 /* les points restent toujours acquis ; une chanson sans point peut être remplacée sans compter */
 G.j.forEach(j=>j.p=[0,0]);
 if(!change)G.no++;
 G.ch=G.r=G.pouce=null;delete G.an;G.vu=false;G.pal=0;
 const dbl=cfg.finale&&G.no>G.total-cfg.doubles;
 if(dbl&&!G.dbl){await annoncer();if(t!==tour)return;G.dbl=true;voir("jeu")}
 G.dbl=dbl;dessiner();
 let x;try{x=await preparer()}catch{if(t!==tour)return;if(!change)G.no--;const m=panne();$("titre").textContent=m[0];$("titre").className="long";$("artiste").textContent=m[1];
  $("suite").textContent="Réessayer";$("suite").disabled=false;$("suite").onclick=()=>avancer(change);raconter();return}
 if(t!==tour)return;suivante=null;
 if(!x){G.no--;return finir()}
 G.ch=x.id;G.r=x.r;G.faits=[...(G.faits||[]),x.id];joues=[...joues.filter(i=>i!==x.id),x.id].slice(-250);ecrire("bt2-joues",joues);
 G.qcm=cfg.quiz?proposer(CH[x.id]):null;G.rep=null;poser();
 dessiner();garder();charger(true);if(G.pool.length)preparer()}
function charger(lance){ecoute=lance;son.src=G.r.url;son.load();if(lance)son.play().catch(()=>{})}
/* extrait illisible (lien expiré) : on redemande une fois le même titre, sinon on passe au suivant sans compter */
let repare=-1,ecoute=false;
son.onerror=async()=>{if($("jeu").hidden||!G||!G.ch||!son.getAttribute("src"))return;
 delete cache[G.ch];ecrire("bt2-cache",cache);
 if(repare!==tour){const t=repare=tour;let r=null;if(!G.vu)$("titre").textContent="On cherche le disque…";
  try{r=await trouver(CH[G.ch])}catch{}
  if(t!==tour)return;
  if(r){G.r=r;garder();dessiner();return charger(ecoute)}}
 if(!G.vu)avancer(true)};
const arc=p=>$("arc").setAttribute("stroke-dasharray",p+" 100");
const IC={p:'<svg viewBox="0 0 24 24"><path d="M6 3l15 9-15 9z"/></svg>',s:'<svg viewBox="0 0 24 24"><path d="M5 3h5v18H5zM14 3h5v18h-5z"/></svg>'};
function etat(){raconter();const on=!son.paused&&!son.ended;$("boule").classList.toggle("joue",on);$("play").innerHTML=on?IC.s:IC.p;
 if(enQuiz())return peindre();
 if(bz&&G&&G.ch&&!G.vu)$("info").textContent=bz.gagnant&&!on?"Relancez la musique pour rouvrir les buzzers.":"";
 if(mj&&G&&G.ch&&!G.vu){const l=parties(),t=l.filter(p=>p.par);if(t.length||!bz)$("info").textContent=t.length?t.map(p=>p.nom+" : "+p.par).join(". ")+(t.length<l.length?". Reste : "+l.filter(p=>!p.par).map(p=>p.nom.toLowerCase()).join(" et "):"")+".":""}
 if(G&&G.ch&&!G.vu)$("titre").textContent=on?"Écoutez bien…":bravo?"Bien joué "+bravo+" !":juge!==null&&!(bz&&bz.gagnant)?G.j[juge].nom+" répond":bz&&bz.gagnant?(bz.qui||bz.gagnant)+" a buzzé !":son.ended||son.currentTime>=limite()?"Alors, une idée ?":"Prêts ?";
 if(cfg.eq&&bz&&G&&G.ch&&!G.vu)$("artiste").textContent=bz.gagnant&&!on?"Pour "+bz.gagnant:aDeviner(CH[G.ch])}
["play","playing","pause","ended"].forEach(e=>son.addEventListener(e,etat));
/* timeupdate prend le relais quand l'onglet est en arrière-plan */
const borner=()=>{if(!son.paused&&son.currentTime>=limite())son.pause()};
son.addEventListener("timeupdate",borner);
(function b(){borner();if(son.duration&&!$("jeu").hidden)arc(qa?resteAn()/DUREEAN*100:qz?restant()/DUREE*100:Math.min(100,son.currentTime/Math.min(son.duration,limite())*100));requestAnimationFrame(b)})();
const libelle=()=>{$("passer").textContent=!marque()?"Changer de chanson":G.no>=G.total?"Voir le podium":"Chanson suivante";raconter()};
const annee=c=>c.d==="60"?"années 60 et avant":c.d==="10"?"depuis 2010":"années "+(c.d==="00"?"2000":c.d);
const decennie=c=>"la décennie"+({fi:" du film",di:" du film",se:" de la série",da:" de diffusion en France"}[c.th.mode]||"");
const aDeviner=c=>(c.th.q||"Quel titre, quel artiste ?")+(bonusDec()?" Et "+decennie(c)+" ?":"");
const credit=(c,r)=>c.th.mode&&c.th.mode!=="fi"?(c.sa&&c.th.mode!=="di"?"« "+c.st+" », ":"")+"interprété par "+r.artiste:"";
function dessiner(){const c=G.ch&&CH[G.ch],vu=G.vu,ti=$("titre"),bd=bonusDec();
 const an=c?annee(c):"";
 $("jeu").classList.toggle("finale",!!G.dbl);$("ou").textContent=(G.dbl?"Manche finale, points doublés. ":"")+"Chanson "+G.no+" sur "+G.total+(c?", "+(/^(di|fi)$/.test(c.th.id)?c.th.nom:c.th.nom[0].toLowerCase()+c.th.nom.slice(1))+(bd&&!vu?"":", "+an):"");
 $("boule").style.setProperty("--c",c?c.th.c:"var(--lueur)");
 $("play").style.backgroundImage=vu&&G.r.img?`linear-gradient(#0003,#0003),url("${encodeURI(G.r.img)}")`:"";
 $("play").disabled=$("debut").disabled=$("passer").disabled=!c;$("passer").hidden=vu;libelle();
 $("plus").hidden=!(cfg.intro&&c&&!vu&&G.pal<2);if(!$("plus").hidden){const n=PAL[G.pal+1][1]*fois();$("plus").textContent=(G.pal?"Tout l'extrait":"10 secondes")+", "+n+(n>1?" points":" point")}
 const der=G.no>=G.total;
 $("suite").disabled=!c;$("suite").textContent=vu?(der?"Voir le podium":"Chanson suivante"):"Révéler la réponse";$("suite").onclick=vu?()=>avancer(false):reveler;
 if(!c){ti.textContent="On cherche le disque…";$("artiste").textContent=$("info").textContent=""}
 else if(vu){ti.textContent=c.a;$("artiste").textContent=c.b;$("info").textContent=(bd?an[0].toUpperCase()+an.slice(1)+". ":"")+credit(c,G.r)}
 else{$("artiste").textContent=enQuiz()?"":aDeviner(c);$("info").textContent="";etat()}
 ti.className=vu&&c.a.length>22?"long":"";
 const k=G.j.length;$("joueurs").style.setProperty("--n",k>6?Math.ceil(k/2):k);
 const pts=[...(c?c.th.pts:["Titre","Artiste"]),...(bd?["Décennie"]:[])];
 $("jeu").classList.toggle("rangs2",k>6);$("joueurs").classList.toggle("trois",bd);$("jeu").classList.toggle("enquiz",enQuiz()&&!enAnnee());if(!enQuiz()||enAnnee())$("qcm").hidden=true;
 $("joueurs").classList.toggle("eqs",cfg.eq);$("joueurs").innerHTML=G.j.map((j,i)=>`<div class="joueur" style="--j:${j.c}"><div class="l"><span class="nom">${esc(j.nom)}</span><span class="sc"><button data-i="${i}" data-d="-1" aria-label="Retirer un point à ${esc(j.nom)}">−</button><b>${j.s}</b><button data-i="${i}" data-d="1" aria-label="Ajouter un point bonus à ${esc(j.nom)}">+</button></span></div>${cfg.eq&&bz?`<p class="mbr" data-n="${esc(j.nom)}"></p>`:""}${enQuiz()||enAnnee()?'<p class="etatq"></p>':`<div class="pts">${pts.map((p,x)=>`<button data-i="${i}" data-p="${x}" aria-pressed="${!!j.p[x]}" ${c?"":"disabled"}>${p}${(cfg.intro||G.dbl)&&c?" +"+(j.p[x]||valeur(x)):""}</button>`).join("")}</div>`}</div>`).join("");nommer();surligner();peindre();majAn()}
$("joueurs").onclick=e=>{const b=e.target.closest("button");if(!b)return;const j=G.j[b.dataset.i];
 if(b.dataset.d)j.s+=+b.dataset.d;else{const x=b.dataset.p;const v=j.p[x]||0;j.p[x]=v?0:valeur(x);j.s+=v?-v:j.p[x];b.setAttribute("aria-pressed",!!j.p[x]);if(cfg.intro||G.dbl)b.textContent=b.textContent.replace(/\d$/,j.p[x]||valeur(x));libelle()}
 if(mj)etat();const s=b.closest(".joueur").querySelector("b");s.textContent=j.s;s.classList.remove("pop");void s.offsetWidth;s.classList.add("pop");garder()};
function reveler(){if(!G.ch||G.vu)return;if(enQuiz())corriger();G.vu=true;oublier();fermer();dessiner();garder()}
const bascule=()=>{if(!G||!G.ch)return;ecoute=son.paused||son.ended;if(ecoute&&son.currentTime>=limite())son.currentTime=0;ecoute?son.play().catch(()=>{}):son.pause()};
$("play").onclick=bascule;
$("debut").onclick=()=>{ecoute=true;son.currentTime=0;son.play().catch(()=>{})};
$("plus").onclick=()=>{G.pal++;garder();dessiner();$("debut").click()};
$("passer").onclick=()=>avancer(true);
let sur=0;$("quitter").onclick=()=>{if(Date.now()-sur<4000){sur=0;$("quitter").textContent="Terminer la partie";finir()}else{sur=Date.now();$("quitter").textContent="Appuyez encore pour terminer";setTimeout(()=>$("quitter").textContent="Terminer la partie",4000)}};
/* Espace active le bouton choisi avec Tab ; sinon, même après un clic, c'est lecture ou pause */
let auClavier=false;addEventListener("pointerdown",()=>auClavier=false);
addEventListener("keydown",e=>{if(e.key==="Tab")auClavier=true;if($("jeu").hidden&&$("annonce").hidden||$("qr").open||$("qrmj").open||e.repeat||e.ctrlKey||e.metaKey)return;
 if(!$("annonce").hidden){if(e.key==="ArrowRight")$("partir").click();return}
 if(e.code==="Space"){if(auClavier&&document.activeElement.matches("button"))return;e.preventDefault();document.activeElement.blur();bascule()}
 else if(e.key==="ArrowRight"&&!$("suite").disabled)$("suite").click()});

/* la partie reste enregistrée au podium : recharger la page ne perd pas les scores */
function finir(){tour++;oublier();son.pause();fermer(true);suivante=null;noter(G);classer();G.fini=true;G.j.forEach(j=>j.p=[0,0]);garder();
 const o=[...G.j].sort((a,b)=>b.s-a.s);o.forEach(j=>j.rang=1+o.filter(x=>x.s>j.s).length);
 const g=o.filter(j=>j.rang===1).map(j=>j.nom);
 $("gagnant").textContent=o[0].s<=0?"Personne n'a marqué !":g.length===1?G.eq?"Victoire : "+g[0]+" !":g[0]+" remporte la partie !":g.length>3?"Égalité générale !":"Égalité entre "+g.slice(0,-1).join(", ")+" et "+g.at(-1)+" !";
 const tr=o.slice(0,3),ord=tr.length===3?[tr[1],tr[0],tr[2]]:tr;
 $("podium").innerHTML=ord.map(j=>`<div class="marche"><strong>${esc(j.nom)}</strong>${membres(j.nom).length?`<p>${esc(membres(j.nom).map(x=>x[1]).join(", "))}</p>`:""}<div class="gros" style="--j:${j.c};height:${(G.eq?[0,35,25,17]:[0,40,29,20])[j.rang]}vh">${j.s}<small>${Math.abs(j.s)>1?"points":"point"}</small></div></div>`).join("");
 $("reste").innerHTML=o.slice(3).map(j=>`<li>${j.rang}e ${esc(j.nom)}, ${j.s} pt${Math.abs(j.s)>1?"s":""}</li>`).join("");
 document.querySelectorAll(".flocon").forEach(x=>x.remove());
 if(!matchMedia("(prefers-reduced-motion:reduce)").matches)for(let i=0;i<45;i++){const f=document.createElement("i");f.className="flocon";f.style.cssText=`left:${Math.random()*100}%;--k:${COUL[i%10]};--d:${4+Math.random()*5}s;--r:-${Math.random()*9}s`;$("fin").append(f)}
 $("voirliste").hidden=!G.liste||!G.liste.length;voir("fin")}
$("revanche").onclick=()=>{try{localStorage.removeItem("bt2-partie")}catch{}accueil()};

