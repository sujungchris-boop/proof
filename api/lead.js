// Forwards form leads to the Airtable webhook server-side (avoids browser CORS).
// Accepts POSTs from the Proof site only; validates and trims fields before forwarding.
const HOOK = process.env.AIRTABLE_LEAD_WEBHOOK ||
  'https://hooks.airtable.com/workflows/v1/genericWebhook/appPVA8lfcqHGOzrH/wflfHVI3LmnrMOcko/wtrwMblLXExzt7uNj';
const ALLOWED_HOSTS = ['proof.chrisandpartners.co'];
const LIMITS = {
  project: 200, contact: 120, email: 254, event_type: 80, timeline: 300, brief: 4000,
  source_page: 500, referrer: 255, utm_source: 120, utm_medium: 120, utm_campaign: 200,
  gclid: 200, received_at: 40
};

function hostOf(v) { try { return new URL(v).hostname; } catch (_) { return ''; } }

module.exports = async (req, res) => {
  if (req.method !== 'POST') { res.statusCode = 405; return res.end(); }
  const h = req.headers || {};
  const from = hostOf(h.origin || '') || hostOf(h.referer || '');
  if (!ALLOWED_HOSTS.includes(from)) { res.statusCode = 403; return res.end('forbidden'); }

  let b = req.body;
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch (_) { b = {}; } }
  b = (b && typeof b === 'object') ? b : {};
  if (b.company) { res.statusCode = 200; return res.end('ok'); } // honeypot: accept silently, forward nothing

  const out = {};
  for (const k of Object.keys(LIMITS)) out[k] = String(b[k] == null ? '' : b[k]).trim().slice(0, LIMITS[k]);
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(out.email);
  if (!emailOk || !out.project || !out.contact || out.brief.length < 20) {
    res.statusCode = 400; return res.end('bad request');
  }
  try {
    const r = await fetch(HOOK, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(out) });
    res.statusCode = r.ok ? 200 : 502;
    return res.end(r.ok ? 'ok' : 'upstream');
  } catch (_) { res.statusCode = 502; return res.end('upstream'); }
};
