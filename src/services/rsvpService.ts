import { weddingData } from '../data/weddingData';

export type AttendanceStatus = 'yes' | 'no' | 'maybe';

export interface RsvpPayload {
  fullName: string;
  attendance: AttendanceStatus;
  partnerName: string;
  guestCount: number;
  mealPreference: string;
  dietaryRequirements: string;
  drinkPreference: string;
  songRequest: string;
  personalMessage: string;
  selectedMoments: string[];
  responseToken?: string;
}

export interface RsvpResponseRecord extends RsvpPayload {
  guestId: number | string;
  responseToken: string;
  submittedAt: string;
  updatedAt?: string;
  isDemoMode: boolean;
}

const DEMO_STORAGE_KEY = 'ruby_hour_rsvp_demo_self_record';

export function isRsvpDemoMode(): boolean {
  return !weddingData.screen09Rsvp.apiBaseUrl.trim();
}

export function getSavedSelfToken(): string | null {
  try {
    return localStorage.getItem('ruby_hour_rsvp_token');
  } catch {
    return null;
  }
}

export function getSavedDemoSelfRecord(): RsvpResponseRecord | null {
  try {
    const raw = localStorage.getItem(DEMO_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as RsvpResponseRecord) : null;
  } catch {
    return null;
  }
}

function generateSecureToken(): string {
  const bytes = new Uint8Array(16);
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
  }
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

export async function submitRsvp(payload: RsvpPayload): Promise<RsvpResponseRecord> {
  const baseUrl = weddingData.screen09Rsvp.apiBaseUrl.trim();

  if (!baseUrl) {
    await new Promise((r) => setTimeout(r, 750));
    const existing = getSavedDemoSelfRecord();
    if (
      existing &&
      existing.fullName.trim().toLowerCase() === payload.fullName.trim().toLowerCase() &&
      !payload.responseToken
    ) {
      throw new Error(
        'A demo response for this name was already recorded in this browser. Use "Edit My Response" below to update it.'
      );
    }

    const token = payload.responseToken || generateSecureToken();
    const record: RsvpResponseRecord = {
      ...payload,
      guestId: existing?.guestId || `DEMO-${Math.floor(1000 + Math.random() * 9000)}`,
      responseToken: token,
      submittedAt: existing?.submittedAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isDemoMode: true,
    };
    try {
      localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(record));
      localStorage.setItem('ruby_hour_rsvp_token', token);
    } catch {
      // Ignore storage failures
    }
    return record;
  }

  const res = await fetch(`${baseUrl}/submit-rsvp.php`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data?.ok) {
    throw new Error(data?.error || `Failed to save RSVP (status ${res.status}).`);
  }

  const record: RsvpResponseRecord = {
    ...payload,
    guestId: data.guestId,
    responseToken: data.responseToken,
    submittedAt: data.submittedAt || new Date().toISOString(),
    isDemoMode: false,
  };
  try {
    localStorage.setItem('ruby_hour_rsvp_token', record.responseToken);
  } catch {
    // Ignore storage failures
  }
  return record;
}

export async function updateRsvp(payload: RsvpPayload & { responseToken: string }): Promise<RsvpResponseRecord> {
  const baseUrl = weddingData.screen09Rsvp.apiBaseUrl.trim();

  if (!baseUrl) {
    await new Promise((r) => setTimeout(r, 650));
    const existing = getSavedDemoSelfRecord();
    const record: RsvpResponseRecord = {
      ...payload,
      guestId: existing?.guestId || `DEMO-${Math.floor(1000 + Math.random() * 9000)}`,
      responseToken: payload.responseToken,
      submittedAt: existing?.submittedAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isDemoMode: true,
    };
    try {
      localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage failures
    }
    return record;
  }

  const res = await fetch(`${baseUrl}/update-rsvp.php`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data?.ok) {
    throw new Error(data?.error || `Failed to update RSVP (status ${res.status}).`);
  }

  return {
    ...payload,
    guestId: data.guestId,
    responseToken: data.responseToken,
    submittedAt: data.submittedAt,
    updatedAt: data.updatedAt || new Date().toISOString(),
    isDemoMode: false,
  };
}
