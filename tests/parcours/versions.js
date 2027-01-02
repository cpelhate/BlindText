/* Versions Apple fixées : demande groupée au lancement, replis quand Apple ou Deezer ne répondent pas. */
const { parcours, attendre } = require("../outils/navigateur.js");
parcours(async ({ ouvrir, controle }) => {
  /* numéros fabriqués : 900000 + rang du titre dans les Chansons et les Dessins animés */
  const rang = new Map(), appels = [];
  let manque = new Set(), coupeA = false, coupeD = false, lent = 0, casse = new Set();
  const js = (r, d) => r.fulfill({ contentType: "text/javascript", body: `${new URL(r.request().url()).searchParams.get("callback")}(${JSON.stringify(d)})` });
  const morceau = (id, titre, origine) => ({ trackId: id, trackName: titre, artistName: "Fixe " + id, collectionName: "Album", previewUrl: origine + "/son.wav?v=" + id });
  const s = await ouvrir("/index.html", { width: 1366, height: 768 }), origine = new URL(s.url()).origin;
  const lignes = await s.evaluate(() => ["ch", "da"].map(t => [t, THEMES.find(x => x.id === t).ch.map(c => c.id.slice(t.length + 1))]));
  let n = 900000; const fichier = lignes.map(([t, l]) => `${t}:\`${l.map(x => { rang.set(t + ":" + x, ++n); return n + " " + x }).join("\n")}\``).join(",\n");
  await s.context().route(/js\/versions\.js/, async r => { const vrai = await (await r.fetch()).text(); await r.fulfill({ contentType: "text/javascript", body: vrai.replace(/const VERSIONS=\{[\s\S]*?\n\};/, () => `const VERSIONS={\n${fichier}\n};`) }) });
  await s.context().route(/itunes\.apple\.com/, async r => {
    const u = new URL(r.request().url()), l = u.pathname === "/lookup"; appels.push({ d: "a", l, ids: (u.searchParams.get("id") || "").split(","), q: u.searchParams.get("term") });
    if (coupeA) return r.abort();
    if (lent) await new Promise(k => setTimeout(k, lent));
    if (!l) return js(r, { results: [{ ...morceau(1, u.searchParams.get("term"), origine), artistName: u.searchParams.get("term") + " générique", collectionName: "Générique" }] });
    js(r, { results: u.searchParams.get("id").split(",").filter(i => !manque.has(+i)).map(i => morceau(+i, "t", origine)) });
  });
  await s.context().route(/api\.deezer\.com/, r => { appels.push({ d: "d" }); const id = r.request().url().match(/track\/(\d+)/); coupeD ? r.abort() : js(r, id ? { id: +id[1], title: "t", artist: { name: "Deezer " + id[1] }, album: { title: "Album" }, preview: origine + "/son.wav?v=" + id[1] } : { data: [] }) });
  await s.context().route(/son\.wav\?v=/, r => casse.has(+r.request().url().split("v=")[1]) ? r.fulfill({ status: 404 }) : r.continue());
  const partie = async (themes = ["ch"], reglages = {}) => { appels.length = 0; await s.evaluate(c => { localStorage.clear(); localStorage.setItem("bt2-cfg", JSON.stringify(c)) }, { noms: ["Léa", "Papa"], nb: 10, themes, ...reglages }); await s.reload(); const t = Date.now(); await s.click("#go"); return t };
  const chanson = (no, ms = 6000) => attendre(() => s.evaluate(no => G && G.no === no && G.ch && { id: G.ch, artiste: G.r.artiste }, no), ms);
  const suite = async () => { await s.click("#suite"); await s.waitForTimeout(60); await s.click("#suite") };
  const fixee = c => c && c.artiste === "Fixe " + rang.get(c.id);
  const demandes = () => appels.filter(a => a.d === "a" && a.l), recherches = () => appels.filter(a => a.d === "a" && !a.l);

  let t = await partie(), c = await chanson(1);
  controle("première chanson : la version fixée", fixee(c), c);
  controle("243 titres : deux demandes groupées, sans doublon", demandes().length === 2 && demandes().every(a => a.ids.length <= 150) && new Set(demandes().flatMap(a => a.ids)).size === 243, demandes().map(a => a.ids.length));
  t = Date.now(); const jouees = [c]; for (let no = 2; no <= 6; no++) { await suite(); jouees.push(await chanson(no)) }
  controle("cinq chansons de suite sans attente, toutes fixées", jouees.every(fixee) && Date.now() - t < 5000, [Date.now() - t, jouees]);
  controle("aucune autre demande", appels.length === 2, appels.length);
  appels.length = 0; await s.reload(); await s.click("#reprendre"); await suite(); await chanson(7);
  controle("partie reprise : rien n'est redemandé", !appels.length, appels.length);
  await s.evaluate(() => { cache[G.pool[1]].r.artiste = "Ancienne"; cache[G.pool[1]].ref = undefined; ecrire("bt2-cache", cache) }); const ancienne = await s.evaluate(() => G.pool[1]);
  await s.reload(); await s.click("#reprendre");
  controle("version gardée d'avant le lot : remplacée", await attendre(() => s.evaluate(id => cache[id].r.artiste !== "Ancienne", ancienne)));

  coupeD = true; await partie(["da"]); c = await chanson(1);
  controle("Deezer fermé, dessins animés : version fixée, Deezer jamais appelé", fixee(c) && !appels.some(a => a.d === "d"), [c, appels.length]); coupeD = false;

  manque = new Set(rang.values()); await partie(["ch"]); c = await chanson(1, 15000);
  controle("versions disparues : recherche par titre", c && recherches().length >= 1, [c, appels.length]); manque = new Set();

  coupeA = coupeD = true; await partie(["ch"]);
  controle("tout coupé : message clair, bouton Réessayer", await attendre(async () => await s.$eval("#suite", b => b.textContent === "Réessayer" && !b.disabled), 25000));
  coupeA = coupeD = false; await s.click("#suite"); c = await chanson(1, 15000);
  controle("Apple revenu : version fixée", fixee(c), c);

  const dz = () => s.evaluate(async () => { const c = THEMES.find(x => x.id === "ch").ch[0]; delete cache[c.id]; c.ref = "d:55"; const r = await trouver(c); return r && r.artiste });
  controle("version fixée chez Deezer : lue par son numéro", await dz() === "Deezer 55");
  coupeD = true; const repli = await dz(); coupeD = false;
  controle("version fixée chez Deezer, Deezer fermé : recherche chez Apple", repli && repli !== "Deezer 55", repli);

  lent = 2000; t = await partie(["ch"]); c = await chanson(1, 9000); lent = 0;
  controle("Apple lent : la partie démarre", fixee(c), c);

  await partie(["ch"], { nb: 10 }); c = await chanson(1); const suivante = await s.evaluate(() => suivante && suivante.then(x => x.id));
  casse.add(rang.get(suivante)); await suite(); c = await attendre(() => s.evaluate(id => G.no === 2 && G.ch && G.ch !== id && G.r && { id: G.ch, artiste: G.r.artiste }, suivante), 15000);
  controle("extrait illisible : titre suivant, sans boucle", fixee(c) && demandes().length <= 4, [c, demandes().length]); casse = new Set();

  appels.length = 0; await s.evaluate(c => { localStorage.clear(); localStorage.setItem("bt2-cfg", JSON.stringify(c)) }, { noms: ["Léa"], nb: 10, themes: ["ch", "da"] }); await s.reload(); t = Date.now(); await s.click("#versverif");
  controle("vérification avant la soirée : 301 titres en moins de 10 secondes", await attendre(() => s.$eval("#bilan", e => e.textContent === "Terminé : 301 extraits prêts, 0 introuvable"), 10000), [await s.$eval("#bilan", e => e.textContent), Date.now() - t]);
  controle("vérification : trois demandes, 150 titres au plus chacune", appels.length === 3 && demandes().every(a => a.ids.length <= 150), appels.length);
});
