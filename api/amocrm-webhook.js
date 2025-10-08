// api/amocrm-webhook.js
module.exports = async (req, res) => {
    if (req.method !== "POST") {
      res.setHeader("Allow", "POST");
      return res.status(405).json({ error: "Only POST allowed" });
    }
  
    const secret = process.env.AMO_SECRET;
    const incoming = req.headers["x-secret"];
  
    if (!secret) {
      return res.status(500).json({ ok: false, error: "Server misconfigured: AMO_SECRET is not set" });
    }
    if (incoming !== secret) {
      return res.status(401).json({ ok: false, error: "Invalid signature" });
    }
  
    const body = req.body || {};
    const leadId = body?.lead?.id ?? null;
    const contactId = body?.contact?.id ?? null;
  
    // Лёгкое логирование — пригодится в Runtime Logs
    console.log("Webhook received", { leadId, contactId });
  
    return res.status(200).json({
      ok: true,
      received: { leadId, contactId },
    });
  };
  