import crypto from 'node:crypto';
import { ENV } from '../config.js';

const TOKEN_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

function base64UrlEncode(input) {
  return Buffer.from(input)
    .toString('base64')
    .replaceAll('+', '-')
    .replaceAll('/', '_')
    .replace(/=+$/, '');
}

function base64UrlDecode(input) {
  const padded = input.replaceAll('-', '+').replaceAll('_', '/');
  return Buffer.from(padded, 'base64').toString('utf8');
}

function signPayload(encodedPayload) {
  return base64UrlEncode(
    crypto.createHmac('sha256', ENV.tokenSecret).update(encodedPayload).digest()
  );
}

export function verifyAdminCredentials(email, password) {
  if (!ENV.adminEmail || !ENV.adminPassword || !ENV.tokenSecret) {
    return false;
  }
  const normalizedEmail = String(email || '').trim().toLowerCase();
  const givenEmailBuf = Buffer.from(normalizedEmail);
  const expectedEmailBuf = Buffer.from(ENV.adminEmail);
  if (givenEmailBuf.length !== expectedEmailBuf.length) {
    return false;
  }

  const givenPassBuf = Buffer.from(String(password || ''));
  const expectedPassBuf = Buffer.from(ENV.adminPassword);
  if (givenPassBuf.length !== expectedPassBuf.length) {
    return false;
  }

  return (
    crypto.timingSafeEqual(givenEmailBuf, expectedEmailBuf) &&
    crypto.timingSafeEqual(givenPassBuf, expectedPassBuf)
  );
}

export function createAuthToken(email) {
  const payload = {
    email,
    role: 'admin',
    exp: Date.now() + TOKEN_TTL_MS,
  };
  const encoded = base64UrlEncode(JSON.stringify(payload));
  const signature = signPayload(encoded);
  return `${encoded}.${signature}`;
}

export function verifyAuthToken(token) {
  if (!token || !ENV.tokenSecret) {
    return null;
  }
  const parts = String(token).split('.');
  if (parts.length !== 2) {
    return null;
  }
  const [encoded, signature] = parts;
  const expectedSig = signPayload(encoded);
  const sigBuf = Buffer.from(signature);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }

  try {
    const payload = JSON.parse(base64UrlDecode(encoded));
    if (!payload.exp || payload.exp < Date.now()) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

export function requireAdmin(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const match = authHeader.match(/^Bearer\s+(.+)$/i);
  if (!match) {
    return res.status(401).json({ success: false, error: 'Admin authentication required.' });
  }
  const decoded = verifyAuthToken(match[1]);
  if (!decoded) {
    return res.status(401).json({ success: false, error: 'Invalid or expired admin session.' });
  }
  req.admin = decoded;
  next();
}
