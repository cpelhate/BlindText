/* ===== Nos chansons =====
   bt2-perso : [{ref, a, b, d, an}], de la plus récente à la plus ancienne. ref = enregistrement choisi (a:… chez Apple, d:… chez Deezer),
   a = titre, b = artiste, d = décennie, an = année de sortie, facultative : elle fixe la décennie. Le fichier enregistré contient la même liste. */
const MAXPERSO=200,LONG=45,NC=THEMES.find(t=>t.id==="nc");
const anJuste=n=>Number.isInteger(n)&&n>=1900&&n<=new Date().getFullYear();
const decade=date=>{const a=parseInt(date,10);return!a?"":a<1970?"60":a<2000?String(a).slice(2,3)+"0":a<2010?"00":"10"};
/* un fichier peut venir de n'importe où : on ne garde que ce qui a exactement la forme attendue */
const valide=x=>{if(!x||typeof x.ref!=="string"||!/^[ad]:\d{1,15}$/.test(x.ref)||!DECS.some(d=>d[0]===x.d))return null;
 const[a,b]=[x.a,x.b].map(s=>typeof s==="string"?s.trim():"");return a&&b&&a.length<=LONG&&b.length<=LONG?{ref:x.ref,a,b,d:x.d,...(anJuste(x.an)&&decade(x.an)===x.d&&{an:x.an})}:null};
/* net() vide les titres écrits dans un autre alphabet */
const forme=s=>net(s)||s.trim().toLowerCase();
const memes=(a,b,x,y)=>forme(a)===forme(x)&&forme(b)===forme(y);
const deja=(x,l)=>l.some(y=>y.ref===x.ref||memes(x.a,x.b,y.a,y.b));
let perso=lire("bt2-perso",[]).map(valide).filter(Boolean),trouves=[],recherche=0;
function garnir(){NC.ch.forEach(c=>delete CH[c.id]);
 NC.ch=perso.map(({ref,a,b,d,an})=>{const id="nc:"+ref;return CH[id]={id,ref,th:NC,d,a,b,st:a,sa:b,an}})}
garnir();
function garderPerso(l){if(!perso.length&&l.length&&!cfg.themes.includes("nc")){cfg.themes=[...cfg.themes,"nc"];ecrire("bt2-cfg",cfg)}
 perso=l;ecrire("bt2-perso",perso);garnir()}
/* chanson corrigée ou retirée : l'extrait en réserve ne vaut plus, et une partie en pause sur elle reprendra à la suivante */
function delaisser(id){delete cache[id];ecrire("bt2-cache",cache);if(G&&G.ch===id)G.ch=null;
 const p=lire("bt2-partie",null);if(p&&p.ch===id){p.r=null;ecrire("bt2-partie",p)}}

/* « Titre (Live) - Remastered 2011 » : on propose « Titre » */
const nettoyer=t=>(t.replace(/(?!^)\s*[([].*?[)\]]/g,"").replace(/\s+-\s.*$/,"").trim()||t).slice(0,LONG).trim();
async function chercher(q){const e=encodeURIComponent(q);let l=[],rates=0;
 const ajouter=r=>{if(r.url&&r.titre&&r.artiste&&l.length<10&&!l.some(x=>memes(x.titre,x.artiste,r.titre,r.artiste)&&forme(x.album||"")===forme(r.album||"")))l.push(r)};
 await cadence();
 try{const d=await jsonp("https://itunes.apple.com/search?term="+e+"&country=FR&media=music&entity=song&limit=25");
  (d.results||[]).forEach((x,i)=>ajouter({...deApple(x,i),ref:"a:"+x.trackId,d:decade(x.releaseDate)}))}catch{rates++}
 if(l.length<3)try{const d=await jsonp("https://api.deezer.com/search?q="+e+"&limit=10&output=jsonp");if(d.error)throw 0;
  const n=l.length;(d.data||[]).forEach((x,i)=>ajouter({...deDeezer(x,i),ref:"d:"+x.id,d:""}));
  /* chez Deezer, la date n'est donnée que chanson par chanson */
  await Promise.all(l.slice(n).map(async r=>{try{r.d=decade((await jsonp("https://api.deezer.com/track/"+r.ref.slice(2)+"?output=jsonp")).release_date)}catch{}}))}catch{rates++}
 if(!l.length&&rates)throw Error("réseau");
 return l}

const dire=t=>$("msgperso").textContent=t;
const nomDec=d=>(DECS.find(x=>x[0]===d)||[])[1];
const piste=(x,bouton)=>`<li data-ref="${esc(x.ref)}"><button class="ec" aria-label="Écouter ${esc(x.a)}">${IC.p}</button><input class="a" maxlength="${LONG}" value="${esc(x.a)}" aria-label="Titre"><input class="b" maxlength="${LONG}" value="${esc(x.b)}" aria-label="Artiste"><input class="an" inputmode="numeric" maxlength="4" placeholder="Année" value="${x.an||""}" aria-label="Année, facultative"><select aria-label="Décennie">${x.d?"":'<option value="">Décennie ?</option>'}${DECS.map(([d,n])=>`<option value="${d}" ${d===x.d?"selected":""}>${n}</option>`).join("")}</select><button class="btn leger ok">${bouton}</button>${x.album?`<small>Album : ${esc(x.album)}</small>`:""}</li>`;
/* une année valable fixe la décennie ; an vaut 0 si elle ne l'est pas */
const saisie=li=>{const v=li.querySelector(".an").value.trim(),n=/^\d{4}$/.test(v)?+v:0,an=anJuste(n)?n:0,s=li.querySelector("select");if(an)s.value=decade(an);
 return{ref:li.dataset.ref,a:li.querySelector(".a").value.trim(),b:li.querySelector(".b").value.trim(),d:s.value,...(v&&{an})}};
function compterPerso(){const n=perso.length;$("nbperso").textContent=n?n+" chanson"+pluriel(n)+" dans votre disque":"Votre disque est vide";$("sauver").disabled=!n;
 [...$("trouves").children].forEach(li=>{const b=li.querySelector(".ok");b.disabled=perso.some(x=>x.ref===li.dataset.ref);b.textContent=b.disabled?"Ajoutée":"Ajouter"})}
function listerPerso(){$("mesch").innerHTML=perso.map(x=>piste(x,"Retirer")).join("");compterPerso();icones()}
$("versperso").onclick=()=>{recherche++;trouves=[];$("trouves").innerHTML=$("requete").value="";dire("");listerPerso();voir("perso");$("requete").focus()};
$("retourperso").onclick=()=>{demande++;recherche++;accueil()};

$("chercher").onsubmit=async e=>{e.preventDefault();const q=$("requete").value.trim();if(!q)return;
 const t=++recherche;dire("On cherche…");let l;
 try{l=await chercher(q)}catch{if(t===recherche)dire(panne().join(". "));return}
 if(t!==recherche)return;
 trouves=l;$("trouves").innerHTML=l.map(r=>piste({ref:r.ref,a:nettoyer(r.titre),b:r.artiste.slice(0,LONG).trim(),d:r.d,album:r.album},"Ajouter")).join("");compterPerso();icones();
 dire(l.length?l.length+" résultat"+pluriel(l.length)+". Écoutez, vérifiez la décennie, puis ajoutez.":"Aucun résultat. Vérifiez l'orthographe, ou essayez avec le titre seul.")};

/* un seul extrait à la fois, comme dans la liste de la partie */
const icones=()=>document.querySelectorAll("#perso li").forEach(li=>li.querySelector(".ec").innerHTML=!son.paused&&!son.ended&&"nc:"+li.dataset.ref===son.dataset.v?IC.s:IC.p);
["play","pause","ended"].forEach(e=>son.addEventListener(e,()=>{if(!$("perso").hidden)icones()}));
async function ecouter(ref){const id="nc:"+ref,t=++demande;if(son.dataset.v===id&&!son.paused)return son.pause();
 son.pause();let r=trouves.find(x=>x.ref===ref);
 if(!r)try{r=await trouver(CH[id])}catch{}
 if(t!==demande)return;if(!r)return dire("Extrait introuvable pour le moment.");
 son.dataset.v=id;son.src=r.url;son.play().catch(e=>{if(e.name==="NotSupportedError")dire("Cet extrait ne se lit pas. Essayez un autre résultat.")})}
/* deuxième appui dans les quatre secondes */
function confirme(b,texte){if(b.dataset.sur)return true;const avant=b.textContent;b.dataset.sur=1;b.textContent=texte;
 setTimeout(()=>{delete b.dataset.sur;if(b.textContent===texte)b.textContent=avant},4000);return false}
const manque=x=>!x.a||!x.b?"Il faut un titre et un artiste.":x.an===0?"L'année doit avoir 4 chiffres, de 1900 à aujourd'hui, ou rester vide.":!x.d?"Choisissez la décennie.":"";
$("trouves").onclick=e=>{const b=e.target.closest("button");if(!b)return;const x=saisie(b.closest("li"));
 if(b.matches(".ec"))return ecouter(x.ref);
 if(manque(x))return dire(manque(x));
 if(deja(x,perso))return dire("Cette chanson est déjà dans votre disque.");
 if(perso.length>=MAXPERSO)return dire(MAXPERSO+" chansons au plus. Retirez-en une pour en ajouter.");
 const c=Object.values(CH).find(c=>c.th!==NC&&c.sa&&memes(c.st,c.sa,x.a,x.b));
 if(c&&!confirme(b,"Ajouter quand même"))return dire("Cette chanson est déjà dans le disque « "+c.th.nom+" ».");
 delete cache["nc:"+x.ref];exclus=exclus.filter(i=>i!=="nc:"+x.ref);ecrire("bt2-exclus",exclus);
 garderPerso([x,...perso]);listerPerso();dire(x.a+" est ajoutée, "+annee(x)+".")};
$("mesch").onclick=e=>{const b=e.target.closest("button");if(!b)return;const li=b.closest("li"),ref=li.dataset.ref;
 if(b.matches(".ec"))return ecouter(ref);
 if(!confirme(b,"Appuyez encore"))return;
 const x=perso.find(x=>x.ref===ref);if(son.dataset.v==="nc:"+ref){demande++;son.pause()}
 garderPerso(perso.filter(y=>y!==x));delaisser("nc:"+ref);li.remove();compterPerso();dire(x.a+" est retirée.")};
$("trouves").onchange=e=>{if(e.target.matches(".an,select"))saisie(e.target.closest("li"))};
$("mesch").onchange=e=>{const li=e.target.closest("li"),x=saisie(li),avant=perso.find(y=>y.ref===x.ref);
 const non=manque(x)||(deja(x,perso.filter(y=>y!==avant))?"Cette chanson est déjà dans votre disque.":"");
 if(non){li.querySelector(".a").value=avant.a;li.querySelector(".b").value=avant.b;li.querySelector(".an").value=avant.an||"";return dire(non)}
 if(x.an&&e.target.matches("select"))return dire("La décennie suit l'année "+x.an+". Changez l'année, ou effacez-la.");
 garderPerso(perso.map(y=>y===avant?x:y));delaisser("nc:"+x.ref);dire(x.a+" est corrigée, "+annee(x)+".")};

$("sauver").onclick=()=>{const u=URL.createObjectURL(new Blob([JSON.stringify({version:1,chansons:perso},null,1)],{type:"application/json"})),a=document.createElement("a");
 a.href=u;a.download="nos-chansons.json";a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);dire("La liste est enregistrée dans vos téléchargements : nos-chansons.json.")};
$("ouvrir").onclick=()=>$("fichier").click();
$("fichier").onchange=async()=>{const f=$("fichier").files[0];if(!f)return;let l=null;
 try{if(f.size<1e6){const x=JSON.parse(await f.text());if(x.version===1&&Array.isArray(x.chansons))l=x.chansons.map(valide)}}catch{}
 $("fichier").value="";
 if(!l||!l.every(Boolean))return dire("Ce fichier n'est pas une liste de chansons du blind test, ou il est abîmé. Rien n'a changé.");
 const neuves=[];l.forEach(x=>{if(!deja(x,perso)&&!deja(x,neuves))neuves.push(x)});
 if(perso.length+neuves.length>MAXPERSO)return dire("Cette liste ferait dépasser "+MAXPERSO+" chansons. Rien n'a changé.");
 /* même enregistrement déjà là, sans année : on reprend celle du fichier, avec sa décennie */
 let c=0;const anciennes=perso.map(y=>{const x=!y.an&&l.find(x=>x.ref===y.ref&&x.an);return x?(c++,{...y,d:x.d,an:x.an}):y});
 garderPerso([...neuves,...anciennes]);listerPerso();
 const n=neuves.length,d=l.length-n;dire(n+" chanson"+pluriel(n)+" ajoutée"+pluriel(n)+(d?", "+d+" déjà présente"+pluriel(d):"")+(c?", "+c+" année"+pluriel(c)+" complétée"+pluriel(c):"")+".")};
