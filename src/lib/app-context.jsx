import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { api } from './api.js';
import { Icon } from './icons.jsx';

const AppCtx = createContext(null);
export const useApp = () => useContext(AppCtx);

// How long "Undo" stays open before an email actually goes.
export const HOLD_MS = import.meta.env.MODE === 'test' ? 400 : 5000;

const Check = () => (
  <svg className="toast-check" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <path d="m7.5 12.5 3 3 6-6.5" />
  </svg>
);

const DEFAULT_USER = {
  _id: 'demo-user',
  name: 'Dave Hartley',
  email: 'dave@ridgewayfab.co.uk',
  role: 'owner',
};

const DEFAULT_BUSINESS = {
  _id: 'demo-business',
  name: 'Ridgeway Fabrication',
  ownerName: 'Dave Hartley',
  email: 'info@ridgewayfab.co.uk',
  address: 'Unit 4, Bilton Works, Harrogate, North Yorkshire',
  areas: ['Harrogate', 'Leeds', 'York', 'Knaresborough', 'Ripon', 'Wetherby', 'Otley', 'Ilkley'],
  settings: { signature: 'Dave\nRidgeway Fabrication', bank: { accountName: 'Ridgeway Fabrication' } },
};

// Holds the signed-in user and business, the sidebar counts, and the toast.
export function AppProvider({ children }) {
  const [session, setSession] = useState({ user: DEFAULT_USER, business: DEFAULT_BUSINESS, ready: false });
  const [counts, setCounts] = useState(null);
  const [toastState, setToast] = useState(null);
  const [paused, setPaused] = useState(false);
  const holdRef = useRef(null);

  // One timer for whatever the toast is waiting on. It stops while the pointer or focus is on the toast,
  // so nobody loses an Undo because they were reaching for it.
  const live = useRef(null);
  const disarm = useCallback(() => { clearTimeout(live.current?.id); live.current = null; setPaused(false); }, []);
  const arm = useCallback((fn, ms) => {
    clearTimeout(live.current?.id);
    const l = { fn, left: ms, start: Date.now(), on: new Set() };
    l.id = setTimeout(() => { if (live.current === l) live.current = null; fn(); }, ms);
    live.current = l;
  }, []);
  const hush = useCallback((why) => {
    const l = live.current;
    if (!l) return;
    if (!l.on.size) { clearTimeout(l.id); l.left -= Date.now() - l.start; setPaused(true); }
    l.on.add(why);
  }, []);
  const wake = useCallback((why) => {
    const l = live.current;
    if (!l || !l.on.delete(why) || l.on.size) return;
    l.start = Date.now();
    l.id = setTimeout(() => { if (live.current === l) live.current = null; l.fn(); }, Math.max(l.left, 1500));
    setPaused(false);
  }, []);

  useEffect(() => {
    api.get('/auth/me')
      .then(({ user, business }) => setSession({ user: user || DEFAULT_USER, business: business || DEFAULT_BUSINESS, ready: true }))
      .catch(() => setSession({ user: DEFAULT_USER, business: DEFAULT_BUSINESS, ready: true }));
  }, []);

  // toast('Saved.') · toast('Failed', 'error') · toast('Lost.', { action: { label: 'Undo', onClick } })
  const toast = useCallback((message, opts = {}) => {
    const o = typeof opts === 'string' ? { kind: opts } : opts;
    const kind = o.kind || 'ok';
    disarm();
    setToast({ message, kind, action: o.action, ms: o.ms, id: Date.now() + Math.random() });
    if (kind !== 'pending') arm(() => setToast(null), o.action ? 7000 : kind === 'error' ? 5000 : 3400);
  }, [arm, disarm]);

  // Shows "message · Undo" for a few seconds. Resolves true if it should go ahead, false if undone.
  const hold = useCallback((message, ms = HOLD_MS) => new Promise((resolve) => {
    if (holdRef.current) holdRef.current.finish(true);
    let done = false;
    const finish = (go) => {
      if (done) return;
      done = true;
      if (live.current?.fn === send) disarm();
      holdRef.current = null;
      if (!go) toast('Cancelled. Nothing was sent.');
      resolve(go);
    };
    const send = () => finish(true);
    holdRef.current = { finish };
    toast(message, { kind: 'pending', ms, action: { label: 'Undo', onClick: () => finish(false) } });
    arm(send, ms);
  }), [toast, arm, disarm]);

  const refreshCounts = useCallback(async () => {
    if (!session.user || session.user.role === 'jobsheets') return;
    try { setCounts(await api.get('/counts')); } catch { /* sidebar counts are optional */ }
  }, [session.user]);

  useEffect(() => { refreshCounts(); }, [refreshCounts]);

  const signIn = useCallback(({ user, business }) => setSession({ user: user || DEFAULT_USER, business: business || DEFAULT_BUSINESS, ready: true }), []);
  const signOut = useCallback(async () => {
    try { await api.post('/auth/logout'); } catch { /* already logged out */ }
    setSession({ user: DEFAULT_USER, business: DEFAULT_BUSINESS, ready: true });
    setCounts(null);
  }, []);
  const setBusiness = useCallback((business) => setSession((s) => ({ ...s, business })), []);

  const value = useMemo(
    () => ({ ...session, counts, refreshCounts, toast, hold, signIn, signOut, setBusiness }),
    [session, counts, refreshCounts, toast, hold, signIn, signOut, setBusiness],
  );

  const t = toastState;
  return (
    <AppCtx.Provider value={value}>
      {children}
      <div
        className={`toast ${t ? 'show' : ''} ${t?.kind || ''} ${paused ? 'paused' : ''}`}
        role="status"
        aria-live="polite"
        onMouseEnter={() => hush('pointer')}
        onMouseLeave={() => wake('pointer')}
        onFocus={() => hush('focus')}
        onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) wake('focus'); }}
      >
        {t && (
          <>
            <span className="toast-ic" key={t.id}>
              {t.kind === 'ok' ? <Check /> : t.kind === 'error' ? <Icon name="alert" /> : <span className="toast-ring" />}
            </span>
            <span className="toast-msg" role={t.kind === 'error' ? 'alert' : undefined}>{t.message}</span>
            {t.action && (
              <button className="toast-act" onClick={() => { const fn = t.action.onClick; setToast(null); fn(); }}>{t.action.label}</button>
            )}
            {t.kind === 'pending' && t.ms && <i className="toast-bar" key={`b${t.id}`} style={{ animationDuration: `${t.ms}ms` }} />}
          </>
        )}
      </div>
    </AppCtx.Provider>
  );
}
