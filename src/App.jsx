import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { Nav, Card, Field } from './ui'
import ProfileEditor from './ProfileEditor'

function BioField() {
  const [bio, setBio] = useState('')
  const MAX = 200, left = MAX - bio.length
  return (<>
    <textarea value={bio} onChange={e => setBio(e.target.value.slice(0, MAX))} rows={4}
      placeholder="Your bio" disabled={left === 0} />
    <p className={left < 20 ? 'count warn' : 'count'}>{bio.length} / {MAX}</p>
    {left === 0 && <button onClick={() => setBio('')}>Clear</button>}
  </>)
}

function ContactForm() {
  const empty = { name: '', email: '', message: '' }
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(false)
  const change = e => {
    const { name, value } = e.target
    setForm(p => ({ ...p, [name]: value }))
    setErrors(p => ({ ...p, [name]: '' }))
    setDone(false)
  }
  const submit = e => {
    e.preventDefault()
    const errs = {}
    if (!form.name.trim()) errs.name = 'Name is required'
    if (!form.email.trim()) errs.email = 'Email is required'
    if (!form.message.trim()) errs.message = 'Message is required'
    if (Object.keys(errs).length) return setErrors(errs)
    setDone(true); setForm(empty)
  }
  return (
    <form className="stack" onSubmit={submit} noValidate>
      <Field label="Name" error={errors.name}><input name="name" value={form.name} onChange={change} /></Field>
      <Field label="Email" error={errors.email}><input name="email" value={form.email} onChange={change} /></Field>
      <Field label="Message" error={errors.message}><textarea name="message" rows={3} value={form.message} onChange={change} /></Field>
      <button type="submit">Send</button>
      {done && <p className="status">Thank you! Your message was sent.</p>}
    </form>
  )
}

const SKILLS = ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Python']
function SkillPicker() {
  const [selected, setSelected] = useState([])
  const toggle = (skill, checked) =>
    setSelected(prev => checked ? [...prev, skill] : prev.filter(s => s !== skill))
  return (<>
    <p>Selected: {selected.length} / 3</p>
    {selected.length > 3 && <p className="err">Please select at most 3 skills.</p>}
    {SKILLS.map(skill => (
      <label key={skill} className="opt">
        <input type="checkbox" checked={selected.includes(skill)} onChange={e => toggle(skill, e.target.checked)} />
        {skill}
      </label>
    ))}
  </>)
}

const TOPICS = ['HTML', 'CSS', 'JavaScript', 'Git', 'React']
const RATINGS = [['5', '★★★★★'], ['4', '★★★★'], ['3', '★★★']]
const EMPTY = { name: '', id: '', rating: '', topics: [], comments: '' }
function Feedback() {
  const [f, setF] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [thanks, setThanks] = useState('')
  const set = (k, v) => { setF(p => ({ ...p, [k]: v })); setErrors(p => ({ ...p, [k]: '' })); setThanks('') }
  const filled = f.name.trim() && f.id && f.rating
  const submit = e => {
    e.preventDefault()
    const er = {}
    if (!f.name.trim()) er.name = 'Name is required'
    if (!/^\d{8}$/.test(f.id)) er.id = 'Student ID must be exactly 8 digits'
    if (!f.rating) er.rating = 'Please choose a rating'
    if (Object.keys(er).length) return setErrors(er)
    setThanks(f.name.trim()); setF(EMPTY)
  }
  return (
    <form className="stack" onSubmit={submit} noValidate>
      <Field label="Student Name *" error={errors.name}>
        <input value={f.name} onChange={e => set('name', e.target.value)} />
      </Field>
      <Field label="Student ID (8 digits) *" error={errors.id}>
        <input type="number" value={f.id} onChange={e => set('id', e.target.value)} />
      </Field>
      <div>
        <span>Rating *</span>
        {RATINGS.map(([v, stars]) => (
          <label key={v} className="opt">
            <input type="radio" name="rating" checked={f.rating === v} onChange={() => set('rating', v)} />
            <span className="stars">{stars}</span>
          </label>
        ))}
        {errors.rating && <span className="err">{errors.rating}</span>}
      </div>
      <div>
        <span>Topics covered well</span>
        <div className="opts">
          {TOPICS.map(t => (
            <label key={t} className="opt">
              <input type="checkbox" checked={f.topics.includes(t)}
                onChange={e => set('topics', e.target.checked ? [...f.topics, t] : f.topics.filter(x => x !== t))} />
              {t}
            </label>
          ))}
        </div>
      </div>
      <Field label="Comments">
        <textarea rows={4} value={f.comments} onChange={e => set('comments', e.target.value.slice(0, 300))} />
      </Field>
      <p className="count">{f.comments.length} / 300</p>
      <button type="submit" disabled={!filled}>Submit feedback</button>
      {thanks && <p className="status">Thank you, {thanks}! Your feedback was sent.</p>}
    </form>
  )
}

function Home() {
  return (
    <main className="site wide">
      <h1>React <span className="script">Forms</span></h1>
      <p className="lead">Exercises 1–3 and the Course Feedback Form challenge.</p>
      <Nav home />
      <div className="cards">
        <Card id="e1" icon="1" title="Live character counter"
          task="A controlled textarea, 200 characters max, live count, disabled at the limit."><BioField /></Card>
        <Card id="e2" icon="2" title="Contact form with validation"
          task="Name, Email and Message are validated on submit, then a thank-you and a reset."><ContactForm /></Card>
        <Card id="e3" icon="3" title="Skills checklist with counter"
          task="Six skills as checkboxes with a live counter and a warning above 3."><SkillPicker /></Card>
        <Card id="challenge" icon="★" title="Course Feedback Form"
          task="Practice challenge: validate, then thank the student by name."><Feedback /></Card>
      </div>
    </main>
  )
}

export default function App() {
  return <Routes><Route path="/" element={<Home />} /><Route path="/profile" element={<ProfileEditor />} /></Routes>
}
