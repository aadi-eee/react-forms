export const E1 = `function BioField() {
  const [bio, setBio] = useState('')
  const MAX = 200, left = MAX - bio.length
  return (
    <>
      <textarea value={bio} rows={4} placeholder="Your bio"
        onChange={e => setBio(e.target.value.slice(0, MAX))}
        disabled={left === 0} />
      <p className={left < 20 ? 'count warn' : 'count'}>{bio.length} / {MAX}</p>
      {left === 0 && <button onClick={() => setBio('')}>Clear</button>}
    </>
  )
}`

export const E2 = `function ContactForm() {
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
    setDone(true)
    setForm(empty)
  }
  return (
    <form onSubmit={submit} noValidate>
      <input name="name" value={form.name} onChange={change} />
      {errors.name && <span>{errors.name}</span>}
      <input name="email" value={form.email} onChange={change} />
      {errors.email && <span>{errors.email}</span>}
      <textarea name="message" value={form.message} onChange={change} />
      {errors.message && <span>{errors.message}</span>}
      <button type="submit">Send</button>
      {done && <p>Thank you! Your message was sent.</p>}
    </form>
  )
}`

export const E3 = `const SKILLS = ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Python']

function SkillPicker() {
  const [selected, setSelected] = useState([])
  const toggle = (skill, checked) =>
    setSelected(prev => checked ? [...prev, skill] : prev.filter(s => s !== skill))
  return (
    <div>
      <p>Selected: {selected.length} / 3</p>
      {selected.length > 3 && <p>Please select at most 3 skills.</p>}
      {SKILLS.map(skill => (
        <label key={skill}>
          <input type="checkbox" checked={selected.includes(skill)}
            onChange={e => toggle(skill, e.target.checked)} />
          {skill}
        </label>
      ))}
    </div>
  )
}`
