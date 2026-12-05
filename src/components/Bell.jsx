import { useEffect, useId, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { api } from '../lib/api.js';
import { Icon } from '../lib/icons.jsx';
import { fRel } from '../lib/format.js';
import { todoTitle } from '../lib/status.js';
import { Avatar } from './ui.jsx';

// The bell opens the list of what needs you, right where you are. Each row opens its enquiry.
export function Bell({ need }) {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState(null);
  const [failed, setFailed] = useState(false);
  const box = useRef(null);
  const btn = useRef(null);
  const id = useId();
  const location = useLocation();

  // Fresh list every time it opens, so it matches the badge.
  useEffect(() => {
    if (!open) return;
    let live = true;
    setFailed(false);
    api.get('/needs-you').then((d) => live && setItems(d.needsYou)).catch(() => live && setFailed(true));
    return () => { live = false; };
  }, [open]);

  // Close on a page change, a click outside, or Esc.
  useEffect(() => { setOpen(false); }, [location.pathname]);
  useEffect(() => {
    if (!open) return;
    const down = (e) => { if (!box.current?.contains(e.target)) setOpen(false); };
    const key = (e) => { if (e.key === 'Escape') { e.stopPropagation(); setOpen(false); btn.current?.focus(); } };
    document.addEventListener('pointerdown', down);
    document.addEventListener('keydown', key, true);
    return () => { document.removeEventListener('pointerdown', down); document.removeEventListener('keydown', key, true); };
  }, [open]);

  const when = (e) => `${e.status === 'ready' ? 'ready' : 'came in'} ${fRel(e.detailsInAt || e.createdAt).replace(/^Today/, 'today').replace(/^Yesterday/, 'yesterday')}`;

  return (
    <div className="bell" ref={box}>
      <button
        ref={btn}
        type="button"
        className={`icon-btn ${open ? 'on' : ''}`}
        onClick={() => setOpen((v) => !v)}
        aria-label={need ? `Notifications, ${need} need you` : 'Notifications'}
        aria-expanded={open}
        aria-controls={id}
        title="Needs you"
      >
        <Icon name="bell" />{need ? <span className="badge" aria-hidden="true">{need}</span> : null}
      </button>
      {open && (
        <div className="bell-pop" id={id} role="region" aria-label="Needs you">
          <div className="bell-head"><b>Needs you</b>{items?.length ? <span className="faint mono">{items.length}</span> : null}</div>
          {failed ? (
            <p className="bell-empty">Couldn’t load these. Try again in a moment.</p>
          ) : !items ? (
            <p className="bell-empty">Loading…</p>
          ) : items.length ? (
            <ul className="todo bell-list">
              {items.map((e) => (
                <li key={e.id}><Link to={`/enquiries/${e.id}`} onClick={() => setOpen(false)}><Avatar name={e.name} size="sm" /><span><b>{todoTitle(e)}</b><small>{e.job} · {when(e)}</small></span><Icon name="next" className="row-go" /></Link></li>
              ))}
            </ul>
          ) : (
            <p className="bell-empty"><Icon name="check" />All caught up. Nothing is waiting on you.</p>
          )}
          <div className="bell-foot"><Link className="link" to="/today" onClick={() => setOpen(false)}>Open Today</Link></div>
        </div>
      )}
    </div>
  );
}
