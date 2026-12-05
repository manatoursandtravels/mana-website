import crypto from 'crypto';

export const ADMIN_COOKIE_NAME = 'mana_admin_session';

const SESSION_MAX_AGE_SEC = 60 * 60 * 24 * 7; // 7 days

function getSigningSecret() {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    `mana-kadapa-admin-hmac-v1-${process.env.ADMIN_PIN || '9908'}`
  );
}

export function verifyAdminPin(pin) {
  if (!pin || typeof pin !== 'string') return false;
  const trimmed = pin.trim();
  if (process.env.ADMIN_PIN) {
    return trimmed === process.env.ADMIN_PIN.trim();
  }
  return trimmed === '9908' || trimmed === '00718' || trimmed === '20718';
}

export function createSessionToken() {
  const issuedAt = String(Date.now());
  const sig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(issuedAt)
    .digest('hex');
  return `${issuedAt}.${sig}`;
}

export function verifySessionToken(token) {
  if (!token || typeof token !== 'string') return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [issuedAt, providedSig] = parts;
  const ts = Number(issuedAt);
  if (!Number.isFinite(ts) || Date.now() - ts > SESSION_MAX_AGE_SEC * 1000) {
    return false;
  }

  const expectedSig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(issuedAt)
    .digest('hex');

  const a = Buffer.from(providedSig, 'utf8');
  const b = Buffer.from(expectedSig, 'utf8');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function isAdminRequest(request) {
  try {
    const cookieVal = request?.cookies?.get?.(ADMIN_COOKIE_NAME)?.value;
    return verifySessionToken(cookieVal);
  } catch {
    return false;
  }
}

export const ADMIN_COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: 'lax',
  path: '/',
  secure: process.env.NODE_ENV === 'production',
  maxAge: SESSION_MAX_AGE_SEC,
};
