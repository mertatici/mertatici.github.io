// Owner device & salted SHA-256 IP verification.
// Raw IP is never stored in code — only SHA-256(OWNER_IP_SALT + ':' + ip).

const OWNER_IP_SALT = '9c55a62bd9cdd303f3c502bddb279979';
const OWNER_IP_HASHES = new Set([
  '634c77f7f4968009ed01a901ac1c06c8e69f8452890220a93747c56de8cfc8af',
]);

const OWNER_DEVICE_KEY = 'mert_portfolio_owner_device_v1';

export function isRegisteredOwnerDevice(): boolean {
  if (typeof window === 'undefined') return false;
  const host = window.location.hostname;
  if (host === 'localhost' || host === '127.0.0.1') {
    try {
      localStorage.setItem(OWNER_DEVICE_KEY, '1');
    } catch {}
    return true;
  }
  try {
    return localStorage.getItem(OWNER_DEVICE_KEY) === '1';
  } catch {
    return false;
  }
}

export function markAsOwnerDevice(): void {
  try {
    localStorage.setItem(OWNER_DEVICE_KEY, '1');
  } catch {}
  revealNavbarPanelLinks();
}

export function revealNavbarPanelLinks(): void {
  if (typeof document === 'undefined') return;
  document.querySelectorAll<HTMLElement>('[data-owner-panel-link]').forEach((el) => {
    el.hidden = false;
  });
}

async function sha256Hex(input: string): Promise<string> {
  const buf = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest('SHA-256', buf);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
}

async function fetchPublicIp(): Promise<string | null> {
  const endpoints = [
    'https://api.ipify.org',
    'https://ipv4.icanhazip.com',
    'https://api64.ipify.org',
  ];
  for (const url of endpoints) {
    try {
      const ctrl = new AbortController();
      const timer = window.setTimeout(() => ctrl.abort(), 4500);
      const res = await fetch(url, { signal: ctrl.signal, cache: 'no-store' });
      window.clearTimeout(timer);
      if (!res.ok) continue;
      const ip = (await res.text()).trim();
      if (ip && ip.length <= 64) return ip;
    } catch {}
  }
  return null;
}

let checkPromise: Promise<boolean> | null = null;

export function verifyOwnerAccess(): Promise<boolean> {
  if (isRegisteredOwnerDevice()) {
    revealNavbarPanelLinks();
    return Promise.resolve(true);
  }
  if (checkPromise) return checkPromise;

  checkPromise = (async () => {
    const ip = await fetchPublicIp();
    if (!ip) return false;
    const hash = await sha256Hex(`${OWNER_IP_SALT}:${ip}`);
    if (OWNER_IP_HASHES.has(hash)) {
      markAsOwnerDevice();
      return true;
    }
    return false;
  })();

  return checkPromise;
}
