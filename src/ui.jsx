import { Link } from 'react-router-dom'

export const REPO = 'https://github.com/aadi-eee/react-forms'          // change to your repo
export const PORTFOLIO = 'https://aadi-eee.github.io/webprogramming/week10/digitalportfolio.html#contact'       // change to your portfolio

const scrollTo = id => e => {
  e.preventDefault()
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export function Nav({ page = 'home' }) {
  if (page === 'register' || page === 'profile' || page === 'challenge') {
    return (
      <div className="section-links">
        <Link className="cta" to="/">Back to Exercises</Link>
      </div>
    )
  }

  return (
    <div className="section-links">
      {page !== 'home' && <Link className="cta" to="/">Back to Exercises</Link>}
      {page === 'home' && <a className="cta" href="#e1" onClick={scrollTo('e1')}>See Practice Challenge</a>}
      {page !== 'profile' && <Link className="cta" to="/profile">See Student Profile Editor</Link>}
      {page !== 'challenge' && <Link className="cta" to="/challenge">See Feedback Form</Link>}
      {page !== 'register' && <Link className="cta" to="/register">See Multi-Step Registration</Link>}
      <a className="cta portfolio-cta" href={PORTFOLIO} target="_blank" rel="noreferrer">
        <span>See Portfolio</span>
        <span className="portfolio-note">Explore a few of my featured projects, and find the contact form at the bottom.</span>
      </a>
      {page === 'home' && <a className="assignment-link" href="https://aadi-eee.github.io/webprogramming/">Back to All Assignments</a>}
    </div>
  )
}

export const Card = ({ id, icon, title, task, code, children }) => (
  <section className="card" id={id}>
    <div className="card-head"><span className="badge">{icon}</span><h2>{title}</h2></div>
    <p className="card-text">{task}</p>
    <div className="card-body">
      {children}
      {code && (
        <details className="example">
          <summary>Show code</summary>
          <pre><code>{code}</code></pre>
        </details>
      )}
    </div>
  </section>
)

export const Field = ({ label, error, children }) => (
  <label className="field"><span>{label}</span>{children}{error && <span className="err">{error}</span>}</label>
)
