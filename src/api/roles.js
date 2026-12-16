'use strict';

const roles = require('../data/roles.json');

function rolesHandler(req, res) {
  const method = String((req && req.method) || 'GET').toUpperCase();

  if (method !== 'GET' && method !== 'HEAD') {
    res.status(405);
    res.setHeader('Allow', 'GET, HEAD');
    res.setHeader('Cache-Control', 'no-store');
    return res.json({ error: 'Method Not Allowed' });
  }

  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=300, stale-while-revalidate=86400');
  res.status(200);

  if (method === 'HEAD') return res.end();
  return res.json(roles);
}

rolesHandler.roles = roles;
module.exports = rolesHandler;
