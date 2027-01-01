/* ===== Buzzers sur téléphone (option) =====
   L'écran principal est seul arbitre : il retient le premier appui reçu pour la manche en cours.
   Une manche = une ouverture des buzzers. bz.pris : nom du joueur -> identifiant de son téléphone. */
let bz=null;
const charger1=(src,integrity)=>new Promise((ok,ko)=>{const s=document.createElement("script");
 Object.assign(s,{src,integrity,crossOrigin:"anonymous",onload:ok,onerror:()=>{s.remove();ko(Error("réseau"))}});document.head.append(s)});
/* le code sert 12 heures, pour ne pas rescanner entre deux parties ; ni 0/O ni 1/I */
function codeBuzz(){const v=lire("bt2-buzz",null);if(v&&v.fin>Date.now())return v.code;
 const l="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",code=[...crypto.getRandomValues(new Uint8Array(6))].map(x=>l[x%32]).join("");
 ecrire("bt2-buzz",{code,fin:Date.now()+432e5});return code}
const service=()=>cfg.quiz?"Quiz":cfg.buzz?"Buzzers":cfg.pouce?"Coup de pouce":"Année exacte";
function informer(){nommer();majAn();$("salon").hidden=$("buzzers").hidden=!bz;if(!bz)return $("qr").close();const n=Object.keys(bz.pris),k=relies();
 $("telephones").textContent=bz.enligne?n.length?cfg.eq?telephones(k)+" connecté"+(k>1?"s":""):"Connectés : "+n.join(", "):"Aucun téléphone connecté":bz.enligne===null?"Connexion des "+(cfg.buzz?"buzzers…":"téléphones…"):service()+" hors ligne"+(cfg.quiz?".":", le jeu continue sans.");
 $("buzzers").textContent=bz.enligne?(cfg.buzz?"Buzzers : ":"Téléphones : ")+(cfg.eq?cfg.buzz?telephones(k):k:n.length+" sur "+cfg.noms.length):service()+" hors ligne";$("qrbut").textContent="Scannez pour "+(cfg.buzz?"buzzer":"répondre")+" avec votre téléphone";$("montrerqr").disabled=$("buzzers").disabled=!bz.canal}
function surligner(){if(!G||$("jeu").hidden)return;clearTimeout(horloge);
 [...$("joueurs").children].forEach((x,i)=>{const j=G.j[i],r=reste(j.nom);x.classList.toggle("buzz",!G.vu&&(juge===i||!!bz&&!!bz.gagnant&&j.nom===bz.gagnant));x.querySelector(".nom").textContent=r?"Bloqué "+Math.ceil(r/1000)+" s":j.nom});
 if(Object.keys(bloques()).length)horloge=setTimeout(surligner,250)}
async function diffuser(b=bz){if(cfg.eq)capitaines(b);else for(const n in b.pris)if(!cfg.noms.includes(n))delete b.pris[n];informer();if(b===bz&&enQuiz()){peindre();raconter()}
 if(b.canal)try{await b.canal.publish("etat",{noms:cfg.noms,pris:{...b.pris},manche:b.manche,ouvert:b.ouvert,gagnant:b.gagnant,bloques:bloques(),quiz:etatQuiz(),an:messageAn(),finale:etatFinale(),...(cfg.eq&&{eq:b.eq,cap:cfg.quiz||cfg.pouce||cfg.an,qui:b.qui,quiId:b.quiId})})}catch{}}
const etatFinale=()=>!$("annonce").hidden?"La manche finale va commencer":!$("jeu").hidden&&G&&G.dbl?"Points doublés":undefined;
function fermer(oublier){if(!bz)return;bz.ouvert=false;if(oublier)bz.gagnant=null;diffuser()}
son.addEventListener("play",()=>{if(!bz||enQuiz()||bz.ouvert||$("jeu").hidden||!G||!G.ch||G.vu)return;if(!cfg.buzz)return void diffuser();
 bz.manche=Date.now();bz.ouvert=true;bz.gagnant=null;surligner();diffuser()});
function recu(m){const[nom,qui]=porteur(m.clientId),chef=!!nom&&bz.pris[nom]===m.clientId;
 if(cfg.eq&&m.name==="rejoindre")arriver(m.clientId,m.data||{});
 else if(cfg.eq&&m.name==="quitter"){partir(m.clientId);diffuser()}
 else if(m.name==="capitaine"){if(cfg.eq&&chef&&m.data)promouvoir(nom,m.data.a)}
 else if(m.name==="rejoindre"){const n=m.data.nom;if(n!==nom&&cfg.noms.includes(n)&&!bz.pris[n]){delete bz.pris[nom];bz.pris[n]=m.clientId}diffuser()}
 else if(m.name==="quitter"){delete bz.pris[nom];diffuser()}
 else if(m.name==="repondre"){if(chef&&m.data)repondre(nom,m.data)}
 else if(m.name==="annee"){if(chef&&m.data)repondreAn(nom,m.data)}
 else if(m.name==="buzz"&&nom&&reste(nom))diffuser();
 else if(m.name==="buzz"&&nom&&bz.ouvert&&m.data.manche===bz.manche){bz.gagnant=nom;bz.qui=qui;bz.quiId=m.clientId;if(mj)juge=G.j.findIndex(j=>j.nom===nom);ecoute=false;son.pause();$("qr").close();fermer();etat();surligner()}}
/* un téléphone arrive ou part : on libère les noms des absents, puis tout le monde reçoit l'état */
async function presents(b){try{const la=new Set((await b.canal.presence.get()).map(m=>m.clientId));if(cfg.eq)for(const n in b.eq)b.eq[n]=b.eq[n].filter(x=>la.has(x[0]));for(const n in b.pris)if(!la.has(b.pris[n]))delete b.pris[n]}catch{}
 if(b===bz)cfg.eq?regrouper():diffuser()}
let libs=null;
const biblis=()=>libs||(libs=Promise.all([window.AblyPubSub||charger1("https://cdn.jsdelivr.net/npm/@ably/pubsub-device@3.4.1/dist/cdn/ably.min.js","sha384-gyMHAj+nmOTde/FHWWf17tE9eooMIcHkGn2VOY3MEd7ElnIU3VJTSkfxCmJ8J7om"),
 window.qrcode||charger1("https://cdn.jsdelivr.net/npm/qrcode-generator@2.0.4/dist/qrcode.js","sha384-e9EFD6BGC90bkW9aDV5xbbBfzwN7G8YImHao2lfLVKV/hPB0E0go+H3I64h7oHtA")]).catch(e=>{libs=null;throw e}));
async function buzzers(montrer){
 if(!cfg.buzz&&!cfg.quiz&&!cfg.pouce&&!cfg.an){const v=bz;bz=null;informer();if(v&&v.canal){await v.canal.publish("etat",{noms:[],pris:{},manche:0,ouvert:false,gagnant:null}).catch(()=>{});v.client.close()}return}
 if(bz)return void diffuser();
 const b=bz={code:codeBuzz(),pris:{},eq:cfg.eq&&lire("bt2-buzz",{}).eq||{},manche:0,ouvert:false,gagnant:null,enligne:null,canal:null};informer();
 try{await biblis()}
 catch{if(b===bz){b.enligne=false;informer()}return}
 if(b!==bz)return;
 const adresse=new URL("buzzer.html",location.href).href,q=qrcode(0,"M");q.addData(adresse+"#"+b.code);q.make();
 $("qrimage").innerHTML=q.createSvgTag({scalable:true,margin:8});$("qrtexte").textContent=b.code;$("qradresse").textContent=adresse.replace(/^https?:\/\//,"");
 b.client=AblyPubSub.createClient({authUrl:"/api/jeton",authParams:{code:b.code,id:"ecran"},clientId:"ecran",queueMessages:false,echoMessages:false});
 b.canal=b.client.channels.get("bt:"+b.code);
 b.canal.subscribe(["rejoindre","quitter","buzz","repondre","annee","capitaine"],m=>{if(b===bz)recu(m)}).catch(()=>{});
 b.canal.presence.subscribe(()=>presents(b)).catch(()=>{});
 b.client.connection.on(e=>{if(b!==bz||e.current==="connecting")return;b.enligne=e.current==="connected";informer();
  if(b.enligne)b.canal.attach().then(()=>presents(b)).catch(()=>{})});
 informer();if(montrer)$("qr").showModal()}
$("montrerqr").onclick=$("buzzers").onclick=()=>$("qr").showModal();
/* page ouverte sans Internet : on réessaie dès que la connexion revient */
addEventListener("online",()=>{if(bz&&!bz.canal){bz=null;buzzers()}});

