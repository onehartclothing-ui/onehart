// ============================================================================
// ONEHART — CENTRAL MAINTENANCE MODE CONFIGURATION
//
// Single source of truth controlling both the public storefront and backend APIs.
//
// To shut down the public storefront (Coming Soon Version 2.0):
//   enabled: true
//
// To restore the full existing OneHart website & Shopify checkout cleanly:
//   enabled: false
// ============================================================================
(function (root) {
  'use strict';

  var config = {
    enabled: true,
    pageTitle: 'OneHart — Version 2.0 Coming Soon',
    versionLabel: 'VERSION 2.0',
    headline: 'COMING SOON.',
    logoPath: '/brand/wordmark-v3.png',
    logoFallbackPath: './brand/wordmark-v3.png',
    logoAlt: 'Onehart',
    blockedStatus: 503,
    blockedMessage:
      'OneHart storefront is temporarily offline for Version 2.0. Checkout and ordering are currently disabled.'
  };

  root.ONEHART_MAINTENANCE = config;
})(typeof globalThis !== 'undefined' ? globalThis : this);
