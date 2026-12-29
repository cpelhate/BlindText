/* Signe un jeton Ably d'une heure, limité à ce que l'appelant prouve connaître. La clé reste sur Vercel (ABLY_API_KEY).
   code : canal des buzzers d'une partie.
   salon : secret gardé par l'écran du salon, pour recevoir les réponses à son invitation.
   invite : empreinte de ce secret, lue dans le QR code. Elle permet de se présenter, pas d'écouter.
   prive : secret partagé par le salon et le maître du jeu, seul canal où passent les réponses. */
const { createHash, createHmac } = require("node:crypto");
const b64 = o => Buffer.from(JSON.stringify(o)).toString("base64url");
const SECRET = /^[0-9a-f]{32}$/;
const TOUT = ["publish", "subscribe", "presence"];
const ACCES = {
  code: [/^[A-HJ-NP-Z2-9]{6}$/, v => ["bt:" + v, TOUT]],
  salon: [SECRET, v => ["mji:" + createHash("sha256").update(v).digest("hex").slice(0, 32), ["subscribe"]]],
  invite: [SECRET, v => ["mji:" + v, ["publish"]]],
  prive: [SECRET, v => ["mj:" + v, TOUT]]
};

module.exports = (req, res) => {
  const cle = process.env.ABLY_API_KEY, { id } = req.query, demandes = Object.keys(ACCES).filter(k => req.query[k] !== undefined);
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  if (!demandes.length || !demandes.every(k => ACCES[k][0].test(req.query[k])) || !id || !/^[\w-]{1,40}$/.test(id)) { res.statusCode = 400; return res.end("Code ou identifiant invalide") }
  if (!cle) { res.statusCode = 500; return res.end("ABLY_API_KEY manque dans Vercel") }
  const i = cle.indexOf(":"), t = Math.floor(Date.now() / 1000);
  const corps = b64({ typ: "JWT", alg: "HS256", kid: cle.slice(0, i) }) + "." + b64({
    iat: t, exp: t + 3600, "x-ably-clientId": id,
    "x-ably-capability": JSON.stringify(Object.fromEntries(demandes.map(k => ACCES[k][1](req.query[k]))))
  });
  res.end(corps + "." + createHmac("sha256", cle.slice(i + 1)).update(corps).digest("base64url"));
};
