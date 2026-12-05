import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../lib/api.js';
import { useLoad } from '../lib/hooks.js';
import { gbp, kf, fD, fLong, fRel, enqs, plural } from '../lib/format.js';
import { PIPE_COLOURS, todoTitle } from '../lib/status.js';
import { Icon } from '../lib/icons.jsx';
import { Avatar, ErrorBox, CountUp, DashboardSkeleton } from '../components/ui.jsx';

function niceStep(raw) {
  const p = 10 ** Math.floor(Math.log10(Math.max(raw, 1)));
  const n = raw / p;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * p;
}

function PipelineStrip({ d, href, wonThisWeek }) {
  const { you, wait, sent, total } = d.pipeline;
  const parts = [['you', 'Needs you', you], ['wait', 'Waiting on customer', wait], ['sent', 'Quote sent', sent]].filter(([, , v]) => v.value > 0);
  const cols = [
    ['you', 'Needs you', you.value, plural(you.count, 'enquiry', 'enquiries')],
    ['wait', 'Waiting on customer', wait.value, plural(wait.count, 'enquiry', 'enquiries')],
    ['sent', 'Quote sent', sent.value, plural(sent.count, 'quote')],
    ['won', 'Won, all time', d.won.value, wonThisWeek > 0 ? `${gbp(wonThisWeek)} this week` : plural(d.won.count, 'job')],
  ];
  return (
    <div className="pipe">
      <div className="pipe-bar" role="img" aria-label={`Open work: needs you ${gbp(you.value)}, waiting ${gbp(wait.value)}, quote sent ${gbp(sent.value)}`}>
        {parts.map(([k, label, v]) => (
          <span key={k} style={{ flex: `${v.value} 1 0`, background: PIPE_COLOURS[k] }} title={`${label}: ${gbp(v.value)} · ${Math.round((v.value / total) * 100)}%`} />
        ))}
      </div>
      <div className="pipe-cols">
        {cols.map(([k, label, value, meta]) => (
          <Link key={k} className={k === 'won' ? 'won' : ''} to={href(k)}>
            <span className="pl"><i style={{ background: PIPE_COLOURS[k] }} />{label}</span>
            <span className="pv"><CountUp value={value} /></span>
            <span className="pm">{meta}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

// One series, so no legend: the title names it. Each column has its own tooltip, and the table view sits below.
function WeeklyChart({ weekly }) {
  const [hover, setHover] = useState(null);
  // The first tooltip in a sweep animates; moving to the next bar swaps it at once.
  const [warm, setWarm] = useState(false);
  const show = (i) => { setWarm(hover !== null); setHover(i); };
  const max = Math.max(1, ...weekly.map((w) => w.value));
  const step = niceStep(max / 3);
  const top = Math.ceil(max / step) * step;
  const best = weekly.reduce((b, w) => (w.value > b.value ? w : b), weekly[0]);
  const total = weekly.reduce((a, w) => a + w.value, 0);
  const ticks = [];
  for (let t = 0; t <= top; t += step) ticks.push(t);
  return (
    <>
      <div className="chart-sum">
        <div><span className="cs-v">{gbp(total)}</span><span className="cs-l">won in {weekly.length} weeks</span></div>
        {best.value > 0 && best.value < total && <div><span className="cs-v">{gbp(best.value)}</span><span className="cs-l">best week, {fD(best.weekOf)}</span></div>}
      </div>
      {/* Mouse users get a tooltip per column; everyone else gets the summary here and the table below. */}
      <div className="plot" role="img" aria-label={`Column chart of work won each week for the last 8 weeks: ${gbp(total)} in all.${best.value ? ` Best week ${fD(best.weekOf)}, ${gbp(best.value)}.` : ''} The same figures are in the table below.`} onMouseLeave={() => setHover(null)}>
        {ticks.map((t) => <div key={t} className={`gl ${t ? '' : 'base'}`} style={{ bottom: `${(t / top) * 100}%` }}><span>{kf(t)}</span></div>)}
        <div className="cols">
          {weekly.map((w, i) => {
            const h = (w.value / top) * 100;
            const hi = w === best && w.value > 0;
            return (
              <div
                key={w.weekOf}
                className={`cbar ${hi ? 'best' : ''} ${w.value ? '' : 'zero'} ${w.current ? 'now' : ''} ${hover === i ? 'on' : ''}`}
                onMouseEnter={() => show(i)}
              >
                {hi && hover !== i && <b style={{ bottom: `calc(${h}% + 8px)` }}>{kf(w.value)}</b>}
                <i style={{ height: `${h}%`, animationDelay: `${Math.min(i, 8) * 30}ms` }} />
                {hover === i && (
                  <span className={`ctip ${warm ? 'warm' : ''}`} role="tooltip" style={{ bottom: `calc(${Math.max(h, 2)}% + 10px)` }}>
                    <small>Week of {fD(w.weekOf)}{w.current ? ', so far' : ''}</small>
                    <strong>{gbp(w.value)}</strong>
                    <small>{w.value ? `${plural(w.jobs, 'job')} won` : 'Nothing won'}</small>
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
      <div className="colx">{weekly.map((w) => <span key={w.weekOf} className={w.current ? 'cur' : ''}>{w.current ? <><span className="lg">This week</span><span className="sm">Now</span></> : fD(w.weekOf)}</span>)}</div>
      <details className="tv">
        <summary>Show as table</summary>
        <table><thead><tr><th>Week of</th><th className="r">Work won</th></tr></thead>
          <tbody>{weekly.map((w) => <tr key={w.weekOf}><td className="mono">{fD(w.weekOf)}{w.current ? ' (so far)' : ''}</td><td className="r mono">{gbp(w.value)}</td></tr>)}</tbody>
        </table>
      </details>
    </>
  );
}

const why = (j) => (j.deposit && !j.depositPaidAt ? 'Deposit, not paid yet' : j.fittedAt ? `Balance, fitted ${fD(j.fittedAt)}` : 'Balance, after fitting');

export default function Dashboard() {
  const { data: d, error, loading, reload } = useLoad(() => api.get('/dashboard'));
  if (!d) return loading ? <DashboardSkeleton /> : <ErrorBox error={error} onRetry={reload} />;
  const need = d.needsYou;
  const thisWeek = d.weekly[d.weekly.length - 1];
  const paid = Math.max(0, d.won.value - d.toCollect.value);
  const paidPct = d.won.value ? Math.round((paid / d.won.value) * 100) : 0;
  return (
    <>
      <div className="ph-head">
        <h1>{fLong()}</h1>
      </div>
      <div className="bento stagger">
        {/* One card answers "what needs me now?": the count, one Start now, and the list itself. */}
        <section className={`card pad b-need ${need.length ? '' : 'calm'}`} aria-labelledby="need-h">
          <div className="need-head">
            {need.length ? (
              <h2 id="need-h"><span className="need-n">{need.length}</span> {need.length === 1 ? 'thing needs' : 'things need'} you today</h2>
            ) : (
              <h2 id="need-h"><span className="focus-ok" aria-hidden="true"><Icon name="check" /></span>All caught up</h2>
            )}
            {need.length > 0 && <Link className="btn btn-accent ic-end" to={`/enquiries/${need[0].id}`}>Start now<Icon name="arrow" /></Link>}
          </div>
          {need.length ? (
            <>
              <ul className="todo">
                {need.map((e) => (
                  <li key={e.id}><Link to={`/enquiries/${e.id}`}><Avatar name={e.name} size="sm" /><span><b>{todoTitle(e)}</b><small>{e.job} · {e.status === 'ready' ? 'ready' : 'came in'} {fRel(e.detailsInAt || e.createdAt).replace(/^Today/, 'today').replace(/^Yesterday/, 'yesterday')}</small></span><Icon name="next" className="row-go" /></Link></li>
                ))}
              </ul>
              <div className="need-foot"><Link className="link" to="/today">Open Today</Link></div>
            </>
          ) : <p className="muted need-calm">No replies or quotes are waiting on you. Leadsmith is chasing the rest, and new enquiries show up here.</p>}
        </section>
        <section className="card pad b-cash">
          <div className="ch"><h2>Money to collect</h2><span className="faint mono">{plural(d.toCollect.jobs.length, 'job')}</span></div>
          {d.toCollect.jobs.length ? (
            <>
              <ul className="cash">
                {d.toCollect.jobs.map((j) => (
                  <li key={j.id}><Link to={`/jobs/${j.id}`}><Avatar name={j.customer} size="sm" /><span><b>{j.customer}</b><small>{why(j)}</small></span><span className="amt">{gbp(j.due)}</span></Link></li>
                ))}
              </ul>
              <div className="cash-tot"><span>Total</span><span><CountUp value={d.toCollect.value} /></span></div>
              {d.won.value > 0 && (
                <span className="meter" role="img" aria-label={`${paidPct}% of booked work is paid`}>
                  <span className="meter-track"><i style={{ width: `${paidPct}%` }} /></span>
                  <span className="meter-l">{paidPct}% of booked work paid</span>
                </span>
              )}
            </>
          ) : <div className="clear" style={{ marginTop: 16 }}><Icon name="check" />Everything is paid</div>}
        </section>
        <section className="hero b-hero">
          <div className="hero-tx">
            <div className="label">Open work</div>
            <div className="num"><CountUp value={d.pipeline.total} /></div>
            <p>From {enqs(d.pipeline.openCount)} that {d.pipeline.openCount === 1 ? 'is' : 'are'} still open</p>
            <PipelineStrip d={d} wonThisWeek={thisWeek?.value || 0} href={(k) => (k === 'won' ? '/jobs' : `/enquiries?filter=${k}`)} />
          </div>
        </section>

        <section className="card pad b-chart">
          <div className="ch"><h2>Work won each week</h2><Link className="link" to="/report">Weekly report</Link></div>
          <WeeklyChart weekly={d.weekly} />
        </section>
      </div>
    </>
  );
}
