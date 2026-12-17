// Shared backend maintenance-mode guard for OneHart Vercel serverless functions.
// Reads from the central ../maintenance.config.js configuration (fail-closed if unavailable).

import '../maintenance.config.js';

export function getMaintenanceConfig() {
  const cfg = globalThis.ONEHART_MAINTENANCE || { enabled: true };
  const envOverride = process.env.ONEHART_MAINTENANCE_MODE;
  const enabled =
    envOverride === 'true' ? true : envOverride === 'false' ? false : cfg.enabled !== false;

  return {
    enabled,
    blockedStatus: Number(cfg.blockedStatus) || 503,
    blockedMessage:
      cfg.blockedMessage ||
      'OneHart storefront is temporarily offline for Version 2.0. Checkout and ordering are currently disabled.'
  };
}

export function isMaintenanceEnabled() {
  return getMaintenanceConfig().enabled;
}

export function guardMaintenance(req, res) {
  const cfg = getMaintenanceConfig();
  if (!cfg.enabled) return false;

  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');
  res.setHeader('Retry-After', '3600');
  res.setHeader('X-Maintenance-Mode', 'version-2.0');

  const payload = {
    error: cfg.blockedMessage,
    maintenanceMode: true,
    storefrontActive: false,
    orderingEnabled: false,
    code: 'STOREFRONT_MAINTENANCE'
  };

  if (typeof res.status === 'function' && typeof res.json === 'function') {
    res.status(cfg.blockedStatus).json(payload);
    return true;
  }

  res.statusCode = cfg.blockedStatus;
  res.end(JSON.stringify(payload));
  return true;
}
