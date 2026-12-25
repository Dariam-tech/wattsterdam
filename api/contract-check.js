// Stores a personal contract check request as a private JSON file in the
// "wattsterdam-requests" Vercel Blob store (EU, fra1). Read them in the
// Vercel dashboard: Storage → wattsterdam-requests.
import { put } from '@vercel/blob';

const pick = (v, allowed) => (allowed.includes(v) ? v : '');
const clip = (v, n) => String(v ?? '').trim().slice(0, n);

export default async function handler(req, res) {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ ok: false }); }
  const b = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
  if (b.website) return res.status(200).json({ ok: true }); // honeypot: bots fill it, people don't see it
  const email = clip(b.email, 200);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ ok: false, error: 'email' });
  if (b.consent !== true) return res.status(400).json({ ok: false, error: 'consent' });
  const entry = {
    received: new Date().toISOString(),
    email,
    home: pick(b.home, ['apartment', 'terraced', 'detached', 'other']),
    contract: pick(b.contract, ['fixed', 'variable', 'dynamic', 'cheap-hours', 'unknown']),
    has: (Array.isArray(b.has) ? b.has : []).filter(x => ['solar', 'ev', 'heatpump', 'battery'].includes(x)),
    question: clip(b.question, 1500),
    page: clip(b.page, 200)
  };
  if (!process.env.BLOB_READ_WRITE_TOKEN) return res.status(503).json({ ok: false, error: 'storage' });
  const id = entry.received.replace(/[:.]/g, '-') + '-' + Math.random().toString(36).slice(2, 8);
  await put(`contract-checks/${id}.json`, JSON.stringify(entry, null, 2), {
    access: 'private', contentType: 'application/json', addRandomSuffix: false
  });
  return res.status(200).json({ ok: true });
}
