/* Signe un jeton Ably d'une heure, limité à une seule partie. La clé reste sur Vercel (ABLY_API_KEY). */
const { createHmac } = require("node:crypto");
const b64 = o => Buffer.from(JSON.stringify(o)).toString("base64url");

module.exports = (req, res) => {
  const cle = process.env.ABLY_API_KEY, { code, id } = req.query;
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  if (!/^[A-HJ-NP-Z2-9]{6}$/.test(code) || !id || !/^[\w-]{1,40}$/.test(id)) { res.statusCode = 400; return res.end("Code ou identifiant invalide") }
  if (!cle) { res.statusCode = 500; return res.end("ABLY_API_KEY manque dans Vercel") }
  const i = cle.indexOf(":"), t = Math.floor(Date.now() / 1000);
  const corps = b64({ typ: "JWT", alg: "HS256", kid: cle.slice(0, i) }) + "." + b64({
    iat: t, exp: t + 3600, "x-ably-clientId": id,
    "x-ably-capability": JSON.stringify({ ["bt:" + code]: ["publish", "subscribe", "presence"] })
  });
  res.end(corps + "." + createHmac("sha256", cle.slice(i + 1)).update(corps).digest("base64url"));
};
