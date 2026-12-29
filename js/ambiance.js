/* ===== Ambiances =====
   Chargé dans l'en-tête, avant l'affichage, pour ne pas montrer un instant les couleurs d'une autre ambiance.
   [nom, titre du jeu, puis les couleurs dans l'ordre de TEINTES] */
const TEINTES=["--pin","--neige","--menthe","--encre","--mandarine","--trait","--anneau","--aide"];
const AMBIANCES={
 annee:["Toute l'année","Le grand blind test","#3d2f7d","#f7f5fd","#e0daf7","#1b1440","#ffb02e","#c3bbe6","#cfc8ee","#5d5580"],
 noel:["Noël","Le blind test de Noël","#0d4a3c","#f4faf6","#cfeee0","#0a2a22","#ffb02e","#a9c9bd","#b9d8cc","#4d6b61"],
 anniv:["Anniversaire","Le blind test d'anniversaire","#8a1f55","#fff6f9","#fbd9e6","#3a0a22","#ffb02e","#e5b3c9","#efc4d6","#7d5068"],
 ete:["Été","Le blind test de l'été","#0b4f6c","#f2fafd","#cdeaf5","#06283a","#ffd23f","#a3cfe0","#b5dbe9","#48697a"]};
/* tant que rien n'est choisi, la date décide */
const ambiance=c=>AMBIANCES[c.ambiance]?c.ambiance:new Date().getMonth()===11?"noel":"annee";
function habiller(c){if(!c)try{c=JSON.parse(localStorage.getItem("bt2-cfg"))||{}}catch{c={}}
 const[,titre,...couleurs]=AMBIANCES[ambiance(c)],h=document.getElementById("nomjeu");
 TEINTES.forEach((t,i)=>document.documentElement.style.setProperty(t,couleurs[i]));
 document.title=c.titre||titre;if(h)h.textContent=c.titre||titre}
habiller();
