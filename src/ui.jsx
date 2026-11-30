import { Link } from 'react-router-dom'

export const REPO = 'https://github.com/aadi-eee/react-forms'          // change to your repo
export const PORTFOLIO = 'hhttps://aadi-eee.github.io/portfolio/#projects'       // change to your portfolio

export function Nav({ home }) {
  return (
    <div className="section-links">
      {home
        ? <Link className="cta" to="/profile">See Student Profile Editor</Link>
        : <Link className="cta" to="/">Back to Exercises</Link>}
      {home && <a className="cta" href="#challenge">See Practice Challenge</a>}
      <a className="cta" href={REPO} target="_blank" rel="noreferrer">See Code</a>
      <a className="cta" href={PORTFOLIO} target="_blank" rel="noreferrer">See Portfolio</a>
    </div>
  )
}

export const Card = ({ id, icon, title, task, children }) => (
  <section className="card" id={id}>
    <div className="card-head"><span className="badge">{icon}</span><h2>{title}</h2></div>
    <p className="card-text">{task}</p>
    <div className="card-body">{children}</div>
  </section>
)

export const Field = ({ label, error, children }) => (
  <label className="field"><span>{label}</span>{children}{error && <span className="err">{error}</span>}</label>
)
