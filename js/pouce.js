/* ===== Coup de pouce (option) =====
   Après 30 secondes de musique sans rien de trouvé, la chanson passe en mode quiz (js/quiz.js).
   G.pouce : null tant qu'on attend, "non" si annulé pour cette chanson, "ouvert" une fois les choix affichés.
   ecoule : temps déjà compté, jamais enregistré ; poser() le remet à zéro. */
const ATTENTE=30000;
let ecoule=0,dernierTic=Date.now(),ditPouce="";
const pouceAttendu=()=>cfg.pouce&&!!G&&!!G.ch&&!G.vu&&!G.pouce&&!$("jeu").hidden&&!marque();
const onRepond=()=>juge!==null||!!bz&&!!bz.gagnant;
const unTelephone=()=>!!bz&&!!bz.enligne&&G.j.some(j=>present(j.nom));
/* le compte suit la musique, et continue si l'extrait se termine avant */
const pouceAvance=()=>!onRepond()&&(son.ended||!son.paused&&son.currentTime>0);
function suivrePouce(){const t=Date.now(),dt=Math.min(1500,t-dernierTic),oui=pouceAttendu();dernierTic=t;$("pouces").hidden=!oui;
 const la=oui&&unTelephone(),va=oui&&pouceAvance();
 if(oui){if(va)ecoule+=dt;const s=Math.ceil(Math.max(0,ATTENTE-ecoule)/1000);
  if(va&&!s&&la)return lancerPouce();
  $("pouce").disabled=!la||onRepond();
  $("attente").textContent=!s&&!la?"Coup de pouce dès qu'un téléphone est connecté":s<=15?"Coup de pouce dans "+s+" seconde"+(s>1?"s":""):""}
 const e=[oui,la,va,ecoule>=ATTENTE].join();if(e!==ditPouce){ditPouce=e;raconter()}}
/* après le chargement : raconter() est dans maitre.js, le dernier fichier */
addEventListener("load",()=>setInterval(suivrePouce,200));
function lancerPouce(){G.pouce="ouvert";G.qcm=proposer(CH[G.ch]);G.rep=null;$("pouces").hidden=true;
 oublier();poser();fermer(true);dessiner();garder();
 /* la pause garantit un nouvel événement « playing », qui ouvre la question */
 ecoute=true;son.pause();son.currentTime=0;son.play().catch(()=>{})}
$("pouce").onclick=()=>{if(pouceAttendu()&&unTelephone()&&!onRepond())lancerPouce()};
$("sanspouce").onclick=()=>{if(!pouceAttendu())return;G.pouce="non";garder();suivrePouce()};
/* pour le téléphone du maître du jeu */
const fichePouce=()=>pouceAttendu()&&!onRepond()?{reste:Math.max(0,ATTENTE-ecoule),marche:pouceAvance(),tel:unTelephone()}:undefined;
