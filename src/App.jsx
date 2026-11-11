import { useEffect, useState } from 'react'
import {
  personalInfo,
  flagship,
  projects,
  earlierWork,
  skills,
  achievements,
  certifications,
} from './data/portfolio.js'

const external = { target: '_blank', rel: 'noopener noreferrer' }

function Arrow({ size = 11 }) {
  return (
    <svg className="arr" aria-hidden="true" width={size} height={size} viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M2.5 9.5l7-7M4 2.5h5.5V8" />
    </svg>
  )
}

function Ext({ href, children }) {
  return (
    <a className="u" href={href} {...external}>
      {children}
      <Arrow />
    </a>
  )
}

const icon = (children) => (
  <svg aria-hidden="true" width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
)

const contactLinks = [
  {
    label: 'Email',
    href: `mailto:${personalInfo.email}`,
    attrs: {},
    icon: icon(<><rect x="3" y="5" width="16" height="12" rx="2" /><path d="M3.5 6.5l7.5 6 7.5-6" /></>),
  },
  { label: 'LinkedIn', href: personalInfo.linkedin, attrs: external, icon: <span aria-hidden="true">in</span> },
  {
    label: 'GitHub',
    href: personalInfo.github,
    attrs: external,
    icon: icon(<><circle cx="6.5" cy="5.5" r="2" /><circle cx="6.5" cy="16.5" r="2" /><circle cx="15.5" cy="8" r="2" /><path d="M6.5 7.5v7M15.5 10c0 3-4 3-9 3.5" /></>),
  },
  {
    label: 'LeetCode',
    href: personalInfo.leetcode,
    attrs: external,
    icon: icon(<path d="M7.5 6.5L3 11l4.5 4.5M14.5 6.5L19 11l-4.5 4.5M12.5 4.5l-3 13" />),
  },
]

export default function App() {
  // `fx` holds the lazy effects chunk (src/minimal/Fx.jsx). Until it loads,
  // every effect renders its plain fallback, which is also the no-JS page.
  const [fx, setFx] = useState(null)
  const [theme, setTheme] = useState('dark')

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark')
    let alive = true
    import('./minimal/Fx.jsx').then((mod) => alive && setFx(mod)).catch(() => {})
    return () => {
      alive = false
    }
  }, [])

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem('theme', next)
    } catch {
      // Storage blocked: the choice just lasts for this visit.
    }
    setTheme(next)
  }

  const resume = (
    <a className="pill" href={personalInfo.resume} download>
      Resume
    </a>
  )

  const flagshipPanel = (
    <article className="panel" id={flagship.id}>
      <div className="panel-text">
        <span className="label">RAG, flagship</span>
        <h3 className="h-flag">{flagship.name}</h3>
        <p className="desc">{flagship.problem}</p>
        <p className="desc">{flagship.finding}</p>
        <div className="links">
          <Ext href={flagship.live}>Demo</Ext>
          <Ext href={flagship.code}>Code</Ext>
        </div>
      </div>
      <div className="panel-eval">
        <div className="orb-row">
          <span className="orb-slot orb-64">{fx && <fx.Orb state="searching" size={64} theme={theme} />}</span>
          <span className="label">Searching 126 lectures</span>
        </div>
        <div className="evals">
          <div className="eval">
            <div className="eval-head">
              <span className="label">hit@5, baseline</span>
              <span className="num-sm">{flagship.headline.before}</span>
            </div>
            <div className="track"><div className="bar bar-dim" style={{ width: flagship.headline.before }} /></div>
          </div>
          <div className="eval">
            <div className="eval-head">
              <span className="label">hit@5, with query rewriting</span>
              <span className="num-lg">{flagship.headline.after}</span>
            </div>
            <div className="track"><div className="bar" style={{ width: flagship.headline.after }} /></div>
          </div>
          <p className="label">{flagship.evalCaption}</p>
        </div>
      </div>
    </article>
  )

  return (
    <div className="kk">
      <a href="#main" className="skip">Skip to content</a>

      <header className="wrap head">
        <nav aria-label="Main" className="nav">
          <a className="u name" href="#top">{personalInfo.name}</a>
          <div className="nav-links">
            <a className="u" href="#work">Work</a>
            <a className="u" href="#stack">Stack</a>
            <a className="u" href="#contact">Contact</a>
          </div>
          <div className="nav-end">
            <button type="button" className="u js-only theme-btn" onClick={toggleTheme}>
              {theme === 'dark' ? 'Light' : 'Dark'}
            </button>
            {fx ? <fx.Metal theme={theme}>{resume}</fx.Metal> : resume}
          </div>
        </nav>
      </header>

      <main id="main" className="wrap">
        <section id="top" className="hero">
          <h1 className="h-hero">
            <span className="line"><span>I build LLM apps</span></span>
            <span className="line"><span>and measure whether</span></span>
            <span className="line"><span>they work.</span></span>
          </h1>
          <div className="hero-sub fade">
            <div className="status">
              <span className="orb-slot orb-20">{fx && <fx.Orb state="breathing" size={20} theme={theme} />}</span>
              <span className="label">Open to internships</span>
            </div>
            <p className="lede">{personalInfo.subLine}</p>
          </div>
        </section>

        <section id="work" className="sec" aria-labelledby="work-title">
          <h2 id="work-title" className="label">Work</h2>
          {fx ? <fx.Beam theme={theme}>{flagshipPanel}</fx.Beam> : flagshipPanel}
          <div className="list">
            {projects.map((p) => (
              <article className="item" key={p.id} id={p.id}>
                <span className="label col">{p.subtitle}</span>
                <div className="item-body">
                  <h3 className="h-item">{p.name}</h3>
                  <p className="desc">{p.summary}</p>
                  {p.liveNote && <p className="label">{p.liveNote}</p>}
                </div>
                <div className="links">
                  {p.live && <Ext href={p.live}>Demo</Ext>}
                  <Ext href={p.code}>Code</Ext>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="stack" className="sec" aria-labelledby="stack-title">
          <h2 id="stack-title" className="label">Stack</h2>
          <div className="rows">
            {skills.map((s) => (
              <div className="r" key={s.group}>
                <span className="label col">{s.group}</span>
                <span className="r-main">{s.items.join(', ')}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="credentials" className="sec" aria-labelledby="cred-title">
          <h2 id="cred-title" className="label">Credentials</h2>
          <div className="rows">
            {certifications.map((c) => (
              <div className="r" key={c.name}>
                <span className="label col">{c.date}</span>
                <span className="r-main">{c.name}</span>
              </div>
            ))}
            {achievements.map((a) => (
              <div className="r" key={a.label}>
                <span className="label col">{a.value ? 'LeetCode' : 'Hackathon'}</span>
                <span className="r-main">
                  {a.value ? (
                    <Ext href={personalInfo.leetcode}>{a.value} {a.label}</Ext>
                  ) : (
                    a.label
                  )}
                </span>
              </div>
            ))}
            {earlierWork.map((w) => (
              <div className="r" key={w.name}>
                <span className="label col">Earlier Android</span>
                <span className="r-main">
                  <Ext href={w.code}>{w.name}</Ext>
                  <span className="r-note">{w.description}</span>
                </span>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="sec contact" aria-labelledby="contact-title">
          <h2 id="contact-title" className="label">Contact</h2>
          <a className="big" href={`mailto:${personalInfo.email}`}>
            Let's talk
            <svg className="arr" aria-hidden="true" width=".62em" height=".62em" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1">
              <path d="M2.5 9.5l7-7M4 2.5h5.5V8" />
            </svg>
          </a>
          <p className="lede"><a className="u wrap-anywhere" href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a></p>
          <div className="dock">
            {fx ? (
              <fx.Dock links={contactLinks} />
            ) : (
              <div className="dock-row">
                {contactLinks.map((l) => (
                  <a key={l.label} className="dock-btn" href={l.href} aria-label={l.label} title={l.label} {...l.attrs}>
                    {l.icon}
                  </a>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <footer className="wrap foot">
        <div className="label foot-in">
          <span>{personalInfo.name}, {personalInfo.education.degree}, {personalInfo.education.school}, {personalInfo.education.years}</span>
          <a className="u" href="#top">Back to top</a>
        </div>
      </footer>
    </div>
  )
}
