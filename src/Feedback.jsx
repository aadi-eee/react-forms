import { useState } from 'react'
import { Nav, Field } from './ui'
import src from './Feedback.jsx?raw'

const TOPICS = ['HTML', 'CSS', 'JavaScript', 'Git', 'React']
const LABELS = ['', 'Needs work', 'Okay', 'Good', 'Great', 'Loved it!']
const EMPTY = { name: '', id: '', rating: '', topics: [], comments: '' }

export default function Feedback() {
  const [f, setF] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [thanks, setThanks] = useState(null)
  const [hover, setHover] = useState(0)

  const set = (k, v) => { setF(p => ({ ...p, [k]: v })); setErrors(p => ({ ...p, [k]: '' })) }
  const toggle = t => set('topics', f.topics.includes(t) ? f.topics.filter(x => x !== t) : [...f.topics, t])
  const done = [f.name.trim(), f.id, f.rating].filter(Boolean).length
  const left = 300 - f.comments.length

  const submit = e => {
    e.preventDefault()
    const er = {}
    if (!f.name.trim()) er.name = 'Name is required'
    if (!/^\d{8}$/.test(f.id)) er.id = 'Student ID must be exactly 8 digits'
    if (!f.rating) er.rating = 'Please choose a rating'
    if (Object.keys(er).length) return setErrors(er)
    setThanks(f)
    setF(EMPTY)
  }

  return (
    <main className="site wide">
      <h1>Course <span className="script">Feedback</span> Form <span className="challenge-pill">Code Challenge</span></h1>
      <p className="lead">Tell us how the course is going, it only takes a minute.</p>
      <Nav page="challenge" />

      <div className="layout feedback-layout">
        <form className="wins" onSubmit={submit} noValidate>
          <section className="win">
            <header className="wbar">
              <span className="dots"><i className="d on" /><i className="d" /><i className="d p" /></span>
              <span>feedback.exe</span>
              <span className="stars" aria-label={`${done} of 3 required done`}>{'★'.repeat(done) + '☆'.repeat(3 - done)}</span>
            </header>
            <div className="win-body">
              <p className="hint">{f.name.trim() ? `Hi, ${f.name.trim().split(' ')[0]}! ✿` : 'Required fields: name, ID and rating ♡'}</p>
              <div className="grid2">
                <Field label="Student name *" error={errors.name}>
                  <input value={f.name} onChange={e => set('name', e.target.value)} />
                </Field>
                <Field label="Student ID (8 digits) *" error={errors.id}>
                  <input type="number" value={f.id} onChange={e => set('id', e.target.value.slice(0, 8))} />
                </Field>
              </div>

              <div className="block">
                <span className="lbl">Rating *</span>
                <div className="star-scale" onMouseLeave={() => setHover(0)}>
                  {[1, 2, 3, 4, 5].map(n => (
                    <label key={n} className={'star' + (n <= (hover || Number(f.rating)) ? ' lit' : '')}
                      onMouseEnter={() => setHover(n)} title={`${n} star${n > 1 ? 's' : ''}`}>
                      <input type="radio" name="rating" checked={f.rating === String(n)} onChange={() => set('rating', String(n))} />
                      ★
                    </label>
                  ))}
                  <span className="rate-text">{LABELS[hover || Number(f.rating)] || 'Click a star'}</span>
                </div>
                {errors.rating && <span className="err">{errors.rating}</span>}
              </div>

              <div className="block">
                <span className="lbl">Topics covered well (optional)</span>
                <div className="pills">
                  {TOPICS.map(t => (
                    <label key={t} className={'pill' + (f.topics.includes(t) ? ' on' : '')}>
                      <input type="checkbox" checked={f.topics.includes(t)} onChange={() => toggle(t)} />
                      {t}
                    </label>
                  ))}
                </div>
              </div>

              <div className="block">
                <Field label="Comments">
                  <textarea rows={5} value={f.comments} onChange={e => set('comments', e.target.value.slice(0, 300))} />
                </Field>
                <p className={left < 30 ? 'count warn' : 'count'}>{f.comments.length} / 300</p>
              </div>
              <details className="example">
                <summary>Show code</summary>
                <pre><code>{src}</code></pre>
              </details>
            </div>
            <footer className="win-foot">
              {Object.values(errors).some(Boolean) && <span className="err">Please check the fields marked above ♡</span>}
              <button type="submit" className="save" disabled={done < 3}>Send feedback ＋</button>
            </footer>
          </section>
        </form>

        <aside className="side">
          {thanks && (
            <div className="polaroid">
              <span className="tape" />
              <div className="shot">♡</div>
              <p className="label">Thank you!</p>
              <p className="pname">{thanks.name.trim()}</p>
              <p className="gold">{'★'.repeat(Number(thanks.rating))}</p>
              <div className="tags">{thanks.topics.map(t => <span key={t} className="tag">{t}</span>)}</div>
              {thanks.comments.trim() && <p style={{ marginTop: 10 }}>“{thanks.comments.trim()}”</p>}
              <p className="status" style={{ marginTop: 14 }}>Feedback sent ✓</p>
            </div>
          )}
        </aside>
      </div>
    </main>
  )
}