/* « Nos chansons » : recherche, ajout, corrections, fichier et parties, avec de faux Apple et Deezer. CAPTURES=dossier garde des images. */
const { parcours, SALON } = require("../outils/navigateur.js");
const plusFaible = require("../outils/contraste.js");
const fs = require("node:fs");
parcours(async ({ url, controle, attendre, salon, buzzer, connecter, info }) => {
  /* [identifiant, titre, artiste, album, date] */
  let apple = [[11, "An Alarc'h (Live) - Remastered 2011", "Alan Stivell", "Again", "1994-01-01"], [12, "An Alarc'h", "Alan Stivell", "Best Of", "2011-01-01"], [12, "An Alarc'h", "Alan Stivell", "Best Of", "2011-01-01"], [13, "(I Can't) Danser", "Groupe <b>x</b>", "Album", "1965-01-01"], [14, "Que je t'aime", "Johnny Hallyday", "Album", "1969-01-01"]];
  let deezer = [[21, "Son ar chistr", "Tri Yann", "Bretagne", "1976-05-01"]];
  let coupeA = false, coupeD = false, disparus = [], appels = [];
  const son = url + "/son.wav";
  const brancher = async p => {
    const reponse = (r, d) => r.fulfill({ contentType: "text/javascript", body: new URL(r.request().url()).searchParams.get("callback") + "(" + JSON.stringify(d) + ")" });
    const A = x => ({ trackId: x[0], trackName: x[1], artistName: x[2], collectionName: x[3], releaseDate: x[4], previewUrl: son + "?a" + x[0] });
    const D = x => ({ id: x[0], title: x[1], artist: { name: x[2] }, album: { title: x[3] }, preview: son + "?d" + x[0] });
    await p.context().route(/itunes\.apple\.com/, r => { const u = new URL(r.request().url()); appels.push(u.pathname + u.search); if (coupeA) return r.abort(); const id = u.searchParams.get("id"); reponse(r, { results: (id ? apple.filter(x => x[0] == id && !disparus.includes(x[0])) : apple.filter(x => !disparus.includes(x[0]))).map(A) }) });
    await p.context().route(/api\.deezer\.com/, r => { const u = new URL(r.request().url()); appels.push(u.pathname); if (coupeD) return r.abort(); const m = u.pathname.match(/track\/(\d+)/), x = m && deezer.find(x => x[0] == m[1]); reponse(r, m ? x ? { ...D(x), release_date: x[4] } : { error: { code: 800 } } : { data: deezer.map(D) }) });
  };
  const s = await salon({ quiz: false, themes: ["ch"] }); await brancher(s);
  const msg = () => s.$eval("#msgperso", e => e.textContent);
  /* le jeu espace ses appels à Apple de 3 secondes ; inutile ici */
  const vite = () => s.evaluate(() => { dernier = 0 });
  const chercher = async q => { await vite(); await s.fill("#requete", q); await s.click("#chercher button"); await attendre(async () => !/On cherche/.test(await msg())) };
  const lignes = zone => s.$$eval(`#${zone} li`, l => l.map(e => [e.dataset.ref, e.querySelector(".a").value, e.querySelector(".b").value, e.querySelector("select").value].join("|")));
  const bouton = (zone, ref, c = ".ok") => s.click(`#${zone} li[data-ref="${ref}"] ${c}`);
  const stock = () => s.evaluate(() => lire("bt2-perso", []));
  const mettre = l => s.evaluate(l => { ecrire("bt2-perso", l) }, l).then(() => s.reload());
  const faire = (n, plus = {}) => Array.from({ length: n }, (_, i) => ({ ref: "a:" + (1000 + i), a: "Titre " + i, b: "Artiste " + i, d: "80", ...plus }));

  controle("sans chanson : pas de disque, bouton pour en ajouter", await s.evaluate(() => !document.querySelector('[data-t="nc"]') && $("versperso").textContent === "Ajouter nos chansons"));
  await s.click("#versperso"); await chercher("an alarch");
  let l = await lignes("trouves");
  controle("résultats : titre nettoyé, décennie, sans doublon", l.join() === "a:11|An Alarc'h|Alan Stivell|90,a:12|An Alarc'h|Alan Stivell|10,a:13|(I Can't) Danser|Groupe <b>x</b>|60,a:14|Que je t'aime|Johnny Hallyday|60", l);
  controle("Deezer inutile dès trois résultats", !appels.some(x => x === "/search" && !x.includes("term")), appels);
  const joue = q => attendre(() => s.evaluate(q => !son.paused && son.src.endsWith(q), q));
  await bouton("trouves", "a:11", ".ec"); const un = await joue("?a11"); await bouton("trouves", "a:12", ".ec"); const deux = await joue("?a12"); await bouton("trouves", "a:12", ".ec");
  controle("écoute : un extrait à la fois, puis pause", un && deux && await attendre(() => s.evaluate(() => son.paused)));
  await s.selectOption('#trouves li[data-ref="a:11"] select', "70"); await bouton("trouves", "a:11");
  controle("ajout, avec la décennie corrigée", (await stock()).map(x => Object.values(x).join("|")).join() === "a:11|An Alarc'h|Alan Stivell|70" && await msg() === "An Alarc'h est ajoutée, années 70." && await s.isDisabled('#trouves li[data-ref="a:11"] .ok'), [await stock(), await msg()]);
  await bouton("trouves", "a:12"); controle("doublon refusé", (await stock()).length === 1 && /déjà dans votre disque/.test(await msg()));
  await bouton("trouves", "a:14"); const averti = (await stock()).length === 1 && /disque « Chansons »/.test(await msg()); await bouton("trouves", "a:14");
  controle("déjà au catalogue : prévient, puis laisse ajouter", averti && (await stock()).length === 2);
  await bouton("trouves", "a:13"); controle("texte piégé affiché tel quel", (await stock()).length === 3 && await s.evaluate(() => !document.querySelector("#perso li b")));
  await s.fill('#mesch li[data-ref="a:13"] .a', "  "); await s.press('#mesch li[data-ref="a:13"] .a', "Tab"); controle("titre vide refusé, ancien remis", (await stock())[0].a === "(I Can't) Danser" && (await lignes("mesch"))[0].includes("(I Can't) Danser"));
  await s.fill('#mesch li[data-ref="a:13"] .a', "Danser"); await s.press('#mesch li[data-ref="a:13"] .a', "Tab"); controle("correction gardée", (await stock())[0].a === "Danser");
  /* année facultative : elle fixe la décennie, une année impossible est refusée */
  const annee = async v => { await s.fill('#mesch li[data-ref="a:13"] .an', v); await s.press('#mesch li[data-ref="a:13"] .an', "Tab"); return (await stock())[0] };
  let x = await annee("1976"); controle("année gardée, décennie réglée", x.an === 1976 && x.d === "70" && await msg() === "Danser est corrigée, années 70." && await s.evaluate(() => anDe(CH["nc:a:13"]) === 1976), [x, await msg()]);
  x = await annee("19x6"); controle("année impossible refusée, ancienne remise", x.an === 1976 && /4 chiffres/.test(await msg()) && await s.inputValue('#mesch li[data-ref="a:13"] .an') === "1976", [x, await msg()]);
  await s.selectOption('#mesch li[data-ref="a:13"] select', "90"); controle("décennie contraire à l'année : expliquée", (await stock())[0].d === "70" && /suit l'année 1976/.test(await msg()), await msg());
  x = await annee(""); await s.selectOption('#mesch li[data-ref="a:13"] select', "60"); controle("année effacée : décennie libre", !("an" in x) && (await stock())[0].d === "60", await stock());
  await s.reload();
  controle("après rechargement : disque présent et choisi", await s.evaluate(() => document.querySelector('[data-t="nc"]').getAttribute("aria-pressed") === "true" && /3 titres/.test(document.querySelector('[data-t="nc"]').textContent) && $("versperso").textContent === "Gérer nos chansons"));

  await s.click("#versperso"); apple = apple.slice(0, 1); await chercher("son ar chistr"); l = await lignes("trouves");
  controle("moins de trois résultats : Deezer complète, avec la date", l[1] === "d:21|Son ar chistr|Tri Yann|70", l);
  coupeA = true; await chercher("son ar chistr"); controle("Apple en panne : Deezer seul", (await lignes("trouves")).join() === "d:21|Son ar chistr|Tri Yann|70"); await bouton("trouves", "d:21");
  coupeD = true; await chercher("rien"); controle("tout en panne : message clair", /Apple et Deezer ne répondent pas/.test(await msg()), await msg());
  await s.context().setOffline(true); await chercher("rien"); controle("hors ligne : message clair", /Pas de connexion/.test(await msg()), await msg()); await s.context().setOffline(false);
  coupeA = coupeD = false; const tous = [apple, deezer]; apple = []; deezer = []; await chercher("rien"); controle("aucun résultat annoncé", /Aucun résultat/.test(await msg()) && !(await lignes("trouves")).length); [apple, deezer] = tous;
  await vite(); await s.evaluate(() => { $("requete").value = "un"; $("chercher").requestSubmit(); $("requete").value = "deux"; $("chercher").requestSubmit() });
  controle("deux recherches rapprochées : une seule liste", await attendre(async () => /résultat/.test(await msg()), 9000) && (await lignes("trouves")).length === 2);

  /* fichier : aller-retour, fusion, contenus refusés */
  const [recu] = await Promise.all([s.waitForEvent("download"), s.click("#sauver")]), texte = fs.readFileSync(await recu.path(), "utf8");
  controle("fichier enregistré", recu.suggestedFilename() === "nos-chansons.json" && JSON.parse(texte).chansons.length === 4);
  const ouvrir = async t => { await s.evaluate(() => dire("")); await s.setInputFiles("#fichier", { name: "x.json", mimeType: "application/json", buffer: Buffer.from(typeof t === "string" ? t : JSON.stringify({ version: 1, chansons: t })) }); await attendre(msg); return msg() };
  const avant = JSON.stringify(await stock());
  controle("même fichier rouvert : rien en double", await ouvrir(texte) === "0 chanson ajoutée, 4 déjà présentes." && JSON.stringify(await stock()) === avant, await msg());
  const bon = faire(1)[0], refus = [];
  for (const t of ["abîmé{", "null", "[]", '{"version":2,"chansons":[]}', [bon, { ...bon, ref: "x:1" }], [{ ...bon, ref: 'a:1"><img>' }], [{ ...bon, d: "50" }], [{ ...bon, a: "" }], [{ ...bon, b: "x".repeat(46) }], [{ ...bon, a: 5 }], [null], faire(197)]) if (!/Rien n'a changé/.test(await ouvrir(t)) || JSON.stringify(await stock()) !== avant) refus.push(JSON.stringify(t).slice(0, 80));
  controle("fichiers abîmés, piégés ou trop longs refusés en entier", !refus.length, refus);
  controle("fusion", await ouvrir([bon, bon, { ref: "a:11", a: "Autre", b: "Nom", d: "80" }]) === "1 chanson ajoutée, 2 déjà présentes." && (await stock()).length === 5, await msg());
  /* chansons déjà là : seule une année manquante est reprise, avec sa décennie */
  const [sans, avec, autre] = faire(3); await mettre([{ ...sans, a: "Titre corrigé" }, { ...avec, an: 1985 }, autre]); await s.click("#versperso");
  const complete = await ouvrir([{ ...sans, d: "90", an: 1994 }, { ...avec, an: 1981 }, { ...autre, ref: "a:9", an: 1982 }]);
  controle("année manquante complétée, le reste inchangé", complete === "0 chanson ajoutée, 3 déjà présentes, 1 année complétée." && JSON.stringify(await stock()) === JSON.stringify([{ ...sans, a: "Titre corrigé", d: "90", an: 1994 }, { ...avec, an: 1985 }, autre]), [complete, await stock()]);
  await mettre([]); await s.click("#versperso"); await ouvrir(texte); controle("fichier ouvert sur un autre ordinateur : même liste", JSON.stringify(await stock()) === avant);
  await mettre(faire(200)); await s.click("#versperso"); await chercher("x"); await bouton("trouves", "a:11"); controle("201e chanson refusée", (await stock()).length === 200 && /200 chansons au plus/.test(await msg()), await msg());

  /* partie : l'enregistrement choisi, le secours, corrections et retraits en pause */
  const reglages = c => s.evaluate(c => { Object.assign(cfg, { themes: ["nc"], quiz: false, dec: false, mj: false }, c); ecrire("bt2-cfg", cfg); try { localStorage.removeItem("bt2-partie") } catch { } }, c);
  const chanson = () => attendre(() => s.evaluate(() => !!G && !!G.ch && !!G.r && !G.vu && !$("jeu").hidden), 9000);
  apple = [[11, "An Alarc'h", "Alan Stivell", "Again", "1994"], [12, "An Alarc'h", "Alan Stivell", "Best Of", "2011"], [31, "Bella", "Voix", "Un", "1990"], [32, "Ciao", "Voix", "Deux", "1990"]];
  await mettre([{ ref: "a:12", a: "An Alarc'h", b: "Alan Stivell", d: "70" }]); await reglages(); await s.reload(); await s.click("#go"); await chanson();
  controle("l'enregistrement choisi est joué", await joue("?a12") && /nos chansons/.test(await s.$eval("#ou", e => e.textContent)));
  await s.click("#suite"); controle("réponse : titre et artiste", await s.evaluate(() => $("titre").textContent + "|" + $("artiste").textContent) === "An Alarc'h|Alan Stivell");
  disparus = [12]; await s.evaluate(() => { cache = {}; ecrire("bt2-cache", cache) }); await reglages(); await s.reload(); await s.click("#go"); await chanson();
  controle("enregistrement disparu : secours par titre et artiste", await joue("?a11")); disparus = [];
  const trois = [["a:11", "An Alarc'h", "Alan Stivell"], ["a:31", "Bella", "Voix"], ["a:32", "Ciao", "Voix"]].map(([ref, a, b]) => ({ ref, a, b, d: "90" }));
  await mettre(trois); await reglages({ mj: true }); await s.reload(); await s.click("#qrmj form button").catch(() => { }); await vite(); await s.click("#go"); await chanson();
  await s.click('#joueurs [data-i="0"][data-p="0"]'); await s.click("#categorie"); const encours = await s.evaluate(() => lire("bt2-partie").ch.slice(3));
  await s.click("#versperso"); await bouton("mesch", encours); const encore = (await stock()).length; await bouton("mesch", encours);
  controle("retirer au second appui", encore === 3 && (await stock()).length === 2);
  await s.click("#mesch li .ec"); await attendre(() => s.evaluate(() => !son.paused)); await s.click("#retourperso"); await vite(); await s.click("#reprendre"); await chanson();
  controle("chanson en cours retirée : suivante, scores gardés", await s.evaluate(c => G.ch !== "nc:" + c && G.j[0].s === 1, encours));
  await s.click("#categorie"); const c2 = await s.evaluate(() => lire("bt2-partie").ch); await s.click("#versperso"); await s.fill(`#mesch li[data-ref="${c2.slice(3)}"] .a`, "Autre titre"); await s.press(`#mesch li[data-ref="${c2.slice(3)}"] .a`, "Tab"); await s.click("#retourperso"); await vite(); await s.click("#reprendre"); await chanson();
  controle("chanson en cours corrigée : suivante", await s.evaluate(c => G.ch !== c && G.j[0].s === 1, c2));
  await s.click("#suite"); await s.click("#quitter"); await s.click("#quitter"); await s.click("#voirliste"); controle("récapitulatif sans la chanson retirée", (await s.$$("#lc li")).length === 1);
  await s.click("#retourliste"); await s.evaluate(() => accueil()); await s.click("#versperso"); await mettre([]); controle("liste vidée : disque masqué", await s.evaluate(() => !document.querySelector('[data-t="nc"]')));

  /* quiz : complété par le disque Chansons */
  const manques = await s.evaluate(l => { const pb = []; cfg.quiz = true; G = { faits: [] }; for (const n of [1, 3, 4]) { perso = l.slice(0, n); garnir(); for (const c of NC.ch) { const p = proposer(c), miens = p.filter(a => NC.ch.some(x => x.a === a)).length; if (p.length !== 4 || new Set(p).size !== 4 || !p.includes(c.a) || miens !== n) pb.push([n, p]) } } G = null; perso = []; garnir(); return pb }, faire(4));
  controle("quiz avec 1, 3 et 4 chansons : quatre réponses", !manques.length, manques);

  /* affichage : textes les plus longs, 40 chansons */
  const longs = faire(40).map((x, i) => ({ ...x, a: ("Grandes chansons merveilleuses du mois de mai" + i).slice(-45), b: ("Les Compagnons de la chanson et leurs amis " + i).slice(0, 45) }));
  await mettre(longs); await reglages({ quiz: true, dec: true, noms: ["Léa", "Papa", "Mamie", "Tom", "Julie", "Hugo", "Tata Anne", "Papi", "Zoé", "Les cousins ok"] }); await s.reload(); await s.evaluate(() => { $("qr").close(); for (const id in CH) cache[id] = { r: { url: location.origin + "/son.wav", titre: "t", artiste: "x" }, fin: Date.now() + 9e8 } });
  apple = [[11, "Grandes chansons merveilleuses du mois de mai et de juin", "Les Compagnons de la chanson et leurs amis", "Un album au titre vraiment interminable", "1994"]]; await s.click("#versperso"); await chercher("x");
  const faibles = [];
  for (const [width, height] of [[1366, 768], [1920, 1080], [820, 1180], [390, 844]]) { await s.setViewportSize({ width, height });
    const hors = await s.evaluate(() => [...document.querySelectorAll("#perso *")].filter(e => e.offsetParent && !e.matches("input") && (e.scrollWidth > e.clientWidth + 1 && e.clientWidth && getComputedStyle(e).display !== "inline" || e.getBoundingClientRect().right > innerWidth)).map(e => e.id || e.className || e.tagName).slice(0, 4));
    controle(`écran « Nos chansons », ${width} px : rien ne déborde`, !hors.length && await s.evaluate(() => document.documentElement.scrollWidth <= innerWidth), hors);
    if (process.env.CAPTURES) await s.screenshot({ path: `${process.env.CAPTURES}/perso-${width}.png` }) }
  await s.setViewportSize(SALON);
  for (const a of ["annee", "noel", "anniv", "ete"]) { await s.evaluate(a => { cfg.ambiance = a; habiller(cfg) }, a); const [r, t] = await s.evaluate(plusFaible); if (r < 4.5) faibles.push([a, r, t]) }
  controle("contraste d'au moins 4,5 dans les quatre ambiances", !faibles.length, faibles);
  await s.click("#retourperso"); if (process.env.CAPTURES) await s.screenshot({ path: process.env.CAPTURES + "/perso-accueil.png" });
  const p = await buzzer(await attendre(() => s.evaluate(() => bz && bz.enligne && bz.code))); await p.setViewportSize({ width: 375, height: 660 }); await p.locator("#noms button", { hasText: "Léa" }).click(); await attendre(() => s.evaluate(() => !!bz.pris["Léa"]));
  await s.evaluate(() => { quizPret = () => true }); await s.click("#go"); await attendre(() => p.evaluate(() => !!partie.quiz.id));
  controle("quiz, textes les plus longs : tout tient sur le téléphone", await p.evaluate(() => [...document.querySelectorAll("#reps button,#decs button,#changer")].every(b => b.getBoundingClientRect().bottom <= innerHeight && b.scrollWidth <= b.clientWidth + 1)));
  if (process.env.CAPTURES) await p.screenshot({ path: process.env.CAPTURES + "/perso-joueur.png" });
  const caches = []; for (const [width, height] of [[1366, 768], [1280, 720]]) for (const vu of [false, true]) { await s.setViewportSize({ width, height }); if (await s.evaluate(vu => { G.vu = vu; G.rep = {}; dessiner(); return $("suite").parentElement.getBoundingClientRect().bottom > $("joueurs").getBoundingClientRect().top || document.querySelector(".rep").getBoundingClientRect().top < $("ou").getBoundingClientRect().bottom - 5 }, vu)) caches.push([width, vu]) }
  controle("quiz, textes les plus longs : rien de caché au salon", !caches.length, caches);
});
