// Catch-all backend API endpoint ensuring arbitrary ordering, cart, or checkout API paths
// return HTTP 503 during maintenance mode rather than bypassing or falling back to HTML.

import { guardMaintenance } from './_maintenance.js';

export default function handler(req, res) {
  if (guardMaintenance(req, res)) return;

  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
  return res.status(404).json({ error: 'API endpoint not found.' });
}
