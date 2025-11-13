export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "POST only" });
  }

  const { password } = req.body || {};

  if (!password) {
    return res.status(400).json({ ok: false, error: "Missing password" });
  }

  const correct = (process.env.WEB_PASSWORD || "").toString().toLowerCase();
  const user = String(password).toLowerCase();

  if (user === correct) {
    return res.status(200).json({ ok: true });
  } else {
    return res.status(200).json({ ok: false });
  }
}
