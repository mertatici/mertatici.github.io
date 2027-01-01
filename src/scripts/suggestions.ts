import { getOwnerDecryptionKey } from './owner';

export interface SuggestionItem {
  id: string;
  name: string;
  topic: string;
  message: string;
  createdAt: string;
  read?: boolean;
  source?: 'cloud' | 'local';
}

interface EncryptedEnvelope {
  id: string;
  ts: string;
  ek: string;
  iv: string;
  ct: string;
}

interface CloudInboxDoc {
  v: number;
  envelopes: EncryptedEnvelope[];
  readIds: string[];
  deletedIds: string[];
}

// End-to-end RSA-OAEP-2048 + AES-256-GCM encrypted cloud inbox.
// Visitors encrypt with PUBLIC_JWK; only Mert Bey's registered computer holds/unwraps the RSA private key.
const CLOUD_INBOX_URL = 'https://textdb.dev/api/data/aa0098af-cbc0-48c1-aeb9-8586ece43dfb';
const PUBLIC_JWK: JsonWebKey = {
  kty: 'RSA',
  n: 'r-IPQeFsf4ybU8vzEXrxXO_YhgvEOZOmynvlOxywDvonc4EMn-BuKkHzSfzYYqtmjo0cOL1UxCjWXIjJ8W4rT6li2499Obxz-s-bfAEA0mRDw96WH5w_6ZY-vb4METGwovIlGqznf3P_Z2VGUnjltw7QVM4D4VBiX2awZTE_NZPHcds386_J8tKeRLw-rZakBju52KxgOr-95VKBe0vBPG5ZyJyKu6uxUWALI5S3MxFLmUm_57q0yWeoZaFy-gpO6CbUcdx4yGVX0wYgPtsXxIEKAsUvqvX-XBYN77hLSwk-PJ9X2N2Vg3W5XxmbFb1rw1sqvf23mQwDJP1bZ916Nw',
  e: 'AQAB',
  alg: 'RSA-OAEP-256',
  ext: true,
};

const STORAGE_ITEMS_KEY = 'mert_portfolio_suggestions_v1';
const SYNC_CHANNEL_NAME = 'mert_portfolio_suggestions_sync';

function bytesToB64(bytes: Uint8Array): string {
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin);
}

function b64ToBytes(b64: string): Uint8Array {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

function notifyLiveListeners(): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent('mert:suggestions-updated'));
  try {
    const bc = new BroadcastChannel(SYNC_CHANNEL_NAME);
    bc.postMessage('updated');
    bc.close();
  } catch {}
}

export function onSuggestionsChanged(cb: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const handler = () => cb();
  window.addEventListener('mert:suggestions-updated', handler);
  window.addEventListener('storage', handler);
  let bc: BroadcastChannel | null = null;
  try {
    bc = new BroadcastChannel(SYNC_CHANNEL_NAME);
    bc.onmessage = handler;
  } catch {}
  return () => {
    window.removeEventListener('mert:suggestions-updated', handler);
    window.removeEventListener('storage', handler);
    try {
      bc?.close();
    } catch {}
  };
}

function readLocalItems(): SuggestionItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_ITEMS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeLocalItems(items: SuggestionItem[]): void {
  try {
    localStorage.setItem(STORAGE_ITEMS_KEY, JSON.stringify(items));
  } catch {}
}

async function fetchCloudDoc(): Promise<CloudInboxDoc> {
  try {
    const res = await fetch(`${CLOUD_INBOX_URL}?t=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) return { v: 1, envelopes: [], readIds: [], deletedIds: [] };
    const text = (await res.text()).trim();
    if (!text) return { v: 1, envelopes: [], readIds: [], deletedIds: [] };
    const parsed = JSON.parse(text);
    return {
      v: 1,
      envelopes: Array.isArray(parsed?.envelopes) ? parsed.envelopes : [],
      readIds: Array.isArray(parsed?.readIds) ? parsed.readIds : [],
      deletedIds: Array.isArray(parsed?.deletedIds) ? parsed.deletedIds : [],
    };
  } catch {
    return { v: 1, envelopes: [], readIds: [], deletedIds: [] };
  }
}

async function saveCloudDoc(doc: CloudInboxDoc): Promise<boolean> {
  const payload = new TextEncoder().encode(JSON.stringify(doc));
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetch(CLOUD_INBOX_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain' },
        body: payload,
      });
      if (res.ok) return true;
    } catch {}
  }
  return false;
}

let cachedPubKey: CryptoKey | null = null;
async function getPublicKey(): Promise<CryptoKey> {
  if (cachedPubKey) return cachedPubKey;
  cachedPubKey = await crypto.subtle.importKey(
    'jwk',
    PUBLIC_JWK,
    { name: 'RSA-OAEP', hash: 'SHA-256' },
    false,
    ['encrypt'],
  );
  return cachedPubKey;
}

async function encryptSuggestion(item: SuggestionItem): Promise<EncryptedEnvelope> {
  const pubKey = await getPublicKey();
  const aesKey = await crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, true, ['encrypt']);
  const rawAes = new Uint8Array(await crypto.subtle.exportKey('raw', aesKey));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const plainBytes = new TextEncoder().encode(JSON.stringify(item));
  const ctBuf = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, aesKey, plainBytes);
  const ekBuf = await crypto.subtle.encrypt({ name: 'RSA-OAEP' }, pubKey, rawAes);
  return {
    id: item.id,
    ts: item.createdAt,
    ek: bytesToB64(new Uint8Array(ekBuf)),
    iv: bytesToB64(iv),
    ct: bytesToB64(new Uint8Array(ctBuf)),
  };
}

async function decryptEnvelope(env: EncryptedEnvelope, privKey: CryptoKey): Promise<SuggestionItem | null> {
  try {
    const rawAes = await crypto.subtle.decrypt(
      { name: 'RSA-OAEP' },
      privKey,
      b64ToBytes(env.ek) as BufferSource,
    );
    const aesKey = await crypto.subtle.importKey('raw', rawAes, { name: 'AES-GCM' }, false, ['decrypt']);
    const plainBuf = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: b64ToBytes(env.iv) as BufferSource },
      aesKey,
      b64ToBytes(env.ct) as BufferSource,
    );
    const parsed = JSON.parse(new TextDecoder().decode(plainBuf)) as SuggestionItem;
    return parsed;
  } catch {
    return null;
  }
}

export async function submitSuggestion(input: {
  name: string;
  topic: string;
  message: string;
  lang: string;
}): Promise<{ ok: boolean; mode: 'cloud' | 'local'; error?: string }> {
  const item: SuggestionItem = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name: input.name.trim() || (input.lang === 'tr' ? 'Anonim Ziyaretçi' : 'Anonymous Visitor'),
    topic: input.topic.trim() || (input.lang === 'tr' ? 'Genel Öneri' : 'General Suggestion'),
    message: input.message.trim(),
    createdAt: new Date().toISOString(),
    read: false,
  };

  // Always mirror locally on the submitting browser for instant 0ms feedback
  const localCurrent = readLocalItems();
  localCurrent.unshift({ ...item, source: 'local' });
  writeLocalItems(localCurrent);

  // Encrypt with RSA-2048 Public Key and push to shared Cloud Inbox
  let cloudSaved = false;
  try {
    const env = await encryptSuggestion(item);
    const doc = await fetchCloudDoc();
    doc.envelopes = [env, ...doc.envelopes.filter((e) => e.id !== env.id)].slice(0, 400);
    cloudSaved = await saveCloudDoc(doc);
  } catch {}

  notifyLiveListeners();
  if (cloudSaved) {
    return { ok: true, mode: 'cloud' };
  }

  const isLocalHost =
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
  if (isLocalHost) {
    return { ok: true, mode: 'local' };
  }
  return {
    ok: false,
    mode: 'local',
    error:
      input.lang === 'tr'
        ? 'Sunucuya bağlanılamadı, lütfen tekrar deneyin.'
        : 'Could not reach the server, please try again.',
  };
}

export async function loadOwnerSuggestions(): Promise<{
  ok: boolean;
  items: SuggestionItem[];
  cloudConnected: boolean;
}> {
  const privKey = await getOwnerDecryptionKey();
  const doc = await fetchCloudDoc();
  const readSet = new Set(doc.readIds);
  const deletedSet = new Set(doc.deletedIds);

  const cloudItems: SuggestionItem[] = [];
  if (privKey && doc.envelopes.length > 0) {
    for (const env of doc.envelopes) {
      if (deletedSet.has(env.id)) continue;
      const dec = await decryptEnvelope(env, privKey);
      if (dec) {
        cloudItems.push({
          ...dec,
          read: readSet.has(dec.id) || Boolean(dec.read),
          source: 'cloud',
        });
      }
    }
  }

  // Also merge any earlier local-only items (and upload them to cloud automatically so localhost <-> github.io unify!)
  const localItems = readLocalItems().filter((x) => !deletedSet.has(x.id));
  const seenIds = new Set(cloudItems.map((x) => x.id));
  const unsyncedLocals: SuggestionItem[] = [];
  for (const loc of localItems) {
    if (!seenIds.has(loc.id)) {
      seenIds.add(loc.id);
      const mergedItem: SuggestionItem = {
        ...loc,
        read: readSet.has(loc.id) || Boolean(loc.read),
        source: 'local',
      };
      cloudItems.push(mergedItem);
      unsyncedLocals.push(mergedItem);
    }
  }

  if (unsyncedLocals.length > 0) {
    (async () => {
      try {
        const latest = await fetchCloudDoc();
        const existingEnvIds = new Set(latest.envelopes.map((e) => e.id));
        for (const u of unsyncedLocals) {
          if (!existingEnvIds.has(u.id)) {
            latest.envelopes.unshift(await encryptSuggestion(u));
          }
        }
        await saveCloudDoc(latest);
      } catch {}
    })();
  }

  cloudItems.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
  return { ok: true, items: cloudItems, cloudConnected: Boolean(privKey) };
}

export async function toggleReadStatus(id: string): Promise<boolean> {
  // Update local mirror
  const locals = readLocalItems();
  const hit = locals.find((x) => x.id === id);
  if (hit) {
    hit.read = !hit.read;
    writeLocalItems(locals);
  }

  // Update cloud readIds
  const doc = await fetchCloudDoc();
  const idx = doc.readIds.indexOf(id);
  if (idx >= 0) doc.readIds.splice(idx, 1);
  else doc.readIds.push(id);
  await saveCloudDoc(doc);
  notifyLiveListeners();
  return true;
}

export async function removeSuggestion(id: string): Promise<boolean> {
  // Remove from local mirror
  writeLocalItems(readLocalItems().filter((x) => x.id !== id));

  // Remove from cloud envelopes & record tombstoned id
  const doc = await fetchCloudDoc();
  doc.envelopes = doc.envelopes.filter((e) => e.id !== id);
  if (!doc.deletedIds.includes(id)) doc.deletedIds.push(id);
  doc.readIds = doc.readIds.filter((r) => r !== id);
  await saveCloudDoc(doc);
  notifyLiveListeners();
  return true;
}

export function buildComposeEmailUrl(email: string, name: string, topic: string, message: string, lang: string): string {
  const cleanName = name.trim() || (lang === 'tr' ? 'Ziyaretçi' : 'Visitor');
  const cleanTopic = topic.trim() || (lang === 'tr' ? 'Portfolyo Öneri & Görüş' : 'Portfolio Suggestion');
  const subject = `[Mert Atıcı Portfolyo] ${cleanTopic}`;
  const body =
    lang === 'tr'
      ? `Merhaba Mert,\n\nGönderen: ${cleanName}\nKonu: ${cleanTopic}\n\nÖneri / Mesaj:\n${message.trim()}\n`
      : `Hello Mert,\n\nFrom: ${cleanName}\nTopic: ${cleanTopic}\n\nMessage:\n${message.trim()}\n`;

  const isMobile = typeof navigator !== 'undefined' && /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  if (isMobile) {
    return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
