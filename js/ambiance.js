/* ===== Ambiances =====
   Chargé dans l'en-tête, avant l'affichage, pour ne pas montrer un instant les couleurs d'une autre ambiance.
   [nom, titre du jeu, puis les couleurs dans l'ordre de TEINTES] */
/* fond, carte, texte sur couleur claire ou vive, titre et choix actif, vinyle et ombre, sous-titre, texte discret */
const TEINTES=["--neige","--menthe","--nuit","--mandarine","--lueur","--cyan","--pin"];
const AMBIANCES={
 annee:["Toute l'année","Le grand blind test","#2a0b6b","#3d1490","#1d0640","#ffe83d","#ff2fa0","#5ff0ff","#cdb0ff"],
 noel:["Noël","Le blind test de Noël","#5c0a2c","#7d1440","#2e0315","#ffe83d","#2fd67b","#9dffb8","#ffb3c9"],
 anniv:["Anniversaire","Le blind test d'anniversaire","#6b0a5c","#8c1679","#330329","#ffe83d","#ff7a00","#ffc06b","#ffb0ee"],
 ete:["Été","Le blind test de l'été","#073a7a","#0f52a0","#031c40","#ffe83d","#ff6a3d","#6ff3e0","#a9d6ff"]};
/* tant que rien n'est choisi, la date décide */
const ambiance=c=>AMBIANCES[c.ambiance]?c.ambiance:new Date().getMonth()===11?"noel":"annee";
function habiller(c){if(!c)try{c=JSON.parse(localStorage.getItem("bt2-cfg"))||{}}catch{c={}}
 const[,titre,...couleurs]=AMBIANCES[ambiance(c)],h=document.getElementById("nomjeu");
 TEINTES.forEach((t,i)=>document.documentElement.style.setProperty(t,couleurs[i]));
 document.title=c.titre||titre;if(h)h.textContent=c.titre||titre}
habiller();
