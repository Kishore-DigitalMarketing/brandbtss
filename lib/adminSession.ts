/**
 * Signed, time-limited admin session. Compatible with Node.js and the Next.js Edge proxy.
 * Set ADMIN_SESSION_SECRET to a random 32+ byte value in production.
 */
const encoder = new TextEncoder();
const MAX_AGE_SECONDS = 60 * 60 * 12;

function sessionSecret() {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret || secret.length < 32) return null;
  return secret;
}
async function signingKey(secret: string) {
  return crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
}
function base64url(bytes: Uint8Array) {
  let raw = "";
  for (const byte of bytes) raw += String.fromCharCode(byte);
  return btoa(raw).replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, "");
}
function decode64url(s: string): Uint8Array<ArrayBuffer> {
  const normalized = s.replace(/-/g, "+").replace(/_/g, "/");
  const raw = atob(normalized.padEnd(Math.ceil(normalized.length / 4) * 4, "="));
  return Uint8Array.from(raw, c => c.charCodeAt(0));
}
export async function issueAdminSession() {
  const secret = sessionSecret();
  if (!secret) throw new Error("ADMIN_SESSION_SECRET must be at least 32 characters.");
  const data = `${Math.floor(Date.now() / 1000) + MAX_AGE_SECONDS}.${crypto.randomUUID()}`;
  const signature = new Uint8Array(await crypto.subtle.sign("HMAC", await signingKey(secret), encoder.encode(data)));
  return { token: `${base64url(encoder.encode(data))}.${base64url(signature)}`, maxAge: MAX_AGE_SECONDS };
}
export async function verifyAdminSession(token?: string | null): Promise<boolean> {
  const secret = sessionSecret();
  if (!token || !secret) return false;
  try {
    const parts = token.split(".");
    if (parts.length !== 2 || parts.some(s => s.length > 512 || !s)) return false;
    const payload = new TextDecoder().decode(decode64url(parts[0]));
    const expiry = Number(payload.split(".")[0]);
    if (!Number.isSafeInteger(expiry) || expiry <= Math.floor(Date.now() / 1000) || expiry > Math.floor(Date.now() / 1000) + MAX_AGE_SECONDS) return false;
    return crypto.subtle.verify("HMAC", await signingKey(secret), decode64url(parts[1]), encoder.encode(payload));
  } catch { return false; }
}
