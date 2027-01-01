export interface SuggestionItem {
  id: string;
  name: string;
  topic: string;
  message: string;
  createdAt: string;
  read?: boolean;
  source?: 'cloud' | 'local';
}

// Public Google Apps Script Web App endpoint (safe to be public: listing & deleting require server-side password).
// Can also be saved dynamically in the Admin Panel (/tr/panel/) via localStorage.
export const DEFAULT_SUGGESTIONS_API_URL = '';

const STORAGE_ITEMS_KEY = 'mert_portfolio_suggestions_v1';
const STORAGE_API_KEY = 'mert_portfolio_suggestions_api_url';
const STORAGE_AUTH_KEY = 'mert_portfolio_panel_auth_v1';
const SESSION_TOKEN_KEY = 'mert_portfolio_panel_unlocked';

export function getApiUrl(): string {
  if (typeof window === 'undefined') return DEFAULT_SUGGESTIONS_API_URL;
  return (localStorage.getItem(STORAGE_API_KEY) || DEFAULT_SUGGESTIONS_API_URL || '').trim();
}

export function setApiUrl(url: string): void {
  if (typeof window === 'undefined') return;
  const clean = url.trim();
  if (clean) localStorage.setItem(STORAGE_API_KEY, clean);
  else localStorage.removeItem(STORAGE_API_KEY);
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
  localStorage.setItem(STORAGE_ITEMS_KEY, JSON.stringify(items));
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

  const apiUrl = getApiUrl();
  if (apiUrl) {
    try {
      const res = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'submit', item }),
      });
      const data = await res.json();
      if (data && data.ok) {
        return { ok: true, mode: 'cloud' };
      }
      return { ok: false, mode: 'cloud', error: data?.error || 'Sunucu yanıt vermedi.' };
    } catch {
      // Fallback to local save so message isn't lost on transient network errors
    }
  }

  const current = readLocalItems();
  current.unshift({ ...item, source: 'local' });
  writeLocalItems(current);
  return { ok: true, mode: 'local' };
}

// --- Local PBKDF2-SHA256 Password Verification (used when Cloud API is not yet linked) ---
function toHex(buf: ArrayBuffer | Uint8Array): string {
  const arr = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
  return Array.from(arr, (b) => b.toString(16).padStart(2, '0')).join('');
}

function fromHex(hex: string): Uint8Array {
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

async function deriveHash(password: string, salt: Uint8Array): Promise<string> {
  const enc = new TextEncoder();
  const keyMat = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt: salt as BufferSource, iterations: 120000, hash: 'SHA-256' },
    keyMat,
    256,
  );
  return toHex(bits);
}

export function hasLocalPassword(): boolean {
  return Boolean(localStorage.getItem(STORAGE_AUTH_KEY));
}

export async function setupLocalPassword(password: string): Promise<void> {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const hash = await deriveHash(password, salt);
  localStorage.setItem(STORAGE_AUTH_KEY, JSON.stringify({ salt: toHex(salt), hash }));
  sessionStorage.setItem(SESSION_TOKEN_KEY, password);
}

export async function verifyAndLoadSuggestions(password: string): Promise<{
  ok: boolean;
  items: SuggestionItem[];
  mode: 'cloud' | 'local';
  error?: string;
}> {
  const apiUrl = getApiUrl();
  if (apiUrl) {
    try {
      const res = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'list', password }),
      });
      const data = await res.json();
      if (!data || !data.ok) {
        return { ok: false, items: [], mode: 'cloud', error: data?.error || 'Şifre hatalı veya erişim reddedildi.' };
      }
      sessionStorage.setItem(SESSION_TOKEN_KEY, password);
      const cloudItems: SuggestionItem[] = Array.isArray(data.items)
        ? data.items.map((x: SuggestionItem) => ({ ...x, source: 'cloud' as const }))
        : [];
      const localItems = readLocalItems().map((x) => ({ ...x, source: 'local' as const }));
      const seen = new Set(cloudItems.map((x) => x.id));
      const merged = [...cloudItems, ...localItems.filter((x) => !seen.has(x.id))];
      merged.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
      return { ok: true, items: merged, mode: 'cloud' };
    } catch {
      return { ok: false, items: [], mode: 'cloud', error: 'Bulut servisine bağlanılamadı. URL bilgisini kontrol edin.' };
    }
  }

  const rawAuth = localStorage.getItem(STORAGE_AUTH_KEY);
  if (!rawAuth) {
    return { ok: false, items: [], mode: 'local', error: 'NO_PASSWORD_SET' };
  }
  try {
    const { salt, hash } = JSON.parse(rawAuth) as { salt: string; hash: string };
    const candidate = await deriveHash(password, fromHex(salt));
    if (candidate !== hash) {
      return { ok: false, items: [], mode: 'local', error: 'Şifre hatalı.' };
    }
    sessionStorage.setItem(SESSION_TOKEN_KEY, password);
    const items = readLocalItems().map((x) => ({ ...x, source: 'local' as const }));
    return { ok: true, items, mode: 'local' };
  } catch {
    return { ok: false, items: [], mode: 'local', error: 'Doğrulama hatası.' };
  }
}

export function getSavedSessionPassword(): string {
  return sessionStorage.getItem(SESSION_TOKEN_KEY) || '';
}

export function lockPanelSession(): void {
  sessionStorage.removeItem(SESSION_TOKEN_KEY);
}

export async function toggleReadStatus(id: string, source: 'cloud' | 'local' | undefined, password: string): Promise<boolean> {
  const apiUrl = getApiUrl();
  if (apiUrl && source === 'cloud') {
    try {
      const res = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'toggleRead', id, password }),
      });
      const data = await res.json();
      return Boolean(data?.ok);
    } catch {
      return false;
    }
  }
  const items = readLocalItems();
  const target = items.find((x) => x.id === id);
  if (!target) return false;
  target.read = !target.read;
  writeLocalItems(items);
  return true;
}

export async function removeSuggestion(id: string, source: 'cloud' | 'local' | undefined, password: string): Promise<boolean> {
  const apiUrl = getApiUrl();
  if (apiUrl && source === 'cloud') {
    try {
      const res = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'delete', id, password }),
      });
      const data = await res.json();
      return Boolean(data?.ok);
    } catch {
      return false;
    }
  }
  const next = readLocalItems().filter((x) => x.id !== id);
  writeLocalItems(next);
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
