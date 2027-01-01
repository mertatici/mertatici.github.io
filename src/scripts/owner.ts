// Owner device & salted SHA-256 IP verification + RSA-2048 private key unwrapping.
// Raw IP is never stored in code — only SHA-256(OWNER_IP_SALT + ':' + ip) and AES-256-GCM wrapped private key.

export const OWNER_IP_SALT = '9c55a62bd9cdd303f3c502bddb279979';
const OWNER_IP_HASHES = new Set([
  '634c77f7f4968009ed01a901ac1c06c8e69f8452890220a93747c56de8cfc8af',
]);

const WRAPPED_PRIV = {
  s: 'rgOMNB9KX3swUgSBMIuc/w==',
  iv: 'lGmOs7LoR2YKQI3l',
  ct: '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',
};

const OWNER_DEVICE_KEY = 'mert_portfolio_owner_device_v1';
const OWNER_PRIV_JWK_KEY = 'mert_portfolio_owner_priv_jwk_v1';

function b64ToBytes(b64: string): Uint8Array {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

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
    document.documentElement.classList.add('is-owner-device');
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

export async function fetchPublicIp(): Promise<string | null> {
  const endpoints: { url: string; parse: (txt: string) => string | null }[] = [
    {
      url: 'https://cloudflare.com/cdn-cgi/trace',
      parse: (txt) => {
        const m = txt.match(/^ip=(.+)$/m);
        return m ? m[1].trim() : null;
      },
    },
    {
      url: 'https://api.ipify.org',
      parse: (txt) => txt.trim() || null,
    },
    {
      url: 'https://ipwho.is/',
      parse: (txt) => {
        try {
          return JSON.parse(txt)?.ip || null;
        } catch {
          return null;
        }
      },
    },
  ];
  for (const ep of endpoints) {
    try {
      const ctrl = new AbortController();
      const timer = window.setTimeout(() => ctrl.abort(), 4500);
      const res = await fetch(ep.url, { signal: ctrl.signal, cache: 'no-store' });
      window.clearTimeout(timer);
      if (!res.ok) continue;
      const ip = ep.parse(await res.text());
      if (ip && ip.length <= 64) return ip;
    } catch {}
  }
  return null;
}

let cachedPrivKey: CryptoKey | null = null;

export async function getOwnerDecryptionKey(): Promise<CryptoKey | null> {
  if (cachedPrivKey) return cachedPrivKey;

  // 1) Check if unwrapped JWK is already persisted on this owner computer
  try {
    const saved = localStorage.getItem(OWNER_PRIV_JWK_KEY);
    if (saved) {
      cachedPrivKey = await crypto.subtle.importKey(
        'jwk',
        JSON.parse(saved),
        { name: 'RSA-OAEP', hash: 'SHA-256' },
        false,
        ['decrypt'],
      );
      return cachedPrivKey;
    }
  } catch {}

  // 2) Otherwise derive AES-256-GCM key from owner's verified public IP and unwrap RSA private key
  const ip = await fetchPublicIp();
  if (!ip) return null;
  const hash = await sha256Hex(`${OWNER_IP_SALT}:${ip}`);
  if (!OWNER_IP_HASHES.has(hash)) return null;

  try {
    const baseKey = await crypto.subtle.importKey(
      'raw',
      new TextEncoder().encode(`${OWNER_IP_SALT}:${ip}`),
      'PBKDF2',
      false,
      ['deriveKey'],
    );
    const aesKey = await crypto.subtle.deriveKey(
      {
        name: 'PBKDF2',
        salt: b64ToBytes(WRAPPED_PRIV.s) as BufferSource,
        iterations: 150000,
        hash: 'SHA-256',
      },
      baseKey,
      { name: 'AES-GCM', length: 256 },
      false,
      ['decrypt'],
    );
    const decBuf = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: b64ToBytes(WRAPPED_PRIV.iv) as BufferSource },
      aesKey,
      b64ToBytes(WRAPPED_PRIV.ct) as BufferSource,
    );
    const jwkJson = new TextDecoder().decode(decBuf);
    try {
      localStorage.setItem(OWNER_PRIV_JWK_KEY, jwkJson);
    } catch {}
    markAsOwnerDevice();
    cachedPrivKey = await crypto.subtle.importKey(
      'jwk',
      JSON.parse(jwkJson),
      { name: 'RSA-OAEP', hash: 'SHA-256' },
      false,
      ['decrypt'],
    );
    return cachedPrivKey;
  } catch {
    return null;
  }
}

let checkPromise: Promise<boolean> | null = null;

export function verifyOwnerAccess(): Promise<boolean> {
  if (isRegisteredOwnerDevice()) {
    revealNavbarPanelLinks();
    // Warm up decryption key in background if not cached yet
    getOwnerDecryptionKey().catch(() => {});
    return Promise.resolve(true);
  }
  if (checkPromise) return checkPromise;

  checkPromise = (async () => {
    const key = await getOwnerDecryptionKey();
    if (key) {
      markAsOwnerDevice();
      return true;
    }
    return false;
  })();

  return checkPromise;
}
