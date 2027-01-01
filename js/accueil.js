/* ===== Navigation ===== */
function voir(id){["accueil","jeu","fin","verif","chansons","palmares","perso","annonce"].forEach(x=>$(x).hidden=x!==id);scrollTo(0,0);raconter();if((cfg.quiz||cfg.pouce||cfg.an||cfg.finale||G&&G.dbl)&&bz)diffuser()}
const titres=t=>t.ch.filter(c=>cfg.decs.includes(c.d)&&!exclus.includes(c.id));
/* « Chansons de Noël » n'est proposé que dans son ambiance ; le choix enregistré est gardé pour y revenir. « Nos chansons » attend sa première chanson */
const proposes=()=>THEMES.filter(t=>t.id==="nc"?t.ch.length:t.id!=="no"||ambiance(cfg)==="noel");
const choisis=()=>proposes().filter(t=>cfg.themes.includes(t.id));
function disques(){const tout=cfg.decs.length===DECS.length;
 $("themes").innerHTML=proposes().map(t=>{const n=titres(t).length;return `<button class="theme" data-t="${t.id}" aria-pressed="${n>0&&cfg.themes.includes(t.id)}" ${n?"":"disabled"} style="--c:${t.c};--t:${t.t}"><span class="disque"></span><span class="poch"><span class="gros">${t.nom}</span><small>${n?n+" titre"+(n>1?"s":""):"Rien ici"}</small></span></button>`}).join("");
 $("decs").innerHTML=`<button data-d="*" aria-pressed="${tout}">Toutes</button>`+DECS.map(([d,n])=>`<button data-d="${d}" aria-pressed="${!tout&&cfg.decs.includes(d)}">${n}</button>`).join("");
 $("regles").innerHTML=[["dec","Bonus décennie"],["intro","Extrait court"],["buzz","Buzzers"],["quiz","Quiz"],["pouce","Coup de pouce"],["an","Année exacte"],["finale","Manche finale"]].map(([k,n])=>`<button data-k="${k}" aria-pressed="${k==="dec"?bonusDec():cfg[k]}" ${k==="dec"&&cfg.decs.length<2?"disabled":""}>${n}</button>`).join("");
 doubler();
 $("ambiances").innerHTML=Object.keys(AMBIANCES).map(a=>`<button data-a="${a}" aria-pressed="${a===ambiance(cfg)}">${AMBIANCES[a][0]}</button>`).join("");
 $("versperso").textContent=NC.ch.length?"Gérer nos chansons":"Ajouter nos chansons";
 $("titrejeu").placeholder=AMBIANCES[ambiance(cfg)][1];
 compter()}
/* nombre de chansons doublées, demandé seulement avec la manche finale */
function doubler(){$("finales").hidden=!cfg.finale;$("doubles").innerHTML=[1,2,3,5].map(x=>`<button data-n="${x}" aria-pressed="${cfg.doubles===x}">${x}</button>`).join("")}
$("doubles").onclick=e=>{const n=+e.target.dataset.n;if(!n)return;cfg.doubles=n;ecrire("bt2-cfg",cfg);doubler();$("doubles").querySelector(`[data-n="${n}"]`).focus({preventScroll:true})};
$("ambiances").onclick=e=>{const a=e.target.dataset.a;if(!a)return;cfg.ambiance=a;ecrire("bt2-cfg",cfg);habiller(cfg);disques();$("ambiances").querySelector(`[data-a="${a}"]`).focus({preventScroll:true})};
$("titrejeu").value=cfg.titre||"";
$("titrejeu").oninput=()=>{cfg.titre=$("titrejeu").value.trim();ecrire("bt2-cfg",cfg);habiller(cfg)};
function compter(){const n=choisis().reduce((a,t)=>a+titres(t).length,0);$("compte").textContent=n?n+" titre"+(n>1?"s":"")+" dans votre sélection"+(n<cfg.nb?", la partie sera plus courte que prévu":""):"Aucun titre dans votre sélection"}
/* « Toutes » puis un clic sur une décennie : on ne garde qu'elle ; les suivantes s'ajoutent */
$("decs").onclick=e=>{const d=e.target.dataset.d;if(!d)return;const T=DECS.map(x=>x[0]);
 if(d==="*")cfg.decs=T;else if(cfg.decs.length===T.length)cfg.decs=[d];else cfg.decs=cfg.decs.includes(d)?cfg.decs.filter(x=>x!==d):[...cfg.decs,d];
 if(!cfg.decs.length)cfg.decs=T;ecrire("bt2-cfg",cfg);disques();const b=$("decs").querySelector(`[data-d="${d}"]`);b&&b.focus({preventScroll:true})};
function accueil(){oublier();son.pause();fermer(true);jetonVerif++;tour++;voir("accueil");
 disques();
 [...$("mode").children].forEach(b=>b.setAttribute("aria-pressed",!!b.dataset.eq===cfg.eq));$("nom").placeholder=$("nom").ariaLabel=cfg.eq?"Nom de l'équipe":"Prénom";$("aideeq").hidden=!cfg.eq;$("liste").className=cfg.eq?"eqs":"";
 $("liste").innerHTML=cfg.noms.map(cfg.eq?ligneEquipe:(x,i)=>`<li style="--j:${COUL[i]}"><span>${esc(x)}</span><button data-i="${i}" aria-label="Retirer ${esc(x)}">✕</button></li>`).join("")||`<li class="vide">${cfg.eq?"Ajoutez de 2 à "+MAXEQ+" équipes.":"Ajoutez de 1 à 10 joueurs."}</li>`;nommer();
 $("nb").innerHTML=[10,15,20,30].map(x=>`<button data-n="${x}" aria-pressed="${cfg.nb===x}">${x}</button>`).join("");
 const p=lire("bt2-partie",null);$("encours").hidden=!p;const autre=!!p&&!!p.eq!==cfg.eq;$("reprendre").hidden=autre;$("versliste").hidden=!(p&&p.fini&&p.liste&&p.liste.length);
 $("go").className=p?"btn leger":"btn fort";$("go").textContent=p?"Nouvelle partie, scores à zéro":"Lancer la partie";
 if(p)$("scores").textContent=(p.fini?p.no+" chansons jouées. ":"Partie en pause, chanson "+p.no+" sur "+p.total+". ")+[...p.j].sort((a,b)=>b.s-a.s).map(j=>j.nom+" "+j.s).join(", ")+(autre?". Pour la continuer, choisissez « "+(p.eq?"En équipes":"Chacun pour soi")+" ».":"");
 $("msg").textContent=""}
$("themes").onclick=e=>{const b=e.target.closest("[data-t]");if(!b)return;const t=b.dataset.t,on=!cfg.themes.includes(t);
 cfg.themes=on?[...cfg.themes,t]:cfg.themes.filter(x=>x!==t);b.setAttribute("aria-pressed",on);ecrire("bt2-cfg",cfg);compter()};
$("nb").onclick=e=>{if(e.target.dataset.n){cfg.nb=+e.target.dataset.n;ecrire("bt2-cfg",cfg);[...$("nb").children].forEach(b=>b.setAttribute("aria-pressed",b===e.target));compter()}};
$("regles").onclick=e=>{const k=e.target.dataset.k;if(!k)return;cfg[k]=!cfg[k];
 /* le quiz ne se mélange ni aux buzzers, ni à l'extrait court, ni au coup de pouce ; celui-ci exclut aussi l'extrait court */
 if(cfg[k])({quiz:["buzz","intro","pouce"],buzz:["quiz"],intro:["quiz","pouce"],pouce:["quiz","intro"]}[k]||[]).forEach(x=>cfg[x]=false);
 ecrire("bt2-cfg",cfg);[...$("regles").children].forEach(b=>b.setAttribute("aria-pressed",b.dataset.k==="dec"?bonusDec():cfg[b.dataset.k]));doubler();buzzers(cfg[k]&&["buzz","quiz","pouce","an"].includes(k))};
$("ajout").onsubmit=e=>{e.preventDefault();const v=$("nom").value.trim();$("nom").focus();if(!v)return;
 if(cfg.eq&&cfg.noms.length>=MAXEQ){$("msg").textContent=MAXEQ+" équipes maximum.";return}
 if(cfg.noms.length>=10){$("msg").textContent="10 joueurs maximum. Regroupez-vous en équipes.";return}
 if(cfg.noms.some(x=>net(x)===net(v)&&x.toLowerCase()===v.toLowerCase())){$("msg").textContent=cfg.eq?"Ce nom est déjà pris.":"Ce prénom est déjà pris.";return}
 cfg.noms.push(v);ecrire("bt2-cfg",cfg);$("nom").value="";accueil();$("nom").focus()};
$("liste").onclick=e=>{const{t,v}=e.target.dataset;if(t){const n=cfg.noms[+t];cfg.tailles[n]=Math.min(MAXTEL,Math.max(1,taille(n)+ +v));ecrire("bt2-cfg",cfg);nommer();return}
 if(e.target.dataset.i){cfg.noms.splice(+e.target.dataset.i,1);ecrire("bt2-cfg",cfg);accueil()}};

