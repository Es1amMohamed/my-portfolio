export type ContactFieldErrors = Record<string, string[]>;

export class ContactApiError extends Error {
  public readonly fieldErrors: ContactFieldErrors;

  constructor(message: string, fieldErrors: ContactFieldErrors = {}) {
    super(message);
    this.fieldErrors = fieldErrors;
  }
}

export interface ContactPayload {
  sender_name: string;
  sender_email: string;
  subject: string;
  message: string;
}

export async function sendContactMessage(payload: ContactPayload, signal?: AbortSignal): Promise<void> {
  const res = await fetch(`${import.meta.env.VITE_API_BASE_URL ?? ''}/api/send`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
    signal,
  });

  const data = await res.json().catch(() => null);

  if (!res.ok || data?.success === false) {
    const message = data?.error?.message || data?.message || 'Request failed with status ' + res.status;
    const details = typeof data?.error?.details === 'object' ? data.error.details : {};
    throw new ContactApiError(message, details);
  }
}
