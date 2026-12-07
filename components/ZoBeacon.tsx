'use client';

// Visitor sensor for RetainageRecover.
// <ZoBeacon /> is mounted once in the root layout and records one page view per
// route change in the platform table zo_product_metrics.
//
// 2026-12-06: this sensor never sent anything. It posted to
// NEXT_PUBLIC_ZO_BEACON_URL, which was never set, so every call was a silent
// no-op and the product looked like it had no visitors. It now writes straight
// to the platform table with the public key, which the table's row rule allows
// for page views only (no query string, no email in the path, 120 characters).
//
// Fire-and-forget by contract: it must NEVER throw, block, or slow the UI.

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const PRODUCT = 'retainagerecover';
const UTM_KEYS = ['source', 'medium', 'campaign', 'content', 'term'] as const;

function readUtm(): Record<string, string> | null {
  try {
    const q = new URLSearchParams(window.location.search);
    const out: Record<string, string> = {};
    for (const k of UTM_KEYS) {
      const v = q.get(`utm_${k}`);
      if (v) out[k] = v.slice(0, 80);
    }
    return Object.keys(out).length ? out : null;
  } catch {
    return null;
  }
}

export function zoEvent(event: string, _meta?: Record<string, unknown>): void {
  void _meta;
  try {
    if (typeof window === 'undefined') return;
    // Only page views may be written from the browser. Sign-ups and payments
    // are counted on the server, from the accounts and payments tables.
    if (event !== 'pageview' && event !== 'page_view') return;

    const base = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!base || !key) return;

    const path = window.location.pathname.slice(0, 120);
    if (path.includes('@')) return;

    void fetch(`${base}/rest/v1/zo_product_metrics`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: key,
        Authorization: `Bearer ${key}`,
        Prefer: 'return=minimal',
      },
      body: JSON.stringify({ product_slug: PRODUCT, event: 'page_view', path, utm: readUtm() }),
      keepalive: true,
    }).catch(() => undefined);
  } catch {
    // The sensor never breaks the product.
  }
}

export default function ZoBeacon() {
  const pathname = usePathname();

  useEffect(() => {
    zoEvent('page_view');
  }, [pathname]);

  return null;
}
