// api/echo.js
module.exports = async (req, res) => {
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST');
      return res.status(405).json({ error: 'Only POST allowed' });
    }
    // Важно: Vercel сам парсит JSON тело в req.body
    const body = req.body || {};
    return res.status(200).json({ ok: true, echo: body });
  };