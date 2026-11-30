import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { Nav, Card, Field } from './ui'
import ProfileEditor from './ProfileEditor'
import Feedback from './Feedback'
import Register from './Register'
import { E1, E2, E3 } from './code'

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

function Home() {
  return (
    <main className="site wide">
      <h1>React <span className="script">Forms</span></h1>
      <p className="lead">Exercises 1–3 and the Course Feedback Form challenge.</p>
      <Nav />
      <div className="cards">
        <Card id="e1" icon="1" title="Live character counter" code={E1}
          task="A controlled textarea, 200 characters max, live count, disabled at the limit."><BioField /></Card>
        <Card id="e2" icon="2" title="Contact form with validation" code={E2}
          task="Name, Email and Message are validated on submit, then a thank-you and a reset."><ContactForm /></Card>
        <Card id="e3" icon="3" title="Skills checklist with counter" code={E3}
          task="Six skills as checkboxes with a live counter and a warning above 3."><SkillPicker /></Card>
      </div>
    </main>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/profile" element={<ProfileEditor />} />
      <Route path="/challenge" element={<Feedback />} />
      <Route path="/register" element={<Register />} />
    </Routes>
  )
}
