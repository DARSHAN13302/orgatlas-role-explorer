'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const roleHandler = require('./api/roles');
const roles = require('./data/roles.json');

function mockResponse() {
  return {
    statusCode: 200,
    headers: {},
    body: undefined,
    ended: false,
    status(code) { this.statusCode = code; return this; },
    setHeader(name, value) { this.headers[name.toLowerCase()] = value; return this; },
    json(value) { this.body = value; return this; },
    end() { this.ended = true; return this; },
  };
}

test('role dataset contains 24 well-formed entries with 13 fields each', () => {
  assert.equal(roles.length, 24);
  for (const role of roles) {
    assert.equal(role.length, 13);
    assert.ok(role.every((field) => typeof field === 'string'));
    assert.ok(role.every((field) => field.length <= 1000));
  }
});

test('GET /api/roles returns the role dataset with a bounded public cache policy', () => {
  const res = mockResponse();
  roleHandler({ method: 'GET' }, res);
  assert.equal(res.statusCode, 200);
  assert.deepEqual(res.body, roles);
  assert.equal(res.headers['content-type'], 'application/json; charset=utf-8');
  assert.match(res.headers['cache-control'], /max-age=300/);
});

test('HEAD /api/roles returns headers without a response body', () => {
  const res = mockResponse();
  roleHandler({ method: 'HEAD' }, res);
  assert.equal(res.statusCode, 200);
  assert.equal(res.body, undefined);
  assert.equal(res.ended, true);
});

test('write methods are rejected by the read-only roles endpoint', () => {
  const res = mockResponse();
  roleHandler({ method: 'POST' }, res);
  assert.equal(res.statusCode, 405);
  assert.equal(res.headers.allow, 'GET, HEAD');
  assert.deepEqual(res.body, { error: 'Method Not Allowed' });
});

test('browser rendering does not use HTML-parsing sinks for API data', () => {
  const app = fs.readFileSync(path.join(__dirname, 'app.js'), 'utf8');
  assert.match(app, /textContent/);
  assert.doesNotMatch(app, /\b(?:innerHTML|outerHTML|insertAdjacentHTML|document\.write)\b/);
  assert.doesNotMatch(app, /\b(?:eval|new Function)\s*\(/);
});

test('Vercel security headers include a restrictive policy and anti-framing controls', () => {
  const config = JSON.parse(fs.readFileSync(path.join(__dirname, 'vercel.json'), 'utf8'));
  const headers = config.headers[0].headers;
  const csp = headers.find((header) => header.key === 'Content-Security-Policy').value;
  assert.match(csp, /default-src 'none'/);
  assert.match(csp, /script-src 'self'/);
  assert.match(csp, /frame-ancestors 'none'/);
  assert.equal(headers.find((header) => header.key === 'X-Frame-Options').value, 'DENY');
});
