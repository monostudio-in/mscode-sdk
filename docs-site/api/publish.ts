import type { VercelRequest, VercelResponse } from '@vercel/node';
import { applyCors } from './_lib/server';

/**
 * Legacy endpoint retired in Marketplace v2.
 * Returns HTTP 410 Gone with clear upgrade instructions instead of failing silently.
 */
export default function handler(req: VercelRequest, res: VercelResponse) {
  if (applyCors(req, res, { publicRead: true })) return;
  return res.status(410).json({
    error: 'LEGACY_PUBLISH_API_RETIRED',
    message:
      'This publish endpoint has been retired. Upgrade to @monostudio/msce >= 2.0.0 (`npm i -g @monostudio/msce`), regenerate your Publisher API token in Publisher Settings, and publish via `msce publish` or the web Publisher Portal.',
    minCliVersion: '2.0.0',
    docsUrl: 'https://monostudio-code.vercel.app/docs/build/build-package-publish',
  });
}
