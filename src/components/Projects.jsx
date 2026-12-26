import { useState } from 'react'

const projects = [
  {
    title: 'Wisdawn',
    edition: '01 / 05',
    sub: 'Learning Platform',
    desc: 'A learning platform for Class 9–12 students (ASSEB & CBSE) with coding tracks in Python, Web and Java — built with React and Firebase.',
    img: '/projects/wisdawn.webp',
    imgW: 900, imgH: 440,
    tags: ['React', 'Tailwind CSS', 'Firebase', 'React Router'],
    features: ['Class 9–12 ASSEB/CBSE content', 'Coding tracks — Python, Web, Java', 'Authentication & user profiles', 'Wispy AI assistant (English/Assamese)'],
    live: 'https://www.wisdawn.in/',
    repo: 'https://github.com/rstdax/Wisdawn-React-New',
    cover: '#1d4ed8', accent: '#93c5fd', symbol: 'fa-layer-group',
  },
  {
    title: 'RST',
    edition: '02 / 05',
    sub: 'Agency Website',
    desc: 'Website for Royal Synergy Technology, a software, UI/UX and AI studio for startups — where I work on backend and web development.',
    img: null,
    tags: ['Web Development', 'Backend', 'UI/UX', 'AI Studio'],
    features: ['Startup MVP & web-app services', 'Software, UI/UX & AI studio', 'My role: backend & web development', 'Responsive agency website'],
    live: 'https://rstlab.netlify.app/',
    repo: null,
    cover: '#0f766e', accent: '#5eead4', symbol: 'fa-rocket',
  },
  {
    title: 'Jeeva Life',
    edition: '03 / 05',
    sub: 'Wellness App',
    desc: 'A wellness companion web app with daily guided reflections to help build healthy habits, hosted on Firebase.',
    img: '/projects/jeevalife.webp',
    imgW: 900, imgH: 434,
    tags: ['Firebase', 'Frontend', 'Responsive UI', 'Wellness'],
    features: ['Daily guided reflections', 'Healthy-habit focused content', 'Clean & responsive interface', 'Firebase hosting'],
    live: 'https://jeevalife-f393a.web.app/',
    repo: 'https://github.com/rstdax/jeevalife-rst',
    cover: '#15803d', accent: '#86efac', symbol: 'fa-leaf',
  },
  {
    title: 'The Local Guide',
    edition: '04 / 05',
    sub: 'Assam Culture Guide',
    desc: 'A guide to Assamese food, festivals, traditions and culture, with an ask-about-Assam interface to explore it all.',
    img: '/projects/local-guide.webp',
    imgW: 900, imgH: 432,
    tags: ['HTML', 'CSS', 'JavaScript', 'GitHub Pages'],
    features: ['Assamese food & festivals', 'Traditions & culture guide', 'Ask-about-Assam interface', 'Mobile-friendly layout'],
    live: 'https://shubhanbora.github.io/The-Local-Guide/',
    repo: 'https://github.com/shubhanbora/The-Local-Guide',
    cover: '#92400e', accent: '#fcd34d', symbol: 'fa-map-marked-alt',
  },
  {
    title: 'Retro Snake AI',
    edition: '05 / 05',
    sub: 'Hackathon Game',
    desc: 'A retro-style snake game with AI integrated into the gameplay, built at the AI Bharat hackathon.',
    img: '/projects/retro-snake-ai.webp',
    imgW: 900, imgH: 427,
    tags: ['JavaScript', 'Canvas', 'Game', 'AI'],
    features: ['AI-integrated gameplay', 'Retro arcade style', 'Canvas rendering', 'AI Bharat hackathon build'],
    live: 'https://shubhanbora.github.io/retro-snake-ai/',
    repo: 'https://github.com/shubhanbora/retro-snake-ai',
    cover: '#5b21b6', accent: '#c4b5fd', symbol: 'fa-robot',
  },
]

export default function Projects() {
  const [active, setActive]         = useState(0)
  const [showDetail, setShowDetail] = useState(true)

  const p      = projects[active]
  const select = (i) => { setActive(i); setShowDetail(true) }
  const prev   = () => select((active - 1 + projects.length) % projects.length)
  const next   = () => select((active + 1) % projects.length)

  return (
    <section id="projects" className="section proj-section">
      <div className="container">
        <div className="section-header">
          <h2>My Projects</h2>
          <p>Websites and applications I've built</p>
        </div>
      </div>

      {/* ── Book shelf row ── */}
      <div className="proj-shelf-stage">

        {/* Left arrow */}
        <button className="proj-shelf-arrow proj-shelf-arrow--l" onClick={prev} aria-label="Previous">
          <i className="fas fa-chevron-left" />
        </button>

        {/* Books */}
        <div className="proj-books-row">
          {projects.map((pr, i) => {
            const off   = i - active
            const abs   = Math.abs(off)
            const sign  = Math.sign(off)
            const tx    = sign * abs * 10
            const ty    = i === active ? -10 : 0
            const roty  = sign * Math.min(abs * 12, 34)
            const scale = 1 - abs * 0.07
            return (
              <button
                key={pr.title}
                className={`proj-book ${i === active ? 'proj-book--active' : ''}`}
                style={{
                  '--cover': pr.cover, '--accent': pr.accent,
                  transform: `translate(${tx}px, ${ty}px) rotateY(${roty}deg) scale(${scale})`,
                  opacity: Math.max(1 - abs * 0.18, 0.45),
                  zIndex: abs === 0 ? 10 : 10 - abs,
                }}
                onClick={() => select(i)}
                aria-label={pr.title}
                aria-pressed={i === active}
              >
                <span className="book-ed">{pr.edition}</span>
                <div className="book-art">
                  <div className="book-art-circle" />
                  <div className="book-art-ring" />
                  <i className={`fas ${pr.symbol} book-art-icon`} />
                </div>
                <div className="book-footer">
                  <span className="book-title">{pr.title}</span>
                  <span className="book-sub">{pr.sub}</span>
                </div>
                <div className="book-spine" />
              </button>
            )
          })}
        </div>

        {/* Wooden shelf */}
        <div className="proj-shelf-board" />

        {/* Right arrow */}
        <button className="proj-shelf-arrow proj-shelf-arrow--r" onClick={next} aria-label="Next">
          <i className="fas fa-chevron-right" />
        </button>

      </div>

      {/* ── Detail panel ── */}
      {showDetail && (
        <div className="container">
          <div key={p.title} className="proj-detail-panel" style={{ borderColor: `${p.cover}44` }}>

            {/* Close */}
            <button className="proj-detail-close" onClick={() => setShowDetail(false)} aria-label="Close">
              <i className="fas fa-times" />
            </button>

            {/* LEFT: main screenshot (one correct image per project) */}
            <div className="proj-detail-left">
              <div className="proj-main-shot">
                {p.img ? (
                  <img
                    src={p.img}
                    alt={`${p.title} screenshot`}
                    width={p.imgW}
                    height={p.imgH}
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <div
                    className="proj-cover-fallback"
                    style={{ background: `linear-gradient(135deg, ${p.cover}, #04150a)` }}
                    aria-hidden="true"
                  >
                    <i className={`fas ${p.symbol}`} style={{ color: p.accent }} />
                    <span>{p.title}</span>
                  </div>
                )}
              </div>
            </div>

            {/* RIGHT: info */}
            <div className="proj-detail-right">

              <p className="proj-detail-ed" style={{ color: p.accent }}>
                {p.edition} — {p.sub.toUpperCase()}
              </p>
              <h3 className="proj-detail-title">{p.title}</h3>
              <p className="proj-detail-desc">{p.desc}</p>

              {/* Tags */}
              <div className="project-tech" style={{ marginBottom: '1.2rem' }}>
                {p.tags.map(t => (
                  <span key={t} className="tech-tag"
                    style={{ borderColor: `${p.accent}55`, color: p.accent }}>
                    {t}
                  </span>
                ))}
              </div>

              <div className="proj-features-links">
                {/* Key Features */}
                <div className="proj-features">
                  <p className="proj-feat-title" style={{ color: p.accent }}>
                    <i className="fas fa-check-circle" style={{ marginRight: '.4rem' }} />
                    Key Features
                  </p>
                  <ul>
                    {p.features.map(f => (
                      <li key={f}>
                        <i className="fas fa-check" style={{ color: p.accent, marginRight: '.5rem', fontSize: '.7rem' }} />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Links */}
                <div className="proj-links-col">
                  <p className="proj-feat-title" style={{ color: p.accent }}>
                    <i className="fas fa-link" style={{ marginRight: '.4rem' }} />
                    Links
                  </p>
                  <a href={p.live} target="_blank" rel="noreferrer"
                    className="proj-link-btn proj-link-btn--primary"
                    style={{ background: p.cover }}>
                    <i className="fas fa-external-link-alt" />
                    Live Demo
                  </a>
                  {p.repo && (
                    <a href={p.repo} target="_blank" rel="noreferrer"
                      className="proj-link-btn proj-link-btn--secondary">
                      <i className="fab fa-github" />
                      GitHub
                    </a>
                  )}
                </div>
              </div>

            </div>

          </div>

          {/* Dots */}
          <div className="proj-dots">
            {projects.map((pr, i) => (
              <button key={pr.title}
                className={`film-dot ${i === active ? 'film-dot--on' : ''}`}
                style={i === active ? { background: pr.accent } : {}}
                onClick={() => select(i)}
                aria-label={pr.title}
                aria-pressed={i === active}
              />
            ))}
          </div>
        </div>
      )}

    </section>
  )
}
