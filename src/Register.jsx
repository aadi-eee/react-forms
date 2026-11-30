import { useState } from 'react'
import { Nav, Field } from './ui'
import src from './Register.jsx?raw'

const STEPS = ['Personal info', 'Account setup', 'Preferences', 'Review & confirm']
const INTERESTS = ['Web', 'AI', 'Games', 'Design', 'Data']
const CONTACTS = ['Email', 'Phone', 'No contact']
const LEVELS = ['Too weak', 'Weak', 'Fair', 'Good', 'Strong']
const EMPTY = { name: '', id: '', email: '', username: '', password: '', confirm: '', contact: '', interests: [], newsletter: false, terms: false }

const strength = p =>
  (p.length >= 8) + (/[a-z]/.test(p) && /[A-Z]/.test(p)) + /\d/.test(p) + /[^A-Za-z0-9]/.test(p)

// '' = missing (blocks Next, no message); text = message shown under the field
function check(step, f) {
  const e = {}
  if (step === 0) {
    if (!f.name.trim()) e.name = ''
    if (!f.id) e.id = ''
    else if (!/^\d{8,10}$/.test(f.id)) e.id = 'Student ID must be 8–10 digits'
    if (!f.email) e.email = ''
    else if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'Enter a valid email'
  }
  if (step === 1) {
    if (!f.username) e.username = ''
    else if (f.username.length < 4) e.username = 'At least 4 characters'
    if (!f.password) e.password = ''
    else if (f.password.length < 8) e.password = 'At least 8 characters'
    else if (strength(f.password) < 2) e.password = 'Mix in capitals, numbers or symbols'
    if (!f.confirm) e.confirm = ''
    else if (f.confirm !== f.password) e.confirm = 'Passwords do not match'
  }
  if (step === 2 && !f.contact) e.contact = ''
  if (step === 3 && !f.terms) e.terms = ''
  return e
}

export default function Register() {
  const [f, setF] = useState(EMPTY)
  const [step, setStep] = useState(0)
  const [sent, setSent] = useState(null)

  const set = (k, v) => setF(p => ({ ...p, [k]: v }))
  const errs = check(step, f)
  const ok = Object.keys(errs).length === 0
  const score = strength(f.password)
  const toggle = t => set('interests', f.interests.includes(t) ? f.interests.filter(x => x !== t) : [...f.interests, t])

  const submit = e => {
    e.preventDefault()
    if (!ok) return
    if (step < 3) return setStep(step + 1)
    const { confirm, ...fullFormObject } = f
    console.log(fullFormObject)
    setSent(fullFormObject)
    setF(EMPTY)
    setStep(0)
  }

  return (
    <main className="site wide">
      <h1>Multi-Step <span className="script">Registration</span></h1>
      <p className="lead">Four short steps, then check everything and confirm.</p>
      <Nav page="register" />

      <div className="layout">
        <form className="wins" onSubmit={submit} noValidate>
          <section className="win">
            <header className="wbar">
              <span className="dots"><i className="d on" /><i className="d" /><i className="d p" /></span>
              <span>register.exe</span>
              <span className="stars">{'★'.repeat(step + 1) + '☆'.repeat(3 - step)}</span>
            </header>
            <div className="win-body">
              <ol className="stepper">
                {STEPS.map((s, i) => (
                  <li key={s} className={(i <= step ? 'on ' : '') + (i === step ? 'cur' : '')} title={s}>{i + 1}</li>
                ))}
              </ol>
              <p className="hint">Step {step + 1} of 4</p>
              <h2 className="step-title">{STEPS[step]}</h2>

              {step === 0 && (<>
                <Field label="Full name *" error={errs.name}>
                  <input value={f.name} onChange={e => set('name', e.target.value)} />
                </Field>
                <Field label="Student ID (digits only) *" error={errs.id}>
                  <input inputMode="numeric" maxLength={10} value={f.id}
                    onChange={e => set('id', e.target.value.replace(/\D/g, ''))} />
                </Field>
                <Field label="Email *" error={errs.email}>
                  <input type="email" value={f.email} onChange={e => set('email', e.target.value)} />
                </Field>
              </>)}

              {step === 1 && (<>
                <Field label="Username *" error={errs.username}>
                  <input value={f.username} onChange={e => set('username', e.target.value)} />
                </Field>
                <Field label="Password *" error={errs.password}>
                  <input type="password" value={f.password} onChange={e => set('password', e.target.value)} />
                </Field>
                <div className="meter"><i className={'lv' + score} style={{ width: `${score * 25}%` }} /></div>
                <p className="count">{f.password ? `Strength: ${LEVELS[score]}` : 'Type a password to see its strength'}</p>
                <Field label="Confirm password *" error={errs.confirm}>
                  <input type="password" value={f.confirm} onChange={e => set('confirm', e.target.value)} />
                </Field>
              </>)}

              {step === 2 && (<>
                <span className="lbl">Preferred contact *</span>
                <div className="pills">
                  {CONTACTS.map(c => (
                    <label key={c} className={'pill' + (f.contact === c ? ' on' : '')}>
                      <input type="radio" name="contact" checked={f.contact === c} onChange={() => set('contact', c)} />{c}
                    </label>
                  ))}
                </div>
                <div className="block">
                  <span className="lbl">Interests (optional)</span>
                  <div className="pills">
                    {INTERESTS.map(t => (
                      <label key={t} className={'pill' + (f.interests.includes(t) ? ' on' : '')}>
                        <input type="checkbox" checked={f.interests.includes(t)} onChange={() => toggle(t)} />{t}
                      </label>
                    ))}
                  </div>
                </div>
                <div className="block register-newsletter">
                  <label className={'pill' + (f.newsletter ? ' on' : '')}>
                    <input type="checkbox" checked={f.newsletter} onChange={e => set('newsletter', e.target.checked)} />
                    Send me the newsletter
                  </label>
                </div>
              </>)}

              {step === 3 && (<>
                <dl className="review">
                  <dt>Name</dt><dd>{f.name}</dd>
                  <dt>Student ID</dt><dd>{f.id}</dd>
                  <dt>Email</dt><dd>{f.email}</dd>
                  <dt>Username</dt><dd>{f.username}</dd>
                  <dt>Password</dt><dd>{'•'.repeat(f.password.length)}</dd>
                  <dt>Contact</dt><dd>{f.contact}</dd>
                  <dt>Interests</dt><dd>{f.interests.join(', ') || 'none'}</dd>
                  <dt>Newsletter</dt><dd>{f.newsletter ? 'yes' : 'no'}</dd>
                </dl>
                <label className={'pill terms-pill' + (f.terms ? ' on' : '')}>
                  <input type="checkbox" checked={f.terms} onChange={e => set('terms', e.target.checked)} />
                  I agree to the terms *
                </label>
              </>)}

              <details className="example">
                <summary>Show code</summary>
                <pre><code>{src}</code></pre>
              </details>
            </div>
            <footer className="win-foot">
              <button type="button" className="ghost" disabled={step === 0} onClick={() => setStep(step - 1)}>← Previous</button>
              {!ok && <span className="hint">Fill in this step to continue ♡</span>}
              <button type="submit" className="save" disabled={!ok}>{step < 3 ? 'Next →' : 'Register ＋'}</button>
            </footer>
          </section>
        </form>

        <aside className="side">
          {sent ? (
            <div className="polaroid">
              <span className="tape" />
              <div className="shot">♡</div>
              <p className="label">Welcome!</p>
              <p className="pname">{sent.name}</p>
              <p>@{sent.username} · ID {sent.id}</p>
              <p>{sent.email}</p>
              <div className="tags">{sent.interests.map(t => <span key={t} className="tag">{t}</span>)}</div>
              <p className="status" style={{ marginTop: 14 }}>Registered ✓ (see the console)</p>
            </div>
          ) : (
            <div className="placeholder">Your welcome card appears here after you confirm and register ✿</div>
          )}
        </aside>
      </div>
    </main>
  )
}