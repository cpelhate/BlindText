/* ===== Maître du jeu sur téléphone (option) =====
   Le téléphone voit la réponse et demande des actions ; l'écran du salon reste seul arbitre.
   mj.invite : QR code en attente d'un téléphone. mj.prive : canal secret du maître du jeu actuel, à mj.la s'il est présent. */
let mj=null;
const secret=()=>[...crypto.getRandomValues(new Uint8Array(16))].map(x=>x.toString(16).padStart(2,"0")).join("");
const relais=acces=>AblyPubSub.createClient({authUrl:"/api/jeton",authParams:{id:"ecran",...acces},clientId:"ecran",queueMessages:false,echoMessages:false});
function informerMj(){[...$("meneur").children].forEach(b=>b.setAttribute("aria-pressed",!!b.dataset.mj===cfg.mj));
 $("salonmj").hidden=$("maitre").hidden=!mj;if(!mj)return $("qrmj").close();
 const t=mj.enligne===false?"Maître du jeu hors ligne, utilisez cet écran":mj.prive?mj.la?"Maître du jeu connecté":"Téléphone du maître du jeu déconnecté":mj.invite?"Pas encore de maître du jeu":"Connexion…";
 $("etatmj").textContent=$("maitre").textContent=t;$("maitre").disabled=$("montrermj").disabled=!mj.prive&&!mj.invite;
 $("montrermj").textContent=mj.prive?"Changer de maître du jeu":"Afficher le QR code";
 $("textemj").textContent=mj.prive?t+".":"Réservé au maître du jeu : les réponses s'afficheront sur ce téléphone. Un seul peut scanner.";
 $("changermj").hidden=!mj.prive;$("qrmjimage").hidden=!!mj.prive;
 if(!mj.prive&&mj.invite){const q=qrcode(0,"M");q.addData(new URL("maitre.html",location.href).href+"#"+mj.invite.code);q.make();$("qrmjimage").innerHTML=q.createSvgTag({scalable:true,margin:8})}}
/* ce que montre le téléphone ; les libellés viennent des boutons du salon */
const etape=()=>[tour,G.no,G.ch,G.vu,G.pal,juge,G.ch?parties().map(p=>+!!p.par).join(""):"",G.pouce,qa&&qa.id+"-"+qa.clos,+!!G.an].join();
function fiche(){const f={sit:"accueil",invite:mj.invite&&mj.invite.code};
 if(G&&G.fini&&["fin","chansons","palmares"].some(x=>!$(x).hidden))return{...f,sit:"podium",texte:$("gagnant").textContent};
 if(!$("annonce").hidden){const n=G.no-1;return{...f,sit:"finale",etape:etape(),ou:n+(n>1?" chansons jouées":" chanson jouée")+" sur "+G.total,texte:phraseFinale(),rang:classement().map(j=>j.nom+" "+j.s).join(", "),suite:$("partir").textContent}}
 if($("jeu").hidden||!G)return f;
 const c=G.ch&&CH[G.ch],s=G.no<G.total&&suivante&&suivante.x&&CH[suivante.x.id];
 Object.assign(f,{etape:etape(),ou:$("ou").textContent.replace("points doublés. C","c"),finale:etatFinale(),suite:$("suite").textContent});
 if(!c)return $("suite").disabled?{...f,sit:"recherche"}:{...f,sit:"panne",texte:$("titre").textContent+". "+$("artiste").textContent};
 return{...f,sit:G.vu?"revele":"chanson",titre:c.a,artiste:c.b,credit:credit(c,G.r),dec:annee(c),suivant:s?[s.a,s.b].filter(Boolean).join(", "):"",
  joue:!son.paused&&!son.ended,parties:parties(),juge:juge===null?null:{nom:G.j[juge].nom,buzz:!!bz&&!!bz.gagnant,qui:bz&&bz.gagnant?bz.qui:undefined},bravo,bloques:bloques(),
  joueurs:G.j.map(j=>({nom:j.nom,c:j.c,s:j.s,tel:(cfg.buzz||cfg.quiz)&&!!bz&&!!bz.enligne&&!!bz.pris[j.nom]})),passer:G.vu?null:$("passer").textContent,plus:$("plus").hidden?null:$("plus").textContent,quiz:ficheQuiz(),pouce:fichePouce(),annee:ficheAn()}}
/* regroupe les changements simultanés et n'envoie que ce qui a changé */
let conte=false;
function raconter(tout){if(!mj||!mj.prive)return;if(tout)mj.dit="";if(conte)return;conte=true;
 Promise.resolve().then(()=>{conte=false;const m=mj;if(!m||!m.prive)return;const f=fiche(),t=JSON.stringify(f);if(t===m.dit)return;
  m.dit=t;m.prive.canal.publish("etat",f).catch(()=>{m.dit=""})})}
/* un ordre passe par le bouton du salon ; s'il vise une étape dépassée, il est ignoré */
function obeir({action,etape:e,i,d,ok}){
 if(action==="inviter")return inviter(mj);
 if(action==="annuler")desinviter(mj);
 else if(action==="point"){if(!$("jeu").hidden&&G)cliquer(`[data-i="${+i}"][data-d="${d>0?1:-1}"]`)}
 else if(!$("jeu").hidden&&G&&e===etape()){
  if(action==="designer"){if(!enQuiz()&&G.ch&&!G.vu&&juge===null&&G.j[i]&&!reste(G.j[i].nom))interroger(i)}
  else if(action==="juger"){if(juge!==null&&Array.isArray(ok))juger(ok)}
  else if(action==="faux"){if(juge!==null)refuser()}
  else if(action==="erreur"){if(juge!==null)relancer()}
  else if(action==="lire"||action==="pause"){if((action==="pause")===(!son.paused&&!son.ended))bascule()}
  else{const b=$({suite:"suite",passer:"passer",reecouter:"debut",plus:"plus",pouce:"pouce",sanspouce:"sanspouce",annee:"lancean"}[action]);if(b&&!b.disabled&&!b.hidden)b.click()}}
 else if(!$("annonce").hidden&&e===etape()&&action==="suite")$("partir").click();
 raconter(true)}
function desinviter(m){if(m.invite){m.invite.client.close();m.invite=null}}
async function inviter(m){const s=secret(),h=new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s)));if(m!==mj)return;
 desinviter(m);const code=[...h.slice(0,16)].map(x=>x.toString(16).padStart(2,"0")).join(""),c=relais({salon:s}),k=c.channels.get("mji:"+code);
 m.invite={code,client:c};
 k.subscribe("prendre",x=>{const cle=x.data&&x.data.cle;if(m!==mj||!m.invite||m.invite.client!==c||!/^[0-9a-f]{32}$/.test(cle))return;
  desinviter(m);congedier(m);ecrire("bt2-mj",{cle,fin:Date.now()+432e5});relier(m,cle);$("qrmj").close()}).catch(()=>{});
 c.connection.on(e=>{if(m!==mj||!m.invite||m.invite.client!==c||e.current==="connecting")return;
  if(!m.prive){m.enligne=e.current==="connected";informerMj()}if(e.current==="connected")k.attach().catch(()=>{})});
 informerMj();raconter()}
/* l'ancien maître du jeu perd tout accès : son canal ne sert plus */
function congedier(m){const p=m.prive;if(!p)return;m.prive=null;m.la=false;try{localStorage.removeItem("bt2-mj")}catch{}
 p.canal.publish("fini",{}).catch(()=>{}).then(()=>p.client.close())}
function relier(m,cle){const c=relais({prive:cle}),k=c.channels.get("mj:"+cle),p=m.prive={client:c,canal:k},ici=()=>m===mj&&m.prive===p;m.la=false;m.dit="";
 const presence=async()=>{try{const l=await k.presence.get();if(ici())m.la=l.some(x=>x.clientId!=="ecran")}catch{}if(ici()){informerMj();raconter(true)}};
 k.subscribe("ordre",x=>{if(ici())obeir(x.data)}).catch(()=>{});
 k.presence.subscribe(presence).catch(()=>{});
 c.connection.on(e=>{if(!ici()||e.current==="connecting")return;m.enligne=e.current==="connected";informerMj();
  if(m.enligne)k.attach().then(()=>k.presence.enter()).then(presence).catch(()=>{})});
 informerMj()}
async function maitre(montrer){
 if(!cfg.mj){const m=mj;mj=null;informerMj();if(m){desinviter(m);congedier(m)}return}
 if(mj)return;
 const m=mj={invite:null,prive:null,la:false,enligne:null,dit:""};informerMj();
 try{await biblis()}catch{if(m===mj){m.enligne=false;informerMj()}return}
 if(m!==mj)return;
 const v=lire("bt2-mj",null);if(v&&v.fin>Date.now())relier(m,v.cle);else await inviter(m);
 if(montrer&&m===mj&&m.invite)$("qrmj").showModal()}
$("meneur").onclick=e=>{const v=e.target.dataset.mj;if(v===undefined||!!v===cfg.mj)return;cfg.mj=!!v;ecrire("bt2-cfg",cfg);maitre(true)};
$("changermj").onclick=async()=>{const m=mj;congedier(m);await inviter(m)};
$("montrermj").onclick=async()=>{if(mj.prive)await $("changermj").onclick();$("qrmj").showModal()};
$("maitre").onclick=()=>$("qrmj").showModal();
addEventListener("online",()=>{if(mj&&!mj.prive&&!mj.invite){mj=null;maitre()}});

accueil();buzzers();maitre();
