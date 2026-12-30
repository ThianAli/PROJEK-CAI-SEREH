module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, __err: "Method not allowed" });
  }

  const gasUrl = process.env.GAS_URL;
  if (!gasUrl) {
    return res.status(500).json({ ok: false, __err: "GAS_URL belum diatur di Vercel." });
  }

  try {
    const payload = typeof req.body === "string" ? req.body : JSON.stringify(req.body || {});
    const response = await fetch(gasUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: payload,
      redirect: "follow"
    });

    const text = await response.text();
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    return res.status(200).send(text);
  } catch (err) {
    return res.status(502).json({ ok: false, __err: "Gagal menghubungi server Apps Script." });
  }
};