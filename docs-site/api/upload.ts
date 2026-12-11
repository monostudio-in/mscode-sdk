import type { VercelRequest, VercelResponse } from '@vercel/node';
import { applyCors } from './_lib/server';

/**
 * Legacy upload endpoint retired in Marketplace v2 (ImgBB and direct-body uploads removed).
 * Returns HTTP 410 Gone with clear upgrade instructions.
 */
export default function handler(req: VercelRequest, res: VercelResponse) {
  if (applyCors(req, res, { publicRead: true })) return;
  return res.status(410).json({
    error: 'LEGACY_UPLOAD_API_RETIRED',
    message:
      'Direct uploads via /api/upload have been retired in favor of signed uploads. Upgrade to @monostudio/msce >= 2.0.0 (`npm i -g @monostudio/msce`) or use the updated Publisher Portal.',
    minCliVersion: '2.0.0',
    docsUrl: 'https://monostudio-code.vercel.app/docs/build/build-package-publish',
  });
}
