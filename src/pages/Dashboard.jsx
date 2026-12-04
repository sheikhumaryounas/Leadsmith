import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../lib/api.js';
import { useLoad } from '../lib/hooks.js';
import { useApp } from '../lib/app-context.jsx';
import { gbp, kf, fD, fLong, enqs, plural, first } from '../lib/format.js';
import { PIPE_COLOURS, todoTitle } from '../lib/status.js';
import { Icon } from '../lib/icons.jsx';
import { Avatar, ErrorBox, CountUp, DashboardSkeleton } from '../components/ui.jsx';

function niceStep(raw) {
  const p = 10 ** Math.floor(Math.log10(Math.max(raw, 1)));
  const n = raw / p;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * p;
}

function greeting(name) {
  const h = new Date().getHours();
  const part = h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
  return name ? `${part}, ${first(name)}` : part;
}

function PipelineStrip({ d, onPick }) {
  const { you, wait, sent, total } = d.pipeline;
  const parts = [['you', 'Needs you', you], ['wait', 'Waiting on customer', wait], ['sent', 'Quote sent', sent]].filter(([, , v]) => v.value > 0);
  const cols = [
    ['you', 'Needs you', you.value, plural(you.count, 'enquiry', 'enquiries')],
    ['wait', 'Waiting', wait.value, `${wait.count} with customers`],
    ['sent', 'Quote sent', sent.value, `${plural(sent.count, 'quote')} out`],
    ['won', 'Won', d.won.value, `${plural(d.won.count, 'job')} booked`],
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
          <button key={k} className={k === 'won' ? 'won' : ''} onClick={() => onPick(k)}>
            <span className="pl"><i style={{ background: PIPE_COLOURS[k] }} />{label}</span>
            <span className="pv"><CountUp value={value} /></span>
            <span className="pm">{meta}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

// One series, so no legend: the title names it. Each column has its own tooltip, and the table view sits below.
function WeeklyChart({ weekly }) {
  const [hover, setHover] = useState(null);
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
        <div><span className="cs-v">{gbp(total)}</span><span className="cs-l">won in 8 weeks</span></div>
        {best.value > 0 && best.value < total && <div><span className="cs-v">{gbp(best.value)}</span><span className="cs-l">best week, {fD(best.weekOf)}</span></div>}
      </div>
      <div className="plot" role="img" aria-label={`Column chart of work won each week for the last 8 weeks.${best.value ? ` Best week ${fD(best.weekOf)}, ${gbp(best.value)}.` : ''}`} onMouseLeave={() => setHover(null)}>
        {ticks.map((t) => <div key={t} className={`gl ${t ? '' : 'base'}`} style={{ bottom: `${(t / top) * 100}%` }}><span>{kf(t)}</span></div>)}
        <div className="cols">
          {weekly.map((w, i) => {
            const h = (w.value / top) * 100;
            const hi = w === best && w.value > 0;
            const label = `Week of ${fD(w.weekOf)}${w.current ? ' (so far)' : ''}: ${w.value ? `${gbp(w.value)} won, ${plural(w.jobs, 'job')}` : 'nothing won'}`;
            return (
              <div
                key={w.weekOf}
                className={`cbar ${hi ? 'best' : ''} ${w.value ? '' : 'zero'} ${w.current ? 'now' : ''} ${hover === i ? 'on' : ''}`}
                tabIndex={0}
                aria-label={label}
                onMouseEnter={() => setHover(i)}
                onFocus={() => setHover(i)}
                onBlur={() => setHover(null)}
              >
                {hi && hover !== i && <b style={{ bottom: `calc(${h}% + 8px)` }}>{kf(w.value)}</b>}
                <i style={{ height: `${h}%`, animationDelay: `${i * 35}ms` }} />
                {hover === i && (
                  <span className="ctip" role="tooltip" style={{ bottom: `calc(${Math.max(h, 2)}% + 10px)` }}>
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
          <tbody>{weekly.map((w) => <tr key={w.weekOf}><td>{fD(w.weekOf)}{w.current ? ' (so far)' : ''}</td><td className="r mono">{gbp(w.value)}</td></tr>)}</tbody>
        </table>
      </details>
    </>
  );
}

function Tile({ icon, label, value, sub, onClick, children }) {
  return (
    <button className="card tile" onClick={onClick}>
      <span className="tile-top"><span className="tile-ic"><Icon name={icon} /></span><span className="l">{label}</span><Icon name="up" className="tile-go" /></span>
      <span className="v"><CountUp value={value} /></span>
      {children}
      <span className="s">{sub}</span>
    </button>
  );
}

const why = (j) => (j.deposit && !j.depositPaidAt ? 'Deposit, not paid yet' : j.fittedAt ? `Balance, fitted ${fD(j.fittedAt)}` : 'Balance, after fitting');

export default function Dashboard() {
  const navigate = useNavigate();
  const { user } = useApp();
  const { data: d, error, loading, reload } = useLoad(() => api.get('/dashboard'));
  if (!d) return loading ? <DashboardSkeleton /> : <ErrorBox error={error} onRetry={reload} />;
  const need = d.needsYou;
  const thisWeek = d.weekly[d.weekly.length - 1];
  const paid = Math.max(0, d.won.value - d.toCollect.value);
  const paidPct = d.won.value ? Math.round((paid / d.won.value) * 100) : 0;
  return (
    <>
      <div className="ph-head">
        <div><div className="eyebrow">{fLong()}</div><h1>{greeting(user?.name)}</h1><p className="lede">{need.length ? <>You have <b>{plural(need.length, 'thing')}</b> to look at. Leadsmith is chasing the rest.</> : 'Nothing needs you right now. Leadsmith is chasing the rest.'}</p></div>
        <button className="btn btn-ghost" onClick={() => navigate('/report')}><Icon name="chart" />Weekly report</button>
      </div>
      <div className="bento stagger">
        <section className="hero b-hero">
          <div className="hero-tx">
            <div className="label">Work in the pipeline</div>
            <div className="num"><CountUp value={d.pipeline.total} /></div>
            <p>From {enqs(d.pipeline.openCount)} that {d.pipeline.openCount === 1 ? 'is' : 'are'} still open</p>
            <PipelineStrip d={d} onPick={(k) => navigate(k === 'won' ? '/jobs' : `/enquiries?filter=${k}`)} />
          </div>
        </section>

        <section className={`card focus b-focus ${need.length ? '' : 'calm'}`} aria-labelledby="focus-h">
          <span className="focus-n" aria-hidden="true">{need.length}</span>
          <h2 id="focus-h">{need.length ? `${need.length === 1 ? 'Thing needs' : 'Things need'} you today` : 'All caught up'}</h2>
          <p className="muted">{need.length ? <>Start with <b>{todoTitle(need[0]).replace(/^(\w)/, (m) => m.toLowerCase())}</b>.</> : 'Leadsmith is chasing the rest. New enquiries show up here.'}</p>
          {need.length > 0 && (
            <div className="focus-who">
              <div className="av-stack" aria-hidden="true">{need.slice(0, 4).map((e) => <Avatar key={e.id} name={e.name} size="sm" />)}</div>
              <span>{need.slice(0, 2).map((e) => first(e.contact || e.name)).join(', ')}{need.length > 2 ? ` and ${need.length - 2} more` : ''}</span>
            </div>
          )}
          <div className="focus-acts">
            {need.length ? <button className="btn btn-accent" onClick={() => navigate(`/enquiries/${need[0].id}`)}>Start now<Icon name="arrow" /></button> : null}
            <button className={`btn ${need.length ? 'btn-ghost' : 'btn-accent'}`} onClick={() => navigate('/today')}>Open Today</button>
          </div>
        </section>

        <Tile icon="doc" label="Quotes sent" value={d.quotesOut.value} sub={`${plural(d.quotesOut.count, 'customer')} still deciding`} onClick={() => navigate('/quotes')} />
        <Tile icon="wrench" label="Work booked" value={d.won.value} sub={`${plural(d.won.count, 'job')} won`} onClick={() => navigate('/jobs')}>
          {thisWeek?.value > 0 && <span className="delta up"><Icon name="up" />{gbp(thisWeek.value)} this week</span>}
        </Tile>
        <Tile icon="coin" label="Still to collect" value={d.toCollect.value} sub={`From ${plural(d.toCollect.jobs.length, 'job')}`} onClick={() => navigate('/jobs')}>
          {d.won.value > 0 && (
            <span className="meter" role="img" aria-label={`${paidPct}% of booked work is paid`}>
              <span className="meter-track"><i style={{ width: `${paidPct}%` }} /></span>
              <span className="meter-l">{paidPct}% of booked work paid</span>
            </span>
          )}
        </Tile>

        <section className="card pad b-need">
          <div className="ch"><h2>Needs you today</h2><button className="link" onClick={() => navigate('/today')}>Open Today</button></div>
          {need.length ? (
            <ul className="todo">
              {need.map((e) => (
                <li key={e.id}><button onClick={() => navigate(`/enquiries/${e.id}`)}><Avatar name={e.name} size="sm" /><span><b>{todoTitle(e)}</b><small>{e.job}</small></span><Icon name="next" className="row-go" /></button></li>
              ))}
            </ul>
          ) : <div className="clear" style={{ marginTop: 16 }}><Icon name="check" />Nothing needs you. Leadsmith is chasing the rest.</div>}
        </section>
        <section className="card pad b-cash">
          <div className="ch"><h2>Money to collect</h2><span className="faint mono">{plural(d.toCollect.jobs.length, 'job')}</span></div>
          {d.toCollect.jobs.length ? (
            <>
              <ul className="cash">
                {d.toCollect.jobs.map((j) => (
                  <li key={j.id}><button onClick={() => navigate(`/jobs/${j.id}`)}><Avatar name={j.customer} size="sm" /><span><b>{j.customer}</b><small>{why(j)}</small></span><span className="amt">{gbp(j.due)}</span></button></li>
                ))}
              </ul>
              <div className="cash-tot"><span>Total</span><span><CountUp value={d.toCollect.value} /></span></div>
            </>
          ) : <div className="clear" style={{ marginTop: 16 }}><Icon name="check" />Everything is paid</div>}
        </section>
        <section className="card pad b-chart">
          <div className="ch"><h2>Work won each week</h2><button className="link" onClick={() => navigate('/report')}>Weekly report</button></div>
          <WeeklyChart weekly={d.weekly} />
        </section>
      </div>
    </>
  );
}
