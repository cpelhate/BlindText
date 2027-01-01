const $=i=>document.getElementById(i), son=$("son");
const esc=s=>String(s).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const lire=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
const ecrire=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const telecharger=(nom,x)=>{const u=URL.createObjectURL(new Blob([JSON.stringify(x,null,1)],{type:"application/json"})),a=document.createElement("a");
 a.href=u;a.download=nom;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)};
let cfg=Object.assign({themes:["ch","no"],decs:DECS.map(d=>d[0]),nb:15,dec:false,intro:false,buzz:false,quiz:false,pouce:false,an:false,finale:false,doubles:3,mj:false,eq:false,reserve:[],tailles:{},noms:lire("bt-cfg",{}).noms||[]},lire("bt2-cfg",{})), cache=lire("bt2-cache",{}), exclus=lire("bt2-exclus",[]), joues=lire("bt2-joues",[]);
let G=null, suivante=null, tour=0, jetonVerif=0;

