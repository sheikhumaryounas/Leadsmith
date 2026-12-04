import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api } from '../lib/api.js';
import { useApp } from '../lib/app-context.jsx';
import { Wordmark } from '../components/Logo.jsx';
import { Icon } from '../lib/icons.jsx';

const Brand = () => (
  <div className="auth-brand"><Wordmark /></div>
);

const POINTS = [
  ['reply', 'Replies drafted for every enquiry, asking only for what is missing'],
  ['clock', 'Quotes chased on day 2, 5 and 10 until the customer answers'],
  ['coin', 'Deposits, balances and invoices tracked until they are paid'],
];

const SAMPLE = [
  ['Driveway gates', 'Harrogate', 'Needs you', 'p-you', '$2,950'],
  ['Staircase balustrade', 'Leeds', 'Quote sent', 'p-sent', '$2,400'],
  ['Juliet balconies ×2', 'York', 'Won', 'p-won', '$2,140'],
];

// Form on one side, what Leadsmith does on the other. The side panel hides on small screens.
function AuthShell({ children }) {
  return (
    <div className="auth">
      <aside className="auth-side">
        <img className="auth-scene" src="/img/auth-scene.webp" width="768" height="960" alt="" fetchpriority="high" decoding="async" />
        <div className="auth-side-in">
          <span className="auth-logo"><Wordmark /></span>
          <h2>From enquiry to booked job, without the chasing</h2>
          <ul className="auth-points">
            {POINTS.map(([icon, text]) => <li key={icon}><span><Icon name={icon} /></span>{text}</li>)}
          </ul>
          <div className="auth-sample" aria-hidden="true">
            {SAMPLE.map(([job, town, stage, cls, v]) => (
              <div className="auth-row" key={job}>
                <div><b>{job}</b><small>{town}</small></div>
                <span className={`pill ${cls}`}>{stage}</span>
                <span className="mono">{v}</span>
              </div>
            ))}
          </div>
          <p className="auth-foot">Built for fabrication and metalwork shops</p>
        </div>
      </aside>
      <main className="auth-main"><div className="auth-card">{children}</div></main>
    </div>
  );
}

function useSubmit(fn) {
  const { signIn } = useApp();
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const session = await fn();
      signIn(session);
      navigate(session.user.role === 'jobsheets' ? '/jobs' : '/', { replace: true });
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };
  return { busy, error, submit };
}

export function Login() {
  const [f, setF] = useState({ email: '', password: '' });
  const { busy, error, submit } = useSubmit(() => api.post('/auth/login', f));
  return (
    <AuthShell>
        <Brand />
        <h1>Log in</h1>
        <p className="lede">Your enquiries, quotes and jobs in one place.</p>
        <form className="form" onSubmit={submit}>
          <div><label htmlFor="li-email">Email</label><input id="li-email" type="email" autoComplete="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} required /></div>
          <div><label htmlFor="li-pw">Password</label><input id="li-pw" type="password" autoComplete="current-password" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} required /></div>
          {error && <div className="err" role="alert">{error}</div>}
          <button className="btn btn-accent" disabled={busy} aria-busy={busy}>{busy ? 'Logging in…' : 'Log in'}</button>
        </form>
        <p className="auth-alt">New to Leadsmith? <Link to="/signup">Create an account</Link></p>
        {import.meta.env.DEV && (
          <div className="demo-hint">Demo account: <code>dave@ridgewayfab.co.uk</code> / <code>leadsmith-demo</code></div>
        )}
    </AuthShell>
  );
}

export function Signup() {
  const [f, setF] = useState({ businessName: '', name: '', email: '', password: '' });
  const { busy, error, submit } = useSubmit(() => api.post('/auth/register', f));
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  return (
    <AuthShell>
        <Brand />
        <h1>Create your account</h1>
        <p className="lede">Set up Leadsmith for your business. It takes a minute.</p>
        <form className="form" onSubmit={submit}>
          <div><label htmlFor="su-biz">Business name</label><input id="su-biz" value={f.businessName} onChange={set('businessName')} maxLength={120} required /></div>
          <div><label htmlFor="su-name">Your name</label><input id="su-name" autoComplete="name" value={f.name} onChange={set('name')} maxLength={120} required /></div>
          <div><label htmlFor="su-email">Email</label><input id="su-email" type="email" autoComplete="email" value={f.email} onChange={set('email')} required /></div>
          <div><label htmlFor="su-pw">Password</label><input id="su-pw" type="password" autoComplete="new-password" minLength={8} value={f.password} onChange={set('password')} required /><span className="hint">At least 8 characters.</span></div>
          {error && <div className="err" role="alert">{error}</div>}
          <button className="btn btn-accent" disabled={busy} aria-busy={busy}>{busy ? 'Creating…' : 'Create account'}</button>
        </form>
        <p className="auth-alt">Already have an account? <Link to="/login">Log in</Link></p>
    </AuthShell>
  );
}

export function AcceptInvite() {
  const { token } = useParams();
  const [invite, setInvite] = useState(null);
  const [loadError, setLoadError] = useState('');
  const [f, setF] = useState({ name: '', password: '' });
  const { busy, error, submit } = useSubmit(() => api.post(`/auth/invite/${token}/accept`, f));
  useEffect(() => {
    api.get(`/auth/invite/${token}`).then(setInvite).catch((e) => setLoadError(e.message));
  }, [token]);
  return (
    <AuthShell>
        <Brand />
        {loadError ? (
          <><h1>Invite not found</h1><p className="lede">{loadError}</p><p className="auth-alt"><Link to="/login">Go to log in</Link></p></>
        ) : !invite ? (
          <p className="lede">Checking your invite…</p>
        ) : (
          <>
            <h1>Join {invite.businessName}</h1>
            <p className="lede">You’re joining as <b>{invite.email}</b>{invite.role === 'jobsheets' ? '. You’ll see job sheets for the workshop.' : '.'}</p>
            <form className="form" onSubmit={submit}>
              <div><label htmlFor="ai-name">Your name</label><input id="ai-name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} maxLength={120} required /></div>
              <div><label htmlFor="ai-pw">Choose a password</label><input id="ai-pw" type="password" autoComplete="new-password" minLength={8} value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} required /></div>
              {error && <div className="err" role="alert">{error}</div>}
              <button className="btn btn-accent" disabled={busy} aria-busy={busy}>{busy ? 'Joining…' : 'Join'}</button>
            </form>
          </>
        )}
    </AuthShell>
  );
}
