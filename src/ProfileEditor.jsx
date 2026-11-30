import { useState } from 'react'
import { Nav, Card, Field } from './ui'

const MAJORS = ['Computer Engineering', 'Computer Science', 'Electrical Engineering', 'Software Engineering', 'Data Science', 'Design']
const EMPTY = { name: '', id: '', major: '', year: '', bio: '' }
const initials = n => n.trim().split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase() || '?'

export default function ProfileEditor() {
  const [f, setF] = useState(EMPTY)
  const [photo, setPhoto] = useState('')
  const [skills, setSkills] = useState([])
  const [skill, setSkill] = useState('')
  const [errors, setErrors] = useState({})
  const [profile, setProfile] = useState(null)

  const set = (k, v) => { setF(p => ({ ...p, [k]: v })); setErrors(p => ({ ...p, [k]: '' })) }
  const pickPhoto = e => {
    const file = e.target.files[0]
    setPhoto(file ? URL.createObjectURL(file) : '')
    setErrors(p => ({ ...p, photo: '' }))
  }
  const addSkill = e => {
    if (e.key !== 'Enter') return
    e.preventDefault()
    const s = skill.trim()
    if (s && !skills.includes(s)) setSkills([...skills, s])
    setSkill('')
  }
  const submit = e => {
    e.preventDefault()
    const er = {}
    if (!f.name.trim()) er.name = 'Name is required'
    if (!/^\d{10}$/.test(f.id)) er.id = 'Student ID must be exactly 10 digits'
    if (!f.major) er.major = 'Please choose a major'
    if (!f.year) er.year = 'Please choose a year'
    if (!f.bio.trim()) er.bio = 'Bio is required'
    if (!photo) er.photo = 'Please upload a photo'
    if (Object.keys(er).length) return setErrors(er)
    setProfile({ ...f, photo, skills })
  }

  return (
    <main className="site wide">
      <h1>Student <span className="script">Profile</span> Editor</h1>
      <p className="lead">Fill in the form, then press Save to see the Profile Preview card.</p>
      <Nav />
      <div className="editor">
        <Card icon="✎" title="Edit profile" task="All fields are required.">
          <form className="stack" onSubmit={submit} noValidate>
            <Field label="Name" error={errors.name}>
              <input value={f.name} onChange={e => set('name', e.target.value)} />
            </Field>
            <Field label="Student ID (10 digits)" error={errors.id}>
              <input inputMode="numeric" maxLength={10} value={f.id} onChange={e => set('id', e.target.value.replace(/\D/g, ''))} />
            </Field>
            <Field label="Major" error={errors.major}>
              <select value={f.major} onChange={e => set('major', e.target.value)}>
                <option value="">Select a major…</option>
                {MAJORS.map(m => <option key={m}>{m}</option>)}
              </select>
            </Field>
            <div>
              <span>Year</span>
              <div className="opts">
                {[1, 2, 3, 4].map(y => (
                  <label key={y} className="opt">
                    <input type="radio" name="year" checked={f.year === String(y)} onChange={() => set('year', String(y))} />{y}
                  </label>
                ))}
              </div>
              {errors.year && <span className="err">{errors.year}</span>}
            </div>
            <Field label="Bio" error={errors.bio}>
              <textarea rows={4} value={f.bio} onChange={e => set('bio', e.target.value.slice(0, 200))} />
            </Field>
            <p className="count">bio: {f.bio.length} / 200</p>
            <Field label="Photo" error={errors.photo}>
              <input type="file" accept="image/*" onChange={pickPhoto} />
            </Field>
            <div>
              <Field label="Skills (press Enter to add)">
                <input value={skill} onChange={e => setSkill(e.target.value)} onKeyDown={addSkill} />
              </Field>
              <div className="tags">
                {skills.map(s => (
                  <span key={s} className="tag">{s}
                    <button type="button" aria-label={`Remove ${s}`} onClick={() => setSkills(skills.filter(x => x !== s))}>×</button>
                  </span>
                ))}
              </div>
            </div>
            <button type="submit">Save profile</button>
          </form>
        </Card>

        <Card icon="☺" title="Profile Preview" task={profile ? 'Your saved profile card.' : 'Nothing saved yet.'}>
          {profile && (
            <div className="result">
              <div className="preview-top">
                {profile.photo
                  ? <img className="avatar" src={profile.photo} alt="" />
                  : <div className="avatar">{initials(profile.name)}</div>}
                <div>
                  <h4>{profile.name}</h4>
                  <p>ID {profile.id} · Year {profile.year}</p>
                  <p>{profile.major}</p>
                </div>
              </div>
              <p>{profile.bio}</p>
              <p className="count">bio: {profile.bio.length} / 200</p>
              <div className="tags">{profile.skills.map(s => <span key={s} className="tag">{s}</span>)}</div>
            </div>
          )}
        </Card>
      </div>
    </main>
  )
}
