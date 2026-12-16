'use strict';

module.exports = function healthHandler(req, res) {
  const method = String((req && req.method) || 'GET').toUpperCase();

  if (method !== 'GET' && method !== 'HEAD') {
    res.status(405);
    res.setHeader('Allow', 'GET, HEAD');
    res.setHeader('Cache-Control', 'no-store');
    return res.json({ error: 'Method Not Allowed' });
  }

  res.setHeader('Cache-Control', 'no-store');
  res.status(200);
  if (method === 'HEAD') return res.end();
  return res.json({ ok: true, time: new Date().toISOString() });
};
