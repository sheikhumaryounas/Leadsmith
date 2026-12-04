import { useRef, useState } from 'react';
import { api } from '../lib/api.js';
import { useApp } from '../lib/app-context.jsx';
import { Icon } from '../lib/icons.jsx';
import { Modal, keepTyped } from './ui.jsx';

const EMPTY = { name: '', email: '', phone: '', town: '', postcode: '', job: '', channel: 'Phone note', message: '' };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function check(f) {
  const out = {};
  if (!f.name.trim()) out.name = 'Add the customer’s name';
  if (!f.job.trim()) out.job = 'Say what the job is, for example “Driveway gates”';
  if (f.email.trim() && !EMAIL.test(f.email.trim())) out.email = 'This email address looks incomplete';
  return out;
}

// A text field with its label, an optional "optional" tag, and an error tied to it for screen readers.
function Field({ id, label, optional, error, children }) {
  return (
    <div>
      <label htmlFor={id}>{label}{optional && <span className="opt">optional</span>}</label>
      {children({ id, 'aria-invalid': error ? true : undefined, 'aria-describedby': error ? `${id}-err` : undefined })}
      {error && <div className="err" id={`${id}-err`}><Icon name="alert" />{error}</div>}
    </div>
  );
}

export function NewEnquiryModal({ onClose, onCreated }) {
  const { toast } = useApp();
  const [f, setF] = useState(EMPTY);
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState({});
  const [failed, setFailed] = useState('');
  const form = useRef(null);
  const set = (k) => (e) => {
    setF({ ...f, [k]: e.target.value });
    if (errors[k]) setErrors({ ...errors, [k]: undefined });
  };

  async function submit(e) {
    e.preventDefault();
    const found = check(f);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) return form.current?.querySelector(`#ne-${first}`)?.focus();
    setBusy(true);
    setFailed('');
    try {
      const { enquiry } = await api.post('/enquiries', f);
      toast(`Enquiry from ${enquiry.name} added. ${enquiry.status === 'needs_info' ? 'Reply drafted' : 'Ready to price'}`);
      onCreated(enquiry);
    } catch (err) {
      setFailed(err.message);
      setBusy(false);
    }
  }

  const ok = keepTyped(Object.keys(EMPTY).some((k) => k !== 'channel' && String(f[k]).trim()));
  return (
    <Modal
      title="Add an enquiry"
      icon="plus"
      onClose={onClose}
      canClose={ok}
      footer={<>
        <button className="btn btn-ghost" onClick={() => ok() && onClose()}>Cancel</button>
        <button className="btn btn-accent" form="new-enquiry" type="submit" disabled={busy} aria-busy={busy}>{busy ? 'Adding…' : 'Add enquiry'}</button>
      </>}
    >
      <form className="form" id="new-enquiry" onSubmit={submit} noValidate ref={form} autoComplete="off">
        <p className="muted" style={{ margin: 0 }}>Type it the way the customer said it. Leadsmith picks out what it can and drafts the questions for the rest.</p>
        <div className="two-f">
          <Field id="ne-name" label="Customer name" error={errors.name}>
            {(a) => <input {...a} value={f.name} onChange={set('name')} maxLength={120} aria-required="true" />}
          </Field>
          <Field id="ne-job" label="Job" error={errors.job}>
            {(a) => <input {...a} value={f.job} onChange={set('job')} maxLength={120} placeholder="e.g. Driveway gates" aria-required="true" />}
          </Field>
        </div>
        <div className="two-f">
          <Field id="ne-email" label="Email" optional error={errors.email}>
            {(a) => <input {...a} type="email" inputMode="email" value={f.email} onChange={set('email')} maxLength={200} />}
          </Field>
          <Field id="ne-phone" label="Phone" optional>
            {(a) => <input {...a} type="tel" value={f.phone} onChange={set('phone')} maxLength={40} />}
          </Field>
        </div>
        <div className="two-f">
          <Field id="ne-town" label="Town" optional>
            {(a) => <input {...a} value={f.town} onChange={set('town')} maxLength={80} />}
          </Field>
          <Field id="ne-ch" label="Came in by">
            {(a) => (
              <select {...a} value={f.channel} onChange={set('channel')}>
                <option>Phone note</option><option>Email</option><option>Website form</option><option>WhatsApp</option>
              </select>
            )}
          </Field>
        </div>
        <Field id="ne-msg" label="What they said" optional>
          {(a) => <textarea {...a} value={f.message} onChange={set('message')} maxLength={5000} placeholder="e.g. Wants a pair of gates, about 5ft tall, black" />}
        </Field>
        {failed && <div className="err" role="alert"><Icon name="alert" />{failed}</div>}
      </form>
    </Modal>
  );
}
