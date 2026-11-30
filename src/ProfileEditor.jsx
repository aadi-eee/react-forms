import { useState } from 'react'
import { Nav, Field } from './ui'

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
  const [tab, setTab] = useState('bio')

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
  const done = [f.name.trim(), /^\d{10}$/.test(f.id), f.major, f.year, f.bio.trim(), photo].filter(Boolean).length

  const submit = e => {
    e.preventDefault()
    const er = {}
    if (!f.name.trim()) er.name = 'Name is required'
    if (!/^\d{10}$/.test(f.id)) er.id = 'Student ID must be exactly 10 digits'
    if (!f.major) er.major = 'Please choose a major'
    if (!f.year) er.year = 'Please choose a year'
    if (!f.bio.trim()) er.bio = 'Bio is required'
    if (!photo) er.photo = 'Please add a photo'
    if (Object.keys(er).length) { setErrors(er); if (er.bio) setTab('bio'); return }
    setProfile({ ...f, photo, skills })
  }

  return (
    <main className="site wide">
      <h1>Student <span className="script">Profile</span> Editor</h1>
      <p className="lead">Fill in the windows, then press Save to see your card.</p>
      <Nav page="profile" />

      <div className="layout">
        <form className="wins" onSubmit={submit} noValidate>
          <section className="win">
            <header className="wbar">
              <span className="dots"><i className="d on" /><i className="d" /><i className="d p" /></span>
              <span>profile.exe</span>
              <span className="stars" aria-label={`${done} of 6 done`}>{'★'.repeat(done) + '☆'.repeat(6 - done)}</span>
            </header>
            <div className="win-body top">
              <div>
                <label className="frame">
                  {photo ? <img src={photo} alt="Your photo" /> : <><span className="sticker">✿</span><span>click to add photo</span></>}
                  <input type="file" accept="image/*" onChange={pickPhoto} />
                </label>
                {errors.photo && <span className="err">{errors.photo}</span>}
              </div>
              <div className="fields">
                <div className="logo"><span className="script">Web</span> Student ★</div>
                <p className="hint">{f.name.trim() ? `Hi, ${f.name.trim().split(' ')[0]}! ✿` : 'Say hi, fill in the boxes ♡'}</p>
                <Field label="Full name" error={errors.name}>
                  <input value={f.name} onChange={e => set('name', e.target.value)} />
                </Field>
                <Field label="Student ID (10 digits)" error={errors.id}>
                  <input inputMode="numeric" maxLength={10} value={f.id}
                    onChange={e => set('id', e.target.value.replace(/\D/g, ''))} />
                </Field>
                <div className="grid2">
                  <Field label="Major" error={errors.major}>
                    <select value={f.major} onChange={e => set('major', e.target.value)}>
                      <option value="">Select…</option>
                      {MAJORS.map(m => <option key={m}>{m}</option>)}
                    </select>
                  </Field>
                  <div>
                    <span className="lbl">Year</span>
                    <div className="pills">
                      {[1, 2, 3, 4].map(y => (
                        <label key={y} className={'pill' + (f.year === String(y) ? ' on' : '')}>
                          <input type="radio" name="year" checked={f.year === String(y)} onChange={() => set('year', String(y))} />
                          {y}
                        </label>
                      ))}
                    </div>
                    {errors.year && <span className="err">{errors.year}</span>}
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="win">
            <header className="wtabs" role="tablist">
              {[['bio', 'Bio'], ['skills', 'Skills']].map(([k, l]) => (
                <button key={k} type="button" role="tab" aria-selected={tab === k}
                  className={'wtab' + (tab === k ? ' act' : '')} onClick={() => setTab(k)}>{l}</button>
              ))}
            </header>
            <div className="win-body">
              {tab === 'bio' && (<>
                <Field label="Tell us about yourself" error={errors.bio}>
                  <textarea rows={5} value={f.bio} onChange={e => set('bio', e.target.value.slice(0, 200))} />
                </Field>
                <p className="count">bio: {f.bio.length} / 200</p>
              </>)}
              {tab === 'skills' && (<>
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
                {!skills.length && <p className="hint">No skills yet, try “React” ✿</p>}
              </>)}
            </div>
            <footer className="win-foot">
              {Object.values(errors).some(Boolean) && <span className="err">Please check the fields marked above ♡</span>}
              <button type="submit" className="save">Save profile ＋</button>
            </footer>
          </section>
        </form>

        <aside className="side">
          {profile ? (
            <div className="polaroid">
              <span className="tape" />
              {profile.photo
                ? <img className="shot" src={profile.photo} alt="" />
                : <div className="shot">{initials(profile.name)}</div>}
              <p className="label">Profile Preview</p>
              <p className="pname">{profile.name}</p>
              <p>ID {profile.id} · Year {profile.year}</p>
              <p><span className="tag">{profile.major}</span></p>
              <p>{profile.bio}</p>
              <p className="count">bio: {profile.bio.length} / 200</p>
              <div className="tags">{profile.skills.map(s => <span key={s} className="tag">{s}</span>)}</div>
              <p className="status" style={{ marginTop: 14 }}>Profile saved ✓</p>
            </div>
          ) : (
            <div className="placeholder">
              Your profile preview appears here after you save a valid form ✿
            </div>
          )}
        </aside>
      </div>
    </main>
  )
}