// Forwards form leads to the Airtable webhook server-side (avoids browser CORS, hides the webhook URL).
const HOOK = process.env.AIRTABLE_LEAD_WEBHOOK ||
  'https://hooks.airtable.com/workflows/v1/genericWebhook/appPVA8lfcqHGOzrH/wflfHVI3LmnrMOcko/wtrwMblLXExzt7uNj';
const FIELDS = ['project','contact','email','event_type','timeline','brief','source_page','referrer','utm_source','utm_medium','utm_campaign','gclid','received_at'];

module.exports = async (req, res) => {
  if (req.method !== 'POST') { res.statusCode = 405; return res.end(); }
  let b = req.body;
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch (_) { b = {}; } }
  b = b || {};
  const out = {};
  for (const k of FIELDS) out[k] = String(b[k] == null ? '' : b[k]).slice(0, 4000);
  if (!out.email || !out.brief) { res.statusCode = 400; return res.end('bad request'); }
  try {
    const r = await fetch(HOOK, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(out) });
    res.statusCode = r.ok ? 200 : 502;
    return res.end(r.ok ? 'ok' : 'upstream');
  } catch (_) { res.statusCode = 502; return res.end('upstream'); }
};
