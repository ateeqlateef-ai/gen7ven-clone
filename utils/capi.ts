export interface CapiClientUserData {
  email?: string;
  phone?: string;
}

export interface CapiClientEventData {
  eventId?: string;
  userData?: CapiClientUserData;
  customData?: Record<string, unknown>;
}

export function generateMetaEventId(prefix = 'evt'): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}_${crypto.randomUUID()}`;
  }
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`;
}

function getCookieValue(name: string): string | undefined {
  if (typeof document === 'undefined' || !document.cookie) return undefined;
  const cookies = document.cookie.split(';');
  for (const rawCookie of cookies) {
    const [rawKey, ...rest] = rawCookie.split('=');
    if (rawKey && rawKey.trim() === name) {
      const value = rest.join('=').trim();
      return value ? decodeURIComponent(value) : undefined;
    }
  }
  return undefined;
}

function getFbcValue(): string | undefined {
  const cookieFbc = getCookieValue('_fbc');
  if (cookieFbc) return cookieFbc;
  if (typeof window === 'undefined') return undefined;
  try {
    const fbclid = new URLSearchParams(window.location.search).get('fbclid');
    if (fbclid) {
      return `fb.1.${Date.now()}.${fbclid}`;
    }
  } catch {
    return undefined;
  }
  return undefined;
}

export async function sendCapiEvent(
  eventName: string,
  data: CapiClientEventData = {}
): Promise<void> {
  if (typeof window === 'undefined') return;

  const eventId = data.eventId || generateMetaEventId(eventName.toLowerCase());
  const payload = {
    event_name: eventName,
    event_id: eventId,
    event_time: Math.floor(Date.now() / 1000),
    url: window.location.href,
    user_data: {
      email: data.userData?.email,
      phone: data.userData?.phone,
      fbp: getCookieValue('_fbp'),
      fbc: getFbcValue(),
      client_user_agent: typeof navigator !== 'undefined' ? navigator.userAgent : undefined
    },
    custom_data: data.customData
  };

  try {
    await fetch('/api/capi', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify(payload),
      keepalive: true
    });
  } catch {
    // Never interrupt visitor interaction if CAPI endpoint is unreachable
  }
}
