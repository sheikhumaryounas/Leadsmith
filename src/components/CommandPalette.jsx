import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../lib/api.js';
import { Icon } from '../lib/icons.jsx';
import { gbp } from '../lib/format.js';
import { STAGES } from '../lib/status.js';
import { Avatar } from './ui.jsx';

// Ctrl+K: jump to a page, run an action, or open an enquiry by name, job or town.
export function CommandPalette({ onClose, pages, actions, searchEnquiries }) {
  const navigate = useNavigate();
  const [q, setQ] = useState('');
  const [active, setActive] = useState(0);
  const [enquiries, setEnquiries] = useState(null);
  const input = useRef(null);
  const list = useRef(null);
  const id = useId();

  useEffect(() => {
    const prev = document.activeElement;
    input.current?.focus();
    if (searchEnquiries) api.get('/enquiries').then((d) => setEnquiries(d.enquiries)).catch(() => setEnquiries([]));
    return () => { if (prev?.isConnected) prev.focus(); };
  }, [searchEnquiries]);

  const groups = useMemo(() => {
    const s = q.trim().toLowerCase();
    const hit = (t) => !s || t.toLowerCase().includes(s);
    const out = [];
    const p = pages.filter((x) => hit(x.label));
    if (p.length) out.push(['Go to', p.map((x) => ({ key: `p${x.to}`, label: x.label, icon: x.icon, hint: x.key, run: () => navigate(x.to) }))]);
    const a = actions.filter((x) => hit(x.label));
    if (a.length) out.push(['Actions', a.map((x) => ({ key: `a${x.label}`, label: x.label, icon: x.icon, hint: x.key, run: x.run }))]);
    if (s && enquiries) {
      const e = enquiries.filter((x) => `${x.name} ${x.job} ${x.town || ''} ${x.postcode || ''}`.toLowerCase().includes(s)).slice(0, 6);
      if (e.length) out.push(['Enquiries', e.map((x) => ({ key: `e${x.id}`, label: x.name, sub: `${x.job}${x.town ? ` · ${x.town}` : ''}`, who: x.name, value: x.value, stage: x.stage, run: () => navigate(`/enquiries/${x.id}`) }))]);
    }
    return out;
  }, [q, pages, actions, enquiries, navigate]);

  const flat = groups.flatMap(([, xs]) => xs);
  const cur = Math.min(active, Math.max(0, flat.length - 1));
  useEffect(() => { setActive(0); }, [q]);
  useEffect(() => {
    list.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
  }, [cur]);

  const pick = (item) => { onClose(); item.run(); };
  const onKey = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((cur + 1) % Math.max(1, flat.length)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((cur - 1 + flat.length) % Math.max(1, flat.length)); }
    else if (e.key === 'Enter' && flat[cur]) { e.preventDefault(); pick(flat[cur]); }
    else if (e.key === 'Escape') { e.preventDefault(); onClose(); }
    else if (e.key === 'Tab') e.preventDefault(); // the search box is the only stop; arrows move through results
  };

  let n = -1;
  return (
    <div className="modal cmd" onKeyDown={onKey}>
      <div className="modal-bg" onClick={onClose} />
      <div className="cmd-box" role="dialog" aria-modal="true" aria-label="Search and commands">
        <div className="cmd-in">
          <Icon name="search" />
          <input
            ref={input}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={searchEnquiries ? 'Search enquiries, pages and actions…' : 'Search pages and actions…'}
            aria-label="Search and commands"
            autoComplete="off"
            spellCheck={false}
            role="combobox"
            aria-expanded="true"
            aria-controls={`${id}-list`}
            aria-activedescendant={flat[cur] ? `${id}-${cur}` : undefined}
            aria-autocomplete="list"
          />
          <kbd>Esc</kbd>
        </div>
        <div className="cmd-list" role="listbox" id={`${id}-list`} ref={list}>
          {groups.map(([label, items]) => (
            <div className="cmd-group" role="group" aria-label={label} key={label}>
              <div className="cmd-label" aria-hidden="true">{label}</div>
              {items.map((it) => {
                n += 1;
                const i = n;
                return (
                  <div
                    key={it.key}
                    id={`${id}-${i}`}
                    role="option"
                    aria-selected={i === cur}
                    className="cmd-item"
                    onMouseMove={() => i !== cur && setActive(i)}
                    onClick={() => pick(it)}
                  >
                    {it.who ? <Avatar name={it.who} size="xs" /> : <span className="cmd-ic"><Icon name={it.icon} /></span>}
                    <span className="cmd-tx"><b>{it.label}</b>{it.sub && <small>{it.sub}</small>}</span>
                    {it.stage && <span className={`pill ${(STAGES[it.stage] || STAGES.wait)[0]}`}>{(STAGES[it.stage] || STAGES.wait)[1]}</span>}
                    {it.value != null && <span className="val">{gbp(it.value)}</span>}
                    {it.hint && <kbd>{it.hint}</kbd>}
                    <Icon name="enter" className="cmd-go" />
                  </div>
                );
              })}
            </div>
          ))}
          {!flat.length && (
            <div className="cmd-empty">{searchEnquiries && !enquiries ? 'Loading enquiries…' : <>Nothing matches “{q}”</>}</div>
          )}
        </div>
        <div className="cmd-foot" aria-hidden="true">
          <span><kbd>↑</kbd><kbd>↓</kbd> to move</span>
          <span><kbd>↵</kbd> to open</span>
          <span><kbd>Esc</kbd> to close</span>
        </div>
      </div>
    </div>
  );
}
