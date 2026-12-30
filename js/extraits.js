/* ===== Recherche des extraits : Apple d'abord, Deezer en secours ===== */
let bloque=window!==window.top;
document.addEventListener("securitypolicyviolation",()=>bloque=true);
const panne=()=>bloque?["Ouvrez le fichier dans Chrome","L'aperçu bloque la musique. Téléchargez le fichier, puis double-cliquez dessus dans vos Téléchargements."]
 :!navigator.onLine?["Pas de connexion","Vérifiez Internet, puis réessayez."]
 :["Musique bloquée","Internet marche, mais Apple et Deezer ne répondent pas. Désactivez le bloqueur de publicité pour cette page, puis réessayez."];
let n=0;
function jsonp(url){return new Promise((ok,ko)=>{
 const f="bt_cb"+(++n), s=document.createElement("script");
 const fin=()=>{clearTimeout(t);s.remove();window[f]=()=>{}};
 const t=setTimeout(()=>{fin();ko(Error("délai"))},9000);
 window[f]=d=>{fin();ok(d)}; s.onerror=()=>{fin();ko(Error("réseau"))};
 s.src=url+"&callback="+f; document.head.append(s)})}
let dernier=0, file=Promise.resolve();
const cadence=()=>file=file.then(async()=>{const a=dernier+3100-Date.now();if(a>0)await new Promise(r=>setTimeout(r,a));dernier=Date.now()});
const net=s=>(s||"").toLowerCase().replace(/œ/g,"oe").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g," ").trim();
const VIDE=new Set(["the","le","la","les","l","de","des","du","d","et","a","un","une","of","and","to","en"]);
function part(voulu,dans){const w=net(voulu).split(" ");let m=w.filter(x=>!VIDE.has(x));if(!m.length)m=w;
 const d=net(dans),mots=new Set(d.split(" "));
 if(d.replace(/ /g,"").includes(net(voulu).replace(/ /g,"")))return 1;
 return m.filter(x=>mots.has(x)).length/m.length}
const FAUX=/karaoke|tribute|made famous|style of|originally performed|instrumental|lullab|berceuse|8 bit|playback|ringtone|\bcovers?\b|hommage|orgel|music box|boite a musique|lo ?fi\b|version rock|\brave\b|afro house|millennials|rap generique|punk generique|punk 404|nightcore|phonk|chiptune|histoires audio|version chorale|epic version|trailer version/;
const ENF=/generique|dessin|anime|\btele|\btv\b|enfan|dorothee|minet|cartoon|manga|kids|club do|noam|bande originale|serie/;
const SER=/generique|theme|\btele|\btv\b|serie|bande originale|soundtrack|television|main title|feuilleton/;
const DIS=/disney|bande originale|soundtrack/;
function choisir(c,res){let top=null,max=0;const m=c.th.mode;
 res.forEach(r=>{if(!r.url)return;const tout=net(r.titre+" "+r.artiste+" "+r.album);
  if(FAUX.test(tout)||(/\bpiano\b/.test(tout)&&!/piano/.test(net(c.st))))return;
  let s;const t=part(c.st,r.titre);
  if(m==="di"){const f=part(c.b,r.album+" "+r.titre),o=DIS.test(tout);if(t<.7||(f<.6&&!o))return;s=t*2+f+(o?.7:0)}
  else if(c.sa){const a=part(c.sa,r.artiste);if(t<.6||a<.5)return;s=t*2+a+(m&&part(c.a,r.album)>=.6?.4:0)}
  else{if(t<1||!(m==="da"?ENF:SER).test(tout))return;s=3+(/generique|bande originale|original|minet|dorothee/.test(tout)?.3:0)}
  if(/\blive\b|remix|\bmix\b|acoustic|acoustique|en concert|en public|reloaded|rerecord|re record/.test(net(r.titre+" "+r.album)))s-=.8;
  if(/reprise/.test(net(r.titre)))s-=.5;
  /* pénalise les titres à rallonge, souvent une autre chanson */
  const vu=new Set(net(c.a+" "+c.b+" "+c.st).split(" "));
  s-=Math.min(.6,.12*net(r.titre.replace(/[(\[].*?[)\]]/g," ").split(" - ")[0]).split(" ").filter(x=>x&&!VIDE.has(x)&&!vu.has(x)).length);
  s-=(r.i||0)*.03;if(s>max){max=s;top=r}});
 return top}
const deApple=(x,i)=>({i,titre:x.trackName,artiste:x.artistName,album:x.collectionName,url:x.previewUrl,img:(x.artworkUrl100||"").replace("100x100","600x600")});
const deDeezer=(x,i)=>({i,dz:1,titre:x.title,artiste:x.artist&&x.artist.name,album:x.album&&x.album.title,url:x.preview,img:x.album&&x.album.cover_big});
/* l'enregistrement choisi dans « Nos chansons » ; null s'il n'existe plus */
async function exact(ref){const id=ref.slice(2);let r;
 if(ref[0]==="a"){await cadence();const[x]=(await jsonp("https://itunes.apple.com/lookup?id="+id+"&country=FR")).results||[];r=x&&deApple(x,0)}
 else{const x=await jsonp("https://api.deezer.com/track/"+id+"?output=jsonp");if(x.error&&x.error.code!==800)throw Error("réseau");r=!x.error&&deDeezer(x,0)}
 return r&&r.url?r:null}
/* renvoie l'extrait, null si introuvable ; lève une erreur si pas de réseau */
async function trouver(c){
 const k=cache[c.id];if(k&&k.fin>Date.now())return k.r;
 const q=encodeURIComponent(c.sa?c.st.replace(/[()]/g," ")+" "+c.sa:c.a+" générique");
 let r=null,rates=0,res=[],coupe=false;
 if(c.ref)try{r=await exact(c.ref)}catch{coupe=true}
 if(!r){await cadence();
 try{const d=await jsonp("https://itunes.apple.com/search?term="+q+"&country=FR&media=music&entity=song&limit=25");
  res=(d.results||[]).map(deApple);r=choisir(c,res)}catch{rates++}}
 /* dessins animés et Disney : on compare les deux catalogues pour éviter les reprises */
 if(!r||(c.th.mode&&c.th.mode!=="fi")){try{const d=await jsonp("https://api.deezer.com/search?q="+q+"&limit=25&output=jsonp");if(d.error)throw 0;
  res=res.concat((d.data||[]).map(deDeezer));r=choisir(c,res)}catch{rates++}}
 const deezer=!!(r&&r.dz);
 if(!r&&rates===2)throw Error("réseau");
 /* version de secours après une simple coupure : on redemandera l'enregistrement choisi */
 if((r||!rates)&&!coupe){cache[c.id]={r,fin:Date.now()+(deezer?6e5:2592e5)};ecrire("bt2-cache",cache)}
 return r}

