import { useCallback, useEffect, useMemo, useState } from 'react';
import { api, eventDate, eventLocation, eventTime, seatsLeft } from './api.js';

const CATEGORIES = ['All', 'AI', 'Robotics', 'Open Source'];

function Icon({ children, className = '' }) {
  return <span className={`material-symbols-outlined ${className}`} aria-hidden="true">{children}</span>;
}

function navigate(path) {
  window.history.pushState({}, '', path);
  window.dispatchEvent(new PopStateEvent('popstate'));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function Link({ to, className = '', children, ...props }) {
  return <a href={to} className={className} onClick={(event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault(); navigate(to);
  }} {...props}>{children}</a>;
}

function useRoute() {
  const [path, setPath] = useState(window.location.pathname);
  useEffect(() => {
    const update = () => setPath(window.location.pathname);
    window.addEventListener('popstate', update);
    return () => window.removeEventListener('popstate', update);
  }, []);
  return path;
}

function Header({ active }) {
  return <header className="topbar">
    <div className="topbar-inner">
      <Link to="/" className="brand"><span className="brand-mark"><Icon>school</Icon></span><span>CampusConnect</span></Link>
      <nav className="nav-links" aria-label="Primary navigation">
        <Link to="/" aria-current={active === 'explore' ? 'page' : undefined} className={active === 'explore' ? 'nav-link active' : 'nav-link'}>Explore Events</Link>
        <Link to="/my-registrations" aria-current={active === 'registrations' ? 'page' : undefined} className={active === 'registrations' ? 'nav-link active' : 'nav-link'}>My Registrations</Link>
      </nav>
      <div className="student-pill"><span className="avatar"><Icon>person</Icon></span><span>Campus student</span></div>
    </div>
  </header>;
}

function Loading({ label = 'Loading events' }) {
  return <div className="state-card" role="status"><span className="spinner" /><span>{label}…</span></div>;
}

function ErrorState({ message, onRetry }) {
  return <div className="state-card error-state" role="alert"><span className="state-icon"><Icon>cloud_off</Icon></span><h2>We couldn’t load that</h2><p>{message}</p>{onRetry && <button className="button secondary-button" onClick={onRetry}>Try again</button>}</div>;
}

function EmptyState({ title, message, action }) {
  return <div className="state-card"><span className="state-icon"><Icon>event_available</Icon></span><h2>{title}</h2><p>{message}</p>{action}</div>;
}

function EventArtwork({ title, category = '' }) {
  const key = `${title || ''} ${category}`.toLowerCase();
  const symbol = key.includes('robot') ? 'smart_toy' : key.includes('open') || key.includes('code') ? 'code' : key.includes('design') ? 'draw' : 'auto_awesome';
  return <div className={`event-art ${key.includes('robot') ? 'art-robot' : key.includes('open') ? 'art-code' : ''}`} aria-hidden="true">
    <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="art-glow" />
    <div className="art-icon"><Icon>{symbol}</Icon></div><span className="art-spark spark-one">✦</span><span className="art-spark spark-two">✧</span>
  </div>;
}

function getCategory(event) {
  const text = `${event?.title || ''} ${event?.category || ''}`.toLowerCase();
  if (text.includes('robot')) return 'Robotics';
  if (text.includes('open source') || text.includes('open-source')) return 'Open Source';
  if (text.includes('ai') || text.includes('llm') || text.includes('machine learning')) return 'AI';
  return event?.category || 'Campus';
}

function EventCard({ event }) {
  const remaining = seatsLeft(event);
  const date = eventDate(event);
  const location = eventLocation(event);
  return <article className="event-card">
    <Link to={`/events/${encodeURIComponent(event.id)}`} className="art-link" aria-label={`View ${event.title}`}><EventArtwork title={event.title} category={getCategory(event)} /></Link>
    <div className="event-card-content">
      <div className="card-heading-row"><span className="category-label">{getCategory(event)}</span>{event.status && <span className={`status-label ${event.status === 'open' ? 'status-open' : 'status-closed'}`}>{event.status === 'open' ? 'Open' : event.status}</span>}</div>
      <h2><Link to={`/events/${encodeURIComponent(event.id)}`}>{event.title || 'Campus event'}</Link></h2>
      <div className="event-meta">
        {date && <div className="meta-row"><Icon>calendar_today</Icon><span>{date}</span></div>}
        {location && <div className="meta-row"><Icon>location_on</Icon><span>{location}</span></div>}
        {remaining !== null && <span className={`seat-pill ${remaining === 0 ? 'seat-full' : ''}`}>{remaining} {remaining === 1 ? 'seat' : 'seats'} left</span>}
      </div>
      <Link to={`/events/${encodeURIComponent(event.id)}`} className="button primary-button card-button">View Details <span aria-hidden="true">→</span></Link>
    </div>
  </article>;
}

function ExploreEvents() {
  const [search, setSearch] = useState('');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [events, setEvents] = useState([]);
  const [state, setState] = useState('loading');
  const [error, setError] = useState('');
  const load = useCallback(async (term = query) => {
    setState('loading'); setError('');
    try {
      const result = await api.events(term);
      setEvents(Array.isArray(result) ? result : []); setState('ready');
    } catch (err) { setError(err.message); setState('error'); }
  }, [query]);
  useEffect(() => { load(''); }, []);
  const visibleEvents = useMemo(() => events.filter((event) => category === 'All' || getCategory(event) === category), [events, category]);
  function submit(event) { event.preventDefault(); setQuery(search.trim()); load(search.trim()); }
  return <><Header active="explore" /><main className="page-shell explore-page">
    <section className="page-intro"><span className="eyebrow"><span className="eyebrow-dot" /> CAMPUS LIFE, CONNECTED</span><h1>Find your next campus experience.</h1><p>Discover student-led workshops, build nights, and technical sprints happening across campus this semester.</p></section>
    <section className="browse-tools" aria-label="Search and filter events">
      <form className="search-form" role="search" onSubmit={submit}><Icon>search</Icon><input type="search" aria-label="Search events" placeholder="Search events..." value={search} onChange={(event) => setSearch(event.target.value)} /><button type="submit" aria-label="Submit search"><Icon>arrow_forward</Icon></button></form>
      <div className="filter-row" role="group" aria-label="Filter events by category">{CATEGORIES.map((item) => <button key={item} type="button" aria-pressed={category === item} className={`filter-chip ${category === item ? 'selected' : ''}`} onClick={() => setCategory(item)}>{item}</button>)}</div>
    </section>
    <section className="events-section" aria-label="Upcoming campus events"><div className="section-heading"><div><span className="section-kicker">WHAT’S HAPPENING</span><h2>Upcoming events</h2></div>{state === 'ready' && <span className="result-count">{visibleEvents.length} {visibleEvents.length === 1 ? 'event' : 'events'}</span>}</div>
      {state === 'loading' && <Loading />}
      {state === 'error' && <ErrorState message={error} onRetry={() => load()} />}
      {state === 'ready' && visibleEvents.length === 0 && <EmptyState title={events.length ? 'No events in this category' : 'No events yet'} message={events.length ? 'Try another category or clear your search.' : 'New campus experiences will show up here when they’re available.'} action={events.length > 0 && (query || category !== 'All') ? <button className="button secondary-button" onClick={() => { setSearch(''); setQuery(''); setCategory('All'); load(''); }}>Clear filters</button> : null} />}
      {state === 'ready' && visibleEvents.length > 0 && <div className="events-grid">{visibleEvents.map((event) => <EventCard key={event.id} event={event} />)}</div>}
    </section>
  </main></>;
}

function EventDetails({ eventId, onRegistered }) {
  const [event, setEvent] = useState(null);
  const [state, setState] = useState('loading');
  const [error, setError] = useState('');
  const [registering, setRegistering] = useState(false);
  const [registrationError, setRegistrationError] = useState('');
  const [alreadyRegistered, setAlreadyRegistered] = useState(false);
  const load = useCallback(async () => {
    setState('loading'); setError('');
    try { setEvent(await api.event(eventId)); setState('ready'); }
    catch (err) { setError(err.message); setState('error'); }
  }, [eventId]);
  useEffect(() => { load(); }, [load]);
  async function register() {
    setRegistering(true); setRegistrationError('');
    try {
      const result = await api.register(eventId);
      onRegistered({ result, event });
      navigate('/confirmation');
    } catch (err) {
      if (err.status === 409 && err.message.includes('already registered')) setAlreadyRegistered(true);
      setRegistrationError(err.message);
      if (err.message.includes('filled up')) load();
    } finally { setRegistering(false); }
  }
  const remaining = seatsLeft(event || {});
  const full = remaining === 0 || event?.status !== 'open';
  if (state === 'loading') return <><Header active="explore" /><main className="page-shell narrow-shell"><Loading label="Loading event details" /></main></>;
  if (state === 'error') return <><Header active="explore" /><main className="page-shell narrow-shell"><ErrorState message={error} onRetry={load} /><Link className="back-link" to="/">← Back to events</Link></main></>;
  return <><Header active="explore" /><main className="page-shell detail-shell">
    <Link to="/" className="back-link"><Icon>arrow_back</Icon> All events</Link>
    <div className="detail-layout"><article className="detail-main">
      <div className="detail-art"><EventArtwork title={event?.title} category={getCategory(event)} /><span className="detail-category">{getCategory(event)}</span></div>
      <div className="detail-copy"><span className="section-kicker">CAMPUS EVENT</span><h1>{event?.title || 'Campus event'}</h1>
        <div className="detail-facts">{eventDate(event) && <span><Icon>calendar_today</Icon>{eventDate(event)}{eventTime(event) ? ` · ${eventTime(event)}` : ''}</span>}{eventLocation(event) && <span><Icon>location_on</Icon>{eventLocation(event)}</span>}{remaining !== null && <span><Icon>event_seat</Icon>{remaining} seats left</span>}</div>
        {event?.description && <><div className="detail-divider" /><h2>About this event</h2><p className="event-description">{event.description}</p></>}
      </div>
    </article><aside className="register-panel"><span className="panel-icon"><Icon>event_available</Icon></span><h2>Save your spot</h2><p>{remaining !== null ? `${remaining} ${remaining === 1 ? 'seat' : 'seats'} left to join this campus experience.` : 'Join your campus community at this event.'}</p>
      {alreadyRegistered ? <div className="registered-badge"><Icon>check_circle</Icon> You’re registered</div> : <button className="button primary-button register-button" onClick={register} disabled={full || registering}>{registering ? <><span className="button-spinner" /> Registering…</> : full ? 'Registration closed' : 'Register Now'}</button>}
      {registrationError && <div className="inline-error" role="alert">{registrationError}</div>}
      <p className="panel-note"><Icon>verified_user</Icon> Registration is quick and free</p>
    </aside></div>
  </main></>;
}

function RegistrationConfirmation({ latest }) {
  const [registrations, setRegistrations] = useState([]);
  const [state, setState] = useState('loading');
  const [error, setError] = useState('');
  const load = useCallback(async () => {
    setState('loading'); setError('');
    try { const result = await api.registrations(); setRegistrations(Array.isArray(result) ? result : []); setState('ready'); }
    catch (err) { setError(err.message); setState('error'); }
  }, []);
  useEffect(() => { load(); }, [load]);
  const latestTitle = latest?.event?.title;
  return <><Header active="registrations" /><main className="page-shell narrow-shell registrations-page">
    {latest && <section className="confirmation-card" aria-label="Registration confirmation"><div className="success-mark"><Icon>check_circle</Icon></div><span className="confirmed-pill"><Icon>check_circle</Icon> Confirmed</span><h1>You’re registered{latestTitle ? ` for ${latestTitle}` : ''}!</h1><p>Your place is saved. You can find your registration details below.</p><Link to="/my-registrations" className="button primary-button">Go to My Registrations</Link></section>}
    <section className="registrations-list" id="my-registrations" aria-label="My Registrations"><div className="section-heading"><div><span className="section-kicker">YOUR CAMPUS PLANS</span><h2>My Registrations</h2></div>{state === 'ready' && <span className="result-count">{registrations.length} {registrations.length === 1 ? 'event' : 'events'}</span>}</div>
      {state === 'loading' && <Loading label="Loading your registrations" />}{state === 'error' && <ErrorState message={error} onRetry={load} />}
      {state === 'ready' && registrations.length === 0 && <EmptyState title="Nothing on your calendar yet" message="When you register for a campus event, it’ll appear here." action={<Link to="/" className="button primary-button">Explore Events</Link>} />}
      {state === 'ready' && registrations.length > 0 && <div className="registration-items">{registrations.map((item) => { const event = item.events || {}; const date = eventDate(event); const place = eventLocation(event); return <article className="registration-item" key={item.id}><div className="registration-symbol"><Icon>event</Icon></div><div className="registration-info"><h3>{event.title || 'Campus event'}</h3><div className="registration-meta">{date && <span><Icon>calendar_today</Icon>{date}{eventTime(event) ? ` · ${eventTime(event)}` : ''}</span>}{place && <span><Icon>location_on</Icon>{place}</span>}{!date && !place && <span>Registration confirmed</span>}</div></div><span className="registered-badge"><Icon>check_circle</Icon> Registered</span></article>; })}</div>}
    </section>
  </main></>;
}

export default function App() {
  const path = useRoute();
  const [latest, setLatest] = useState(() => {
    try { return JSON.parse(sessionStorage.getItem('campusconnect-latest-registration') || 'null'); } catch { return null; }
  });
  const handleRegistered = (value) => {
    setLatest(value);
    try { sessionStorage.setItem('campusconnect-latest-registration', JSON.stringify(value)); } catch { /* session storage may be unavailable */ }
  };
  if (path.startsWith('/events/')) return <EventDetails key={path} eventId={decodeURIComponent(path.slice('/events/'.length))} onRegistered={handleRegistered} />;
  if (path === '/confirmation') return <RegistrationConfirmation latest={latest} />;
  if (path === '/my-registrations') return <RegistrationConfirmation latest={null} />;
  return <ExploreEvents />;
}
