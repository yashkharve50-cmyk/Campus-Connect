const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000').replace(/\/+$/, '');

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers: { Accept: 'application/json', ...(options.body ? { 'Content-Type': 'application/json' } : {}), ...options.headers },
    });
  } catch {
    throw new Error(`Could not connect to CampusConnect. Check that the backend is running at ${API_BASE_URL}.`);
  }
  const payload = await response.json().catch(() => null);
  if (!response.ok) {
    const detail = payload?.detail;
    const message = detail === 'DUPLICATE_REGISTRATION'
      ? 'You are already registered for this event.'
      : detail === 'EVENT_FULL'
        ? 'This event just filled up. Please browse other events.'
        : (typeof detail === 'string' ? detail : `Request failed (${response.status}).`);
    const error = new Error(message);
    error.status = response.status;
    throw error;
  }
  return payload;
}

export const api = {
  events: (search = '') => request(`/api/events${search ? `?search=${encodeURIComponent(search)}` : ''}`),
  event: (id) => request(`/api/events/${encodeURIComponent(id)}`),
  register: (eventId) => request('/api/registrations', { method: 'POST', body: JSON.stringify({ event_id: eventId }) }),
  registrations: () => request('/api/me/registrations'),
};

export function eventDate(event) {
  const raw = event?.date || event?.event_date || event?.starts_at || event?.start_time || event?.start_date;
  if (!raw) return null;
  const date = new Date(raw);
  return Number.isNaN(date.getTime()) ? String(raw) : new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric', year: 'numeric' }).format(date);
}

export function eventTime(event) {
  const raw = event?.starts_at || event?.start_time;
  if (!raw) return null;
  const date = new Date(raw);
  if (!Number.isNaN(date.getTime())) return new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' }).format(date);
  return null;
}

export function eventLocation(event) {
  return event?.location || event?.venue || event?.venue_name || event?.room || null;
}

export function seatsLeft(event) {
  if (Number.isFinite(Number(event?.seats_left))) return Math.max(0, Number(event.seats_left));
  if (Number.isFinite(Number(event?.capacity))) return Math.max(0, Number(event.capacity) - Number(event?.booked_seats || 0));
  return null;
}
