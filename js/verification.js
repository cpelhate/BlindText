/* ===== Vérification avant la soirée ===== */
$("retour").onclick=accueil;
$("versverif").onclick=async()=>{if(!choisis().length)return $("msg").textContent="Choisissez les disques à vérifier.";
 voir("verif");const jt=++jetonVerif,l=choisis().flatMap(t=>t.ch.filter(c=>cfg.decs.includes(c.d))),ul=$("vl");ul.innerHTML="";let ok=0,ko=0;
 grouper(l.map(c=>c.id));
 for(const c of l){let r;$("bilan").textContent=`${ok+ko} sur ${l.length} vérifiés, ${ko} introuvable${ko>1?"s":""}`;
  try{r=await trouver(c)}catch{if(jt===jetonVerif)$("bilan").textContent=panne().join(". ");return}
  if(jt!==jetonVerif)return;r?ok++:ko++;
  const li=document.createElement("li");if(!r||exclus.includes(c.id))li.className="non";
  li.innerHTML=`<div><b>${esc(c.a)}</b><small>${r?esc("Trouvé : "+r.titre+", "+r.artiste):"Introuvable, sera remplacé automatiquement"}</small></div>`+(r?`<button class="ec">Écouter</button><button class="ex">${exclus.includes(c.id)?"Remettre":"Retirer"}</button>`:"");
  if(r){li.querySelector(".ec").onclick=()=>{if(son.dataset.v===c.id&&!son.paused)return son.pause();son.dataset.v=c.id;son.src=r.url;son.play().catch(()=>{})};
   li.querySelector(".ex").onclick=e=>{const on=!exclus.includes(c.id);exclus=on?[...exclus,c.id]:exclus.filter(x=>x!==c.id);ecrire("bt2-exclus",exclus);li.className=on?"non":"";e.target.textContent=on?"Remettre":"Retirer"}}
  ul.prepend(li)}
 $("bilan").textContent=`Terminé : ${ok} extrait${ok>1?"s":""} prêt${ok>1?"s":""}, ${ko} introuvable${ko>1?"s":""}`};
