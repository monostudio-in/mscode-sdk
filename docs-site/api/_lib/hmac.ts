import crypto from 'node:crypto';

export function sha256Hex(value: string | Buffer): string {
  return crypto.createHash('sha256').update(value).digest('hex');
}

export function buildHmacSignature(
  secret: string,
  timestamp: string,
  uploadId: string,
  nonce: string,
  rawBody: string,
): string {
  const bodyHash = sha256Hex(rawBody);
  const message = `${timestamp}.${uploadId}.${nonce}.${bodyHash}`;
  return crypto.createHmac('sha256', secret).update(message).digest('hex');
}

export function verifyHmacCallbackSignature(params: {
  secret: string;
  timestamp: string;
  uploadId: string;
  nonce: string;
  signature: string;
  rawBody: string;
  maxSkewSeconds?: number;
  nowMs?: number;
}): { ok: boolean; error?: string } {
  const {
    secret,
    timestamp,
    uploadId,
    nonce,
    signature,
    rawBody,
    maxSkewSeconds = 300,
    nowMs = Date.now(),
  } = params;

  if (!secret) return { ok: false, error: 'WEBHOOK_HMAC_SECRET is not configured.' };
  if (!timestamp || !uploadId || !nonce || !signature) {
    return { ok: false, error: 'Missing required HMAC callback headers.' };
  }

  const tsNum = Number(timestamp);
  if (!Number.isFinite(tsNum)) {
    return { ok: false, error: 'Invalid callback timestamp.' };
  }
  const tsMs = tsNum < 1e12 ? tsNum * 1000 : tsNum;
  if (Math.abs(nowMs - tsMs) > maxSkewSeconds * 1000) {
    return { ok: false, error: 'Callback timestamp outside allowed 5-minute window.' };
  }

  const expected = buildHmacSignature(secret, timestamp, uploadId, nonce, rawBody);
  const sigBuf = Buffer.from(signature.trim().toLowerCase(), 'utf8');
  const expBuf = Buffer.from(expected, 'utf8');
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return { ok: false, error: 'Invalid HMAC signature.' };
  }
  return { ok: true };
}
