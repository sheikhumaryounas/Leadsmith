import { useCallback, useEffect, useRef, useState } from 'react';

// Loads data from the API and re-loads when deps change. Keeps the last good data while reloading.
export function useLoad(fn, deps = []) {
  const [state, setState] = useState({ data: null, error: null, loading: true });
  const fnRef = useRef(fn);
  fnRef.current = fn;
  const load = useCallback(async () => {
    setState((s) => ({ ...s, loading: true, error: null }));
    try {
      const data = await fnRef.current();
      setState({ data, error: null, loading: false });
      return data;
    } catch (error) {
      setState((s) => ({ ...s, error, loading: false }));
      return null;
    }
  }, []);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { load(); }, deps);
  const setData = useCallback((updater) => setState((s) => ({ ...s, data: typeof updater === 'function' ? updater(s.data) : updater })), []);
  return { ...state, reload: load, setData };
}

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Shows the number straight away, then rolls to a new value when it changes (eased).
// Jumps straight there if motion is reduced.
export function useCountUp(target, ms = 300) {
  const [value, setValue] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    if (from.current === target) return undefined;
    if (prefersReducedMotion() || typeof requestAnimationFrame !== 'function') {
      setValue(target);
      from.current = target;
      return undefined;
    }
    const a = from.current;
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / ms);
      setValue(Math.round(a + (target - a) * (1 - (1 - p) ** 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
      else from.current = target;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return value;
}

// Runs an action, tracks "busy", and reports errors through the given toast.
// `ok` can be a message, or a function of the result returning a message or { message, action }.
export function useAction(toast) {
  const [busy, setBusy] = useState(null);
  const run = useCallback(async (key, fn, ok) => {
    setBusy(key);
    try {
      const out = await fn();
      const msg = out != null && ok ? (typeof ok === 'function' ? ok(out) : ok) : null;
      if (typeof msg === 'string') toast(msg);
      else if (msg) toast(msg.message, msg);
      return out;
    } catch (err) {
      toast(err.message, 'error');
      return null;
    } finally {
      setBusy(null);
    }
  }, [toast]);
  return { busy, run };
}

// Waits for typing to pause before calling `fn`. A call still waiting when the page closes or the
// person moves to another page is sent at once, so autosaved notes are never dropped.
export function useDebounced(fn, ms = 600) {
  const t = useRef();
  const pending = useRef(null);
  const fnRef = useRef(fn);
  fnRef.current = fn;
  useEffect(() => {
    const flush = () => {
      clearTimeout(t.current);
      if (!pending.current) return;
      const args = pending.current;
      pending.current = null;
      fnRef.current(...args);
    };
    window.addEventListener('pagehide', flush);
    return () => { window.removeEventListener('pagehide', flush); flush(); };
  }, []);
  return useCallback((...args) => {
    clearTimeout(t.current);
    pending.current = args;
    t.current = setTimeout(() => { pending.current = null; fnRef.current(...args); }, ms);
  }, [ms]);
}

// Light or dark. 'system' follows the device until the person picks one. index.html applies it before paint.
export function useTheme() {
  const [pref, setPref] = useStored('leadsmith-theme', 'system');
  const media = typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  const [sysDark, setSysDark] = useState(() => !!media?.matches);
  useEffect(() => {
    if (!media) return undefined;
    const on = (e) => setSysDark(e.matches);
    media.addEventListener?.('change', on);
    return () => media.removeEventListener?.('change', on);
  }, [media]);
  const theme = pref === 'system' ? (sysDark ? 'dark' : 'light') : pref;
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('theming');
    root.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0b0c0d' : '#131416');
    const t = setTimeout(() => root.classList.remove('theming'), 320);
    return () => clearTimeout(t);
  }, [theme]);
  const toggle = useCallback(() => setPref(theme === 'dark' ? 'light' : 'dark'), [theme, setPref]);
  return { theme, toggle };
}

export function useStored(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const v = localStorage.getItem(key);
      return v === null ? initial : JSON.parse(v);
    } catch {
      return initial;
    }
  });
  const set = useCallback((v) => {
    setValue(v);
    try { localStorage.setItem(key, JSON.stringify(v)); } catch { /* private mode */ }
  }, [key]);
  return [value, set];
}
