
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({
      success: false,
      error: 'Metode tidak diizinkan.'
    });
  }

  const { method, args } = req.body || {};

  if (typeof method !== 'string' || !Array.isArray(args)) {
    return res.status(400).json({
      success: false,
      error: 'Permintaan tidak valid.'
    });
  }

  try {
    const response = await fetch(process.env.GAS_WEB_APP_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        secret: process.env.GAS_API_SECRET,
        method,
        args
      }),
      redirect: 'follow'
    });

    const result = await response.json();

    return res.status(200).json(result);

  } catch (error) {
    return res.status(502).json({
      success: false,
      error: 'Gagal menghubungi Google Apps Script.'
    });
  }
}
