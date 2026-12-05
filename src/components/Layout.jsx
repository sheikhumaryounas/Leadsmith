import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate, useOutletContext } from 'react-router-dom';
import { Icon } from '../lib/icons.jsx';
import { useApp } from '../lib/app-context.jsx';
import { useStored, useTheme } from '../lib/hooks.js';
import { NewEnquiryModal } from './NewEnquiryModal.jsx';
import { CommandPalette } from './CommandPalette.jsx';
import { Modal, Switch } from './ui.jsx';
import { LogoTile, Wordmark } from './Logo.jsx';

const NAV = [
  ['Work', [['/', 'Dashboard', 'grid', null, true, 'Home'], ['/today', 'Today', 'cal', 'needsYou'], ['/enquiries', 'All enquiries', 'inbox', 'enquiries', false, 'Enquiries']]],
  ['Money', [['/quotes', 'Quotes', 'doc', 'quotes'], ['/jobs', 'Jobs', 'wrench', 'jobsOpen']]],
];
const WORKSHOP_NAV = [['Workshop', [['/jobs', 'Jobs', 'wrench', null]]]];
const KEYS = [['Search and commands', 'Ctrl K'], ['Dashboard', '0'], ['Today', '1'], ['All enquiries', '2'], ['Follow-ups', '3'], ['Quotes', '4'], ['Jobs', '5'], ['Weekly report', '6'], ['Settings', ','], ['Hide or show sidebar', '['], ['Light or dark', 'T'], ['Add enquiry', 'N'], ['Shortcuts', '?'], ['Close', 'Esc']];
const ROUTES = { 0: '/', 1: '/today', 2: '/enquiries', 3: '/follow-ups', 4: '/quotes', 5: '/jobs', 6: '/report' };
const PAGES = [
  { to: '/', label: 'Dashboard', icon: 'grid', key: '0' },
  { to: '/today', label: 'Today', icon: 'cal', key: '1' },
  { to: '/enquiries', label: 'All enquiries', icon: 'inbox', key: '2' },
  { to: '/follow-ups', label: 'Follow-ups', icon: 'clock', key: '3' },
  { to: '/quotes', label: 'Quotes', icon: 'doc', key: '4' },
  { to: '/jobs', label: 'Jobs', icon: 'wrench', key: '5' },
  { to: '/report', label: 'Weekly report', icon: 'chart', key: '6' },
  { to: '/settings', label: 'Settings', icon: 'sliders', key: ',' },
];
// Phones: pages the bottom tab bar has no room for.
const MORE = [['/follow-ups', 'Follow-ups', 'clock'], ['/report', 'Weekly report', 'chart'], ['/settings', 'Settings', 'sliders']];
const TITLES = [[/^\/$/, 'Dashboard'], [/^\/today/, 'Today'], [/^\/enquiries\/./, 'Enquiry'], [/^\/enquiries/, 'All enquiries'], [/^\/quotes/, 'Quotes'], [/^\/follow-ups/, 'Follow-ups'], [/^\/jobs\/./, 'Job'], [/^\/jobs/, 'Jobs'], [/^\/report/, 'Weekly report'], [/^\/settings/, 'Settings']];
const BACK = { Dashboard: 'Dashboard', Today: 'Today', 'All enquiries': 'all enquiries', Quotes: 'quotes', 'Follow-ups': 'follow-ups', Jobs: 'jobs', 'Weekly report': 'the weekly report', Settings: 'Settings', Job: 'the job', Enquiry: 'the enquiry' };

// "Back to …" names the page you came from and returns there, filters and all. Opened from a link or a
// new tab, it falls back to the list the page belongs to.
export function Back({ to, label }) {
  const navigate = useNavigate();
  const from = useOutletContext()?.from;
  const t = from && (TITLES.find(([re]) => re.test(from.pathname)) || [])[1];
  if (!t) return <Link className="back" to={to}><Icon name="back" />{label}</Link>;
  const href = from.pathname + from.search;
  const go = (ev) => { if (ev.button === 0 && !ev.metaKey && !ev.ctrlKey && !ev.shiftKey && !ev.altKey) { ev.preventDefault(); navigate(-1); } };
  return <Link className="back" to={href} onClick={go}><Icon name="back" />Back to {BACK[t] || t}</Link>;
}

const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform || '');
const MOD = isMac ? '⌘' : 'Ctrl';

// short: the label the phone tab bar shows, where six tabs share 390px.
function NavItem({ to, label, short, icon, count, hot, end }) {
  return (
    <NavLink to={to} end={end} className="nav-btn" title={label} aria-label={hot && count ? `${label}, ${count} need you` : label}>
      <Icon name={icon} />
      <span className="txt">{short ? <><span className="t-lg">{label}</span><span className="t-sm">{short}</span></> : label}</span>
      {count ? <span className={`count ${hot ? 'hot' : ''}`}>{count}</span> : null}
      {hot && count ? <span className="dot" /> : null}
    </NavLink>
  );
}

const ThemeIcon = () => (
  <span className="theme-ic" aria-hidden="true"><Icon name="sun" className="sun" /><Icon name="moon" className="moon" /></span>
);

export function Layout() {
  const { user, business, counts, refreshCounts } = useApp();
  const [mini, setMini] = useStored('leadsmith-sidebar-mini', false);
  const [adding, setAdding] = useState(false);
  const [keys, setKeys] = useState(false);
  const [cmd, setCmd] = useState(false);
  const [more, setMore] = useState(false);
  // WCAG 2.1.4: single-key shortcuts can be turned off (Ctrl/⌘ K always works).
  const [single, setSingle] = useStored('leadsmith-single-keys', true);
  const { theme, toggle } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const office = user?.role !== 'jobsheets';
  // The page before this one, for Back links.
  const trail = useRef({ cur: location, prev: null });
  if (trail.current.cur.pathname !== location.pathname) trail.current = { cur: location, prev: trail.current.cur };
  else trail.current.cur = location;
  // A page opened with a shortcut key appears at once; one opened with a click fades in.
  const keyNav = useRef(null);
  const go = useCallback((to) => { keyNav.current = to; navigate(to); }, [navigate]);
  const title = (TITLES.find(([re]) => re.test(location.pathname)) || [null, ''])[1];

  useEffect(() => { refreshCounts(); window.scrollTo(0, 0); }, [location.pathname, refreshCounts]);

  const onKey = useCallback((e) => {
    if ((e.metaKey || e.ctrlKey) && (e.key === 'k' || e.key === 'K')) {
      e.preventDefault();
      setCmd((v) => !v);
      return;
    }
    const typing = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName);
    if (typing || e.metaKey || e.ctrlKey || e.altKey || document.querySelector('.modal')) return;
    if (!single) return;
    if (e.key === '[') setMini(!mini);
    else if (e.key === '?') setKeys(true);
    else if (e.key === 't' || e.key === 'T') toggle();
    else if (e.key === '/') { e.preventDefault(); setCmd(true); }
    else if (!office) return;
    else if (ROUTES[e.key]) go(ROUTES[e.key]);
    else if (e.key === ',') go('/settings');
    else if (e.key === 'n' || e.key === 'N') { e.preventDefault(); setAdding(true); }
  }, [mini, setMini, go, office, toggle, single]);
  useEffect(() => {
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onKey]);

  const pages = useMemo(() => (office ? PAGES : PAGES.filter((p) => p.to === '/jobs')), [office]);
  const actions = useMemo(() => [
    ...(office ? [{ label: 'Add an enquiry', icon: 'plus', key: 'N', run: () => setAdding(true) }] : []),
    { label: theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode', icon: theme === 'dark' ? 'sun' : 'moon', key: 'T', run: toggle },
    { label: mini ? 'Show the sidebar' : 'Hide the sidebar', icon: 'board', key: '[', run: () => setMini(!mini) },
    { label: 'Keyboard shortcuts', icon: 'kbd', key: '?', run: () => setKeys(true) },
  ], [office, theme, toggle, mini, setMini]);

  const hot = { needsYou: true };
  const need = counts?.needsYou || 0;
  const initials = (user?.name || 'Dave Hartley').split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
  return (
    <div className={`app ${mini ? 'mini' : ''}`}>
      <a className="skip" href="#main">Skip to content</a>
      <aside className="side" aria-label="Sidebar">
        <div className="side-head">
          <div className="brand">
            <LogoTile />
            <div className="brand-txt"><b>{business?.name || 'Ridgeway Fabrication'}</b><small className="brand-wm"><Wordmark /></small></div>
          </div>
          <button className="collapse" onClick={() => setMini(!mini)} aria-label={mini ? 'Expand sidebar' : 'Collapse sidebar'} aria-expanded={!mini} title={mini ? 'Expand sidebar' : 'Collapse sidebar'}>
            <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="15" rx="2.5" /><path d="M9.5 4.5v15" />{mini ? <path d="m13.5 10 2 2-2 2" /> : <path d="m15.5 10-2 2 2 2" />}</svg>
          </button>
        </div>
        {office && (
          <button className="add-btn" onClick={() => setAdding(true)} aria-label="Add enquiry" title="Add enquiry (N)">
            <Icon name="plus" /><span className="txt">Add enquiry</span><kbd aria-hidden="true">N</kbd>
          </button>
        )}
        <nav className="nav" aria-label="Main">
          {(office ? NAV : WORKSHOP_NAV).map(([group, items]) => (
            <div key={group} className="nav-group">
              <div className="nav-label">{group}</div>
              <div className="nav-sep" role="separator" />
              {items.map(([to, label, icon, key, end, short]) => (
                <NavItem key={to} to={to} label={label} short={short} icon={icon} end={end} count={key ? counts?.[key] : 0} hot={hot[key]} />
              ))}
            </div>
          ))}
          {office && (
            <button type="button" className={`nav-btn nav-more ${MORE.some(([to]) => location.pathname.startsWith(to)) ? 'on' : ''}`} onClick={() => setMore(true)} aria-haspopup="dialog">
              <Icon name="list" /><span className="txt">More</span>
            </button>
          )}
        </nav>
        <div className="side-foot">
          {office && <div className="nav"><NavItem to="/report" label="Weekly report" icon="chart" /><NavItem to="/settings" label="Settings" icon="sliders" /></div>}
          <div className="who">
            <div className="av" aria-hidden="true">{initials}</div>
            <div className="who-txt"><b>{user?.name || 'Dave Hartley'}</b><span>{user?.email || 'dave@ridgewayfab.co.uk'}</span></div>
          </div>
        </div>
      </aside>
      <div className="main-col">
        <header className="topbar">
          <div className="topbar-in">
            <div className="crumbs">
              <span className="top-logo"><LogoTile /></span>
              <span className="crumb-biz">{business?.name || 'Ridgeway Fabrication'}</span>
              <Icon name="next" className="crumb-sep" />
              <b>{title}</b>
            </div>
            <div className="tb-right">
              <button className="cmdk" onClick={() => setCmd(true)} aria-label="Search and commands" aria-keyshortcuts={isMac ? 'Meta+K' : 'Control+K'}>
                <Icon name="search" /><span>{office ? 'Search or jump to…' : 'Jump to…'}</span><kbd>{MOD} K</kbd>
              </button>
              {office && (
                <Link className="icon-btn" to="/today" aria-label={need ? `Today, ${need} need you` : 'Today'} title="Needs you">
                  <Icon name="bell" />{need ? <span className="badge" aria-hidden="true">{need}</span> : null}
                </Link>
              )}
              <button className="icon-btn" onClick={toggle} aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'} title={`${theme === 'dark' ? 'Light' : 'Dark'} mode (T)`}>
                <ThemeIcon />
              </button>
              {office && (
                <button className="icon-btn tb-add" onClick={() => setAdding(true)} aria-label="Add enquiry"><Icon name="plus" /></button>
              )}
            </div>
          </div>
        </header>
        <main className="main" id="main" tabIndex={-1}><div className={`wrap ${keyNav.current === location.pathname ? 'instant' : ''}`} key={location.pathname}><Outlet context={{ openNew: () => setAdding(true), from: trail.current.prev }} /></div></main>
      </div>
      {cmd && <CommandPalette onClose={() => setCmd(false)} pages={pages} actions={actions} searchEnquiries={office} />}
      {adding && <NewEnquiryModal onClose={() => setAdding(false)} onCreated={(e) => { setAdding(false); refreshCounts(); navigate(`/enquiries/${e.id}`); }} />}
      {more && (
        <Modal title="More" icon="list" onClose={() => setMore(false)}>
          <nav className="more-list" aria-label="More pages">
            {MORE.map(([to, label, icon]) => (
              <Link key={to} to={to} onClick={() => setMore(false)} aria-current={location.pathname.startsWith(to) ? 'page' : undefined}><Icon name={icon} />{label}<Icon name="next" className="row-go" /></Link>
            ))}
          </nav>
        </Modal>
      )}
      {keys && (
        <Modal title="Keyboard shortcuts" icon="kbd" onClose={() => setKeys(false)}>
          <div className="keys-switch">
            <div><b id="single-keys-l">Single-key shortcuts</b><small>{single ? 'On. Turn off if you use a screen reader or voice control.' : `Off. ${MOD} K still opens search.`}</small></div>
            <Switch on={single} onChange={setSingle} label="Single-key shortcuts" />
          </div>
          <div className={`keys ${single ? '' : 'off'}`}>{KEYS.map(([l, k]) => <div key={l}><span>{l}</span><kbd>{k.replace('Ctrl', MOD)}</kbd></div>)}</div>
        </Modal>
      )}
    </div>
  );
}
