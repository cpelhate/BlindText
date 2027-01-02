/* Maître du jeu : prise et passage du rôle, partie pilotée, droits d'accès, coupures. */
const { parcours, TELEPHONE } = require("../outils/navigateur.js");
parcours(async ({ url, service, controle, attendre, salon, invitation, maitre, buzzer, info, visible, actif, appuyer, connecter }) => {
  const etat = s => s.evaluate(() => ({ no: G.no, ch: G.ch, vu: G.vu, a: G.ch && CH[G.ch].a, b: G.ch && CH[G.ch].b, joue: !son.paused }));
  const titre = t => t.$eval("#titre", e => e.textContent), carteCachee = t => t.$eval("#carte", e => e.hidden);
  const affiche = async (s, t) => await titre(t) === (await etat(s)).a && await actif(t, "suite");

  const s = await salon();
  await s.click('#meneur [data-mj="1"]');
  controle("QR code affiché", await attendre(() => s.evaluate(() => $("qrmj").open && !!$("qrmjimage").querySelector("svg"))));
  const code1 = await invitation(s), t = await maitre(code1);
  controle("téléphone connecté", await attendre(async () => /C'est vous qui menez/.test(await info(t))));
  controle("salon informé, QR fermé", await attendre(() => s.evaluate(() => $("etatmj").textContent === "Maître du jeu connecté" && !$("qrmj").open)));
  const intrus = await maitre(code1);
  controle("second téléphone refusé", await attendre(async () => /demandez-en un nouveau/.test(await info(intrus)), 14000));
  controle("second téléphone : aucune réponse", await carteCachee(intrus));

  await s.click("#go");
  controle("musique lancée", await attendre(async () => (await etat(s)).joue && await actif(t, "passer")));
  controle("titre suivant annoncé", await attendre(() => t.$eval("#suivant", e => /^Ensuite : /.test(e.textContent))));
  await appuyer(t, "lire");
  controle("pause", await attendre(async () => !(await etat(s)).joue && await info(t) === "Musique en pause"));
  await appuyer(t, "lire");
  controle("reprise", await attendre(async () => (await etat(s)).joue));
  await s.evaluate(() => { son.currentTime = 12 });
  await appuyer(t, "reecouter");
  controle("réécouter", await attendre(() => s.evaluate(() => son.currentTime < 2 && !son.paused)));
  const avant = await etat(s), annonce = (await t.$eval("#suivant", e => e.textContent)).slice(10);
  await appuyer(t, "passer");
  controle("changer de chanson : même numéro, titre annoncé", await attendre(async () => { const e = await etat(s); return e.ch && e.ch !== avant.ch && e.no === avant.no && annonce === [e.a, e.b].filter(Boolean).join(", ") }));

  let identiques = 0;
  for (let i = 1; i <= 10; i++) {
    if (!await attendre(async () => (await etat(s)).no === i && await affiche(s, t))) break;
    const lu = await titre(t) + await t.$eval("#artiste", e => e.textContent);
    await appuyer(t, "suite");
    await attendre(async () => (await etat(s)).vu);
    if (lu === await s.evaluate(() => $("titre").textContent + $("artiste").textContent)) identiques++;
    if (i === 10) controle("dernier bouton : podium", await attendre(() => t.$eval("#suite", e => e.textContent === "Voir le podium")));
    await appuyer(t, "suite");
  }
  controle("10 chansons pilotées, réponses identiques", identiques === 10, identiques);
  controle("podium", await attendre(async () => await s.evaluate(() => !$("fin").hidden) && /marqué|remporte|Égalité/.test(await info(t))));
  controle("610 titres : même réponse au téléphone et au salon", await s.evaluate(() => {
    let n = 0; const g = G; voir("jeu");
    for (const id in CH) {
      G = { ...g, ch: id, r: cache[id].r, vu: false, pal: 0, no: 1, total: 10 };
      const f = fiche(); G.vu = true; dessiner();
      if (f.titre === $("titre").textContent && f.artiste === $("artiste").textContent && $("info").textContent.endsWith(f.credit) && f.dec) n++;
    }
    G = g; voir("fin"); return n;
  }) === 610);

  await s.click("#manche"); await s.click("#reprendre");
  await attendre(async () => (await etat(s)).ch);
  await appuyer(t, "suite"); await attendre(async () => await info(t) === "Réponse affichée au salon");
  const no = (await etat(s)).no;
  await t.evaluate(() => { const etape = partie.etape; canal.publish("ordre", { action: "suite", etape }); canal.publish("ordre", { action: "suite", etape }) });
  await s.waitForTimeout(700);
  controle("ordre reçu deux fois : une seule chanson passée", await (async () => { const e = await etat(s); return e.no === no + 1 && !e.vu })());
  await t.waitForTimeout(600);
  await t.evaluate(() => { const b = document.getElementById("suite"); b.click(); b.click() });
  await s.waitForTimeout(500);
  controle("double appui sur Révéler : révélé, pas passé", await (async () => { const e = await etat(s); return e.no === no + 1 && e.vu })());

  await t.context().setOffline(true);
  await t.evaluate(() => dispatchEvent(new Event("offline")));
  controle("hors ligne : boutons inactifs", await attendre(async () => await info(t) === "Reconnexion…" && !await actif(t, "suite")));
  controle("salon : téléphone déconnecté", await attendre(() => s.evaluate(() => /déconnecté/.test($("maitre").textContent))));
  await s.click("#suite");
  controle("boutons du salon en secours", await attendre(async () => { const e = await etat(s); return e.no === no + 2 && e.ch }));
  await t.context().setOffline(false);
  controle("retour en ligne : bonne chanson", await attendre(() => affiche(s, t)));
  const enCours = await etat(s);
  await s.reload();
  controle("salon rechargé : rôle gardé", await attendre(async () => /Lancez ou reprenez/.test(await info(t))));
  await s.click("#reprendre");
  controle("reprise de la même chanson", await attendre(async () => (await etat(s)).ch === enCours.ch && await affiche(s, t)));
  await t.reload();
  controle("téléphone rechargé : rôle gardé", await attendre(() => affiche(s, t)));

  await appuyer(t, "role");
  controle("QR code sur le téléphone, réponse masquée", await attendre(async () => await t.evaluate(() => !!document.querySelector("#qr svg")) && await carteCachee(t)));
  controle("pas de QR code au salon", await s.evaluate(() => !$("qrmj").open));
  await appuyer(t, "role");
  controle("annuler", await attendre(async () => !await carteCachee(t) && await s.evaluate(() => !mj.invite)));
  await appuyer(t, "role");
  const code2 = await invitation(s), t2 = await maitre(code2);
  controle("nouveau code", code2 !== code1);
  controle("nouveau maître du jeu", await attendre(() => affiche(s, t2)));
  controle("ancien informé, sans réponse", await attendre(async () => /plus maître/.test(await info(t)) && await carteCachee(t)));
  const ancien = await t.evaluate(() => moi.id);
  service.journal.length = 0;
  await appuyer(t2, "suite"); await attendre(async () => (await etat(s)).vu); await appuyer(t2, "suite"); await s.waitForTimeout(500);
  controle("ancien ne reçoit plus rien", service.journal.length > 0 && !service.journal.some(x => x.vers === ancien));
  await t.reload(); await t.waitForTimeout(1500);
  controle("ancien rechargé : toujours rien", await carteCachee(t));
  await s.click("#maitre"); await s.click("#changermj");
  controle("retiré depuis le salon", await attendre(async () => /plus maître/.test(await info(t2)) && await s.evaluate(() => !$("qrmjimage").hidden && !!mj.invite)));
  const t3 = await maitre(await invitation(s));
  controle("repris par un autre", await attendre(async () => await titre(t3) === (await etat(s)).a));
  await s.context().close();
  controle("salon fermé : signalé", await attendre(async () => /ne répond pas/.test(await info(t3))));

  /* avec toutes les options : buzz, confidentialité, panne d'extrait */
  const p = await salon({ mj: true, intro: true, dec: true, buzz: true }), m = await connecter(p), j = await buzzer(await p.evaluate(() => bz.code));
  await j.waitForSelector("#noms button:not(:disabled)");
  service.journal.length = 0;
  await j.click("#noms button");
  const joueur = await j.evaluate(() => moi.id);
  await p.click("#go"); await attendre(() => actif(m, "plus"));
  controle("extrait court : bouton 10 secondes", await m.$eval("#plus", e => e.textContent) === "10 secondes, 2 points");
  controle("décennie au téléphone, cachée au salon", await m.$eval("#dec", e => !!e.textContent) && !/années|depuis/.test(await p.$eval("#ou", e => e.textContent)));
  await appuyer(m, "plus");
  controle("deuxième palier", await attendre(async () => /Tout l'extrait/.test(await m.$eval("#plus", e => e.textContent)) && await p.evaluate(() => G.pal) === 1));
  await attendre(() => actif(j, "buzz")); await j.click("#buzz");
  controle("buzz affiché", await attendre(async () => await info(m) === "Léa a buzzé !"));
  await appuyer(m, "faux");
  controle("relance : buzzers rouverts", await attendre(async () => await p.evaluate(() => bz.ouvert && !son.paused) && await info(m) === "Musique en cours"));
  const reponse = await p.evaluate(() => CH[G.ch].a), recus = service.journal.filter(x => x.vers === joueur);
  controle("joueur : aucune réponse reçue", recus.length > 0 && recus.every(x => /^bt:/.test(x.ch)) && !JSON.stringify(recus).includes(reponse));
  controle("joueur : canal privé refusé", await j.evaluate(c => client.channels.get("mj:" + c).attach().then(() => false, () => true), await p.evaluate(() => lire("bt2-mj").cle)));
  await appuyer(m, "suite"); await attendre(() => p.evaluate(() => G.vu));
  controle("révélé : pas de buzz résiduel", await attendre(async () => await info(m) === "Réponse affichée au salon"));
  await p.evaluate(() => { suivante = null; window.vrai = trouver; trouver = async () => { throw 1 } });
  await appuyer(m, "suite");
  controle("panne : Réessayer sur le téléphone", await attendre(() => m.$eval("#suite", e => e.textContent === "Réessayer" && !e.hidden)));
  const n = await p.evaluate(() => { trouver = vrai; return G.no });
  await appuyer(m, "suite");
  controle("réessayé sans sauter de numéro", await attendre(() => p.evaluate(n => !!G.ch && G.no === n + 1, n)));
  await p.evaluate(() => $("categorie").click());
  controle("retour à l'accueil signalé", await attendre(async () => /menez/.test(await info(m))));
  await p.click('#meneur [data-mj=""]');
  controle("option coupée : rôle terminé", await attendre(async () => /plus maître/.test(await info(m)) && await p.evaluate(() => !mj && !localStorage["bt2-mj"] && $("maitre").hidden)));
  controle("buzzers toujours actifs", await p.evaluate(() => bz.enligne));
});
