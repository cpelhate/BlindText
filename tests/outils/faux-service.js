/* Sert le site et imite Ably : mêmes appels que la vraie bibliothèque, et le serveur applique les droits signés dans le jeton.
   journal garde tout ce qui est distribué, pour vérifier qui a reçu quoi. */
const http=require("http"),fs=require("fs"),path=require("path"),{createHmac}=require("crypto");
module.exports=(racine,cleApi="app.k:secret")=>{process.env.ABLY_API_KEY=cleApi;const jeton=require(path.join(racine,"api/jeton.js"));
 const conns=new Map(),journal=[];let nb=0;
 const n=30*8000,wav=Buffer.alloc(44+n,128);wav.write("RIFF",0);wav.writeUInt32LE(36+n,4);wav.write("WAVEfmt ",8);wav.writeUInt32LE(16,16);wav.writeUInt16LE(1,20);wav.writeUInt16LE(1,22);wav.writeUInt32LE(8000,24);wav.writeUInt32LE(8000,28);wav.writeUInt16LE(1,32);wav.writeUInt16LE(8,34);wav.write("data",36);wav.writeUInt32LE(n,40);
 const lib=()=>{window.AblyPubSub={createClient(o){const st={cbs:[],subs:[],pres:[]};let conn=null,ferme=false,es,mort=false;
  const change=s=>{const p=connection.state;if(p===s)return;connection.state=s;st.cbs.forEach(f=>f({current:s,previous:p}))};
  const connection={state:"connecting",on:f=>st.cbs.push(f),ping:async()=>{if(connection.state!=="connected")throw 1}};
  /* une requête à la fois : comme Ably, les messages d'une connexion arrivent dans l'ordre */
  let file=Promise.resolve();const op=q=>{const r=file.then(()=>envoyer(q));file=r.catch(()=>{});return r};
  const envoyer=async(q)=>{if(connection.state!=="connected")throw Error("hors ligne");const r=await fetch("/faux/op",{method:"POST",body:JSON.stringify({conn,...q})});if(!r.ok)throw Error("refus "+await r.text());return r.json()};
  const ouvrir=async()=>{if(ferme||mort)return;change("connecting");try{const r=await fetch(o.authUrl+"?"+new URLSearchParams(o.authParams));if(!r.ok)throw 0;const t=await r.text();if(ferme)return;
   es=new EventSource("/faux/flux?t="+encodeURIComponent(t));es.onmessage=e=>{const m=JSON.parse(e.data);if(m.conn){conn=m.conn;change("connected");return}
    if(m.presence)st.pres.filter(x=>x.ch===m.ch).forEach(x=>x.f(m));else st.subs.filter(x=>x.ch===m.ch&&x.n.includes(m.name)).forEach(x=>x.f(m))};
   es.onerror=()=>{es.close();if(!ferme){change("disconnected");setTimeout(ouvrir,300)}}}catch{change("disconnected");setTimeout(ouvrir,300)}};
  addEventListener("offline",()=>{es&&es.close();change("disconnected")});addEventListener("online",ouvrir);ouvrir();
  return{connection,close(){ferme=true;es&&es.close();change("closed")},channels:{get:ch=>({
   subscribe:async(n,f)=>{st.subs.push({ch,n:[].concat(n),f})},publish:(name,data)=>op({op:"publish",ch,name,data}),attach:()=>op({op:"attach",ch}),
   presence:{enter:()=>op({op:"enter",ch}),get:()=>op({op:"get",ch}),subscribe:async f=>{st.pres.push({ch,f})}}})}}}}};
 const envoi=(c,m)=>c.res.write("data: "+JSON.stringify(m)+"\n\n");
 const diffuse=(ch,m,sauf)=>{for(const[i,c]of conns)if(i!==sauf&&c.att.has(ch)&&(c.cap[ch]||[]).includes(m.presence?"presence":"subscribe")){journal.push({vers:c.id,ch,name:m.name||"presence",data:m.data});envoi(c,{ch,...m})}};
 const part=i=>{const c=conns.get(i);if(!c)return;conns.delete(i);for(const ch of c.pres)diffuse(ch,{presence:"leave",clientId:c.id},i)};
 const srv=http.createServer((q,r)=>{const u=new URL(q.url,"http://x");
  if(u.pathname==="/api/jeton"){journal.push({jeton:u.search});q.query=Object.fromEntries(u.searchParams);return jeton(q,r)}
  if(u.pathname==="/faux/flux"){const[a,b,s]=u.searchParams.get("t").split(".");const cle=cleApi.split(":")[1];if(createHmac("sha256",cle).update(a+"."+b).digest("base64url")!==s)return r.writeHead(401).end();
   const p=JSON.parse(Buffer.from(b,"base64url")),i="c"+ ++nb;r.writeHead(200,{"Content-Type":"text/event-stream"});conns.set(i,{res:r,id:p["x-ably-clientId"],cap:JSON.parse(p["x-ably-capability"]),att:new Set,pres:new Set});envoi(conns.get(i),{conn:i});q.on("close",()=>part(i));return}
  if(u.pathname==="/faux/op"){let s="";q.on("data",d=>s+=d).on("end",()=>{const o=JSON.parse(s),c=conns.get(o.conn),non=m=>r.writeHead(403).end(m);if(!c)return non("connexion");const cap=c.cap[o.ch];if(!cap)return non("canal");let rep={};
    if(o.op==="attach")c.att.add(o.ch);
    else if(o.op==="publish"){if(!cap.includes("publish"))return non("publish");diffuse(o.ch,{name:o.name,data:o.data,clientId:c.id},o.conn)}
    else{if(!cap.includes("presence")||!c.att.has(o.ch))return non("presence");if(o.op==="enter"){c.pres.add(o.ch);diffuse(o.ch,{presence:"enter",clientId:c.id},null)}else rep=[...conns.values()].filter(x=>x.pres.has(o.ch)).map(x=>({clientId:x.id}))}
    r.end(JSON.stringify(rep))});return}
  if(u.pathname==="/son.wav"){const m=/bytes=(\d+)-(\d*)/.exec(q.headers.range||"");if(!m)return r.writeHead(200,{"Content-Type":"audio/wav","Accept-Ranges":"bytes","Content-Length":wav.length}).end(wav);const a=+m[1],b=m[2]?+m[2]:wav.length-1;return r.writeHead(206,{"Content-Type":"audio/wav","Accept-Ranges":"bytes","Content-Range":`bytes ${a}-${b}/${wav.length}`,"Content-Length":b-a+1}).end(wav.subarray(a,b+1))}
  const f=path.join(racine,u.pathname==="/"?"index.html":u.pathname);const type={".html":"text/html",".css":"text/css",".js":"text/javascript",".woff2":"font/woff2"}[path.extname(f)];if(!type||!fs.existsSync(f))return r.writeHead(404).end();r.writeHead(200,{"Content-Type":type}).end(fs.readFileSync(f))});
 return{srv,journal,conns,lib:"("+lib+")()"}};
