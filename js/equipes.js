/* ===== Vraies équipes (option) =====
   En équipes, cfg.noms contient les équipes et cfg.reserve garde la liste de l'autre mode.
   bz.eq : équipe -> [[identifiant du téléphone, prénom], …], par ordre d'arrivée. Le premier est le capitaine :
   lui seul figure dans bz.pris, donc lui seul répond au quiz. Tous peuvent buzzer. */
const MAXEQ=6,MAXTEL=8;
const membres=n=>cfg.eq&&bz&&bz.eq[n]||[];
const taille=n=>cfg.tailles[n]||2;
const telephones=n=>n+" téléphone"+(n>1?"s":"");
const relies=()=>cfg.eq?cfg.noms.reduce((a,n)=>a+membres(n).length,0):Object.keys(bz.pris).length;
/* à qui est ce téléphone : [joueur ou équipe, prénom en équipes] */
function porteur(id){if(!cfg.eq)return[Object.keys(bz.pris).find(n=>bz.pris[n]===id)];
 for(const n of cfg.noms)for(const[t,p]of membres(n))if(t===id)return[n,p];return[]}
/* enregistré avec le code de la partie, pour retrouver les capitaines si l'écran est rechargé */
function capitaines(b){for(const n in b.eq)if(!cfg.noms.includes(n)||!b.eq[n].length)delete b.eq[n];
 b.pris=Object.fromEntries(Object.entries(b.eq).map(([n,l])=>[n,l[0][0]]));ecrire("bt2-buzz",{...lire("bt2-buzz",{}),eq:b.eq})}
const partir=id=>{for(const n in bz.eq)bz.eq[n]=bz.eq[n].filter(x=>x[0]!==id)};
function arriver(id,{nom,p}){if(!cfg.noms.includes(nom))return regrouper();p=typeof p==="string"?p.trim().slice(0,14):"";const l=membres(nom),i=l.findIndex(x=>x[0]===id);
 if(p&&!l.some(x=>x[0]!==id&&x[1].toLowerCase()===p.toLowerCase())&&(i>=0||l.length<MAXTEL)){
  if(i>=0)l[i][1]=p;else{partir(id);bz.eq[nom]=[...l,[id,p]]}capitaines(bz)}
 regrouper()}
function promouvoir(nom,id){const l=membres(nom),x=l.find(x=>x[0]===id);if(x)bz.eq[nom]=[x,...l.filter(y=>y!==x)];diffuser()}
/* toute une famille arrive en même temps : un seul envoi pour tous */
let groupe=0;
function regrouper(){if(!groupe)groupe=setTimeout(()=>{groupe=0;if(bz)diffuser()},100)}

/* écran du salon */
const ligneEquipe=(x,i)=>`<li style="--j:${COUL[i]}"><span>${esc(x)}</span><div class="taille"><button data-t="${i}" data-v="-1" aria-label="Un joueur de moins dans ${esc(x)}">−</button><b></b><button data-t="${i}" data-v="1" aria-label="Un joueur de plus dans ${esc(x)}">+</button></div><button data-i="${i}" aria-label="Retirer ${esc(x)}">✕</button><small class="mbr" data-n="${esc(x)}"></small></li>`;
function nommer(){if(!cfg.eq)return;
 $("aideeq").textContent=bz||!cfg.noms.length?"":"Pour jouer avec vos téléphones, activez Buzzers, Quiz, Coup de pouce ou Année exacte.";
 [...$("liste").querySelectorAll(".taille")].forEach((e,i)=>{e.hidden=!cfg.quiz;e.children[1].textContent=taille(cfg.noms[i])+" joueur"+(taille(cfg.noms[i])>1?"s":"")});
 document.querySelectorAll(".mbr").forEach(e=>{const n=e.dataset.n,l=membres(n).map(x=>x[1]);
  e.textContent=!bz?"":!e.closest("#liste")?l.join(", "):(cfg.quiz?l.length+" sur "+taille(n):l.length?telephones(l.length):"Aucun téléphone")+(l.length?" : "+l.map((p,i)=>p+(i?"":" (capitaine)")).join(", "):"")})}
$("mode").onclick=e=>{const v=e.target.dataset.eq;if(v===undefined||!!v===cfg.eq)return;
 cfg.eq=!!v;[cfg.noms,cfg.reserve]=[cfg.reserve,cfg.noms];if(bz){bz.pris={};bz.eq={}}ecrire("bt2-cfg",cfg);accueil()};
