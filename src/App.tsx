import { useEffect, useState, type FormEvent } from 'react';
import Sparkles from './Sparkles';
import Raccoon from './Raccoon';
import { config, sendQuote } from './config';
import { coreSkills, langs, otherSkills, projectTypes, reasons, skillName, t, type Lang, type Reason } from './content';

type Theme = 'light' | 'dark';

function useReveal(deps: unknown[]) {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal:not(.in)');
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))),
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

const whatsappUrl = (text: string) => `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(text)}`;

const Sun = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <circle cx="12" cy="12" r="4.5" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);
const Moon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
    <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
  </svg>
);
const MailIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <rect x="3" y="5" width="18" height="14" rx="3" />
    <path d="m4 7 8 6 8-6" />
  </svg>
);
const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden>
    <path d="M6.9 8.6H3.6V20h3.3V8.6ZM5.2 3.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM20.4 13.5c0-3.1-1.6-5.1-4.4-5.1-1.5 0-2.5.8-3 1.6V8.6H9.9V20h3.2v-6c0-1.5.6-2.7 2.1-2.7 1.4 0 1.9 1.1 1.9 2.7v6h3.3v-6.5Z" />
  </svg>
);
const CvIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" />
    <path d="M14 3v5h5" />
    <path d="M12 11v6M9.5 14.5 12 17l2.5-2.5" />
  </svg>
);
const ArrowIcon = () => (
  <svg className="flip" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
const DownloadIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
  </svg>
);
const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden>
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
  </svg>
);

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    const saved = localStorage.getItem('lang') as Lang | null;
    return saved && saved in t ? saved : 'fr';
  });
  const [theme, setTheme] = useState<Theme>(() => (document.documentElement.dataset.theme as Theme) || 'dark');
  const [reason, setReason] = useState<Reason>('freelance');
  const c = t[lang];
  useReveal([lang]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t[lang].title;
    localStorage.setItem('lang', lang);
  }, [lang]);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme((th) => (th === 'light' ? 'dark' : 'light'));
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showAllJobs, setShowAllJobs] = useState(false);
  const [pixelInView, setPixelInView] = useState(false);
  useEffect(() => {
    const els = document.querySelectorAll('.sleeper, .peeker, .raccoon.mini, .hero-art');
    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      setPixelInView(visible.size > 0);
    });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <div className="sky" aria-hidden>
        <span className="aurora a1" />
        <span className="aurora a2" />
      </div>

      <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <a href="#top" className="logo">
          Asma<span>✿</span>
        </a>
        <nav id="site-menu" className={`links ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(false)}>
          <a href="#about">{c.nav.about}</a>
          <a href="#work">{c.nav.work}</a>
          <a href="#projects">{c.nav.projects}</a>
          <a href="#skills">{c.nav.skills}</a>
          <a href="#services">{c.nav.services}</a>
          <a href="#contact">{c.nav.contact}</a>
        </nav>
        <div className="tools">
          <div className="lang" role="group" aria-label="Language">
            {langs.map((l) => (
              <button key={l.code} className={l.code === lang ? 'on' : ''} onClick={() => setLang(l.code)} aria-pressed={l.code === lang} title={l.name} lang={l.code}>
                {l.label}
              </button>
            ))}
          </div>
          <button className="icon-btn" onClick={toggleTheme} aria-label={theme === 'light' ? c.theme.dark : c.theme.light} title={theme === 'light' ? c.theme.dark : c.theme.light}>
            {theme === 'light' ? <Moon /> : <Sun />}
          </button>
          <button className="icon-btn burger" onClick={() => setMenuOpen((o) => !o)} aria-expanded={menuOpen} aria-controls="site-menu" aria-label={c.menu}>
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
              {menuOpen ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-text">
            <span className="pill available">
              <i /> {c.hero.available}
            </span>
            <p className="hello">
              {c.hero.hello} <span className="wave-hand">👋</span>
            </p>
            <h1>
              <span dir="ltr">
                <span className="first">{c.hero.name.split(' ')[0]}</span>{' '}
                <span className="last">{c.hero.name.split(' ').slice(1).join(' ')}</span>
              </span>
            </h1>
            <p className="role">{c.hero.role}</p>
            <p className="tagline">{c.hero.tagline}</p>
            <div className="ctas">
              <a className="btn primary" href="#projects">
                {c.hero.ctaProjects} <ArrowIcon />
              </a>
              <a className="btn soft" href={config.cv} download>
                {c.hero.ctaCv} <DownloadIcon />
              </a>
            </div>
            <ul className="stats">
              {c.stats.map((s) => (
                <li key={s.l}>
                  <b>{s.n}</b>
                  <span>{s.l}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="hero-art">
            <div className="bubble">{c.hero.bubble}</div>
            <div className="moon" />
            <div className="orbit" />
            <Raccoon className="big" />
            <span className="sticker st1">
              <span dir="ltr">☕ Java</span>
            </span>
            <span className="sticker st2">
              <span dir="ltr">⚛️ React</span>
            </span>
            <span className="sticker st3">
              <span dir="ltr">🌱 Spring Boot</span>
            </span>
            <span className="sticker st4">
              <span dir="ltr">📱 React Native</span>
            </span>
            <span className="sticker st5">
              <span dir="ltr">🟢 Node.js</span>
            </span>
            <span className="spark s1">✦</span>
            <span className="spark s2">✧</span>
            <span className="spark s3">✦</span>
          </div>
        </section>

        <section id="about" className="section sec-orchid">
          <SectionHead kicker={c.about.kicker} title={c.about.title} />
          <div className="about-grid">
            <div className="card lift c-orchid reveal about-text">
              <p>{c.about.p1}</p>
              <p>{c.about.p2}</p>
              <p>{c.about.p3}</p>
            </div>
            <div className="about-side">
              <div className="card lift c-aqua reveal">
                <h3>{c.about.edu}</h3>
                <ul className="edu">
                  {c.about.eduList.map((e) => (
                    <li key={e.y}>
                      <span className="chip mint">{e.y}</span>
                      {e.d}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="card lift c-blush reveal">
                <h3>{c.about.langs}</h3>
                <div className="tags">
                  {c.about.langList.map((l) => (
                    <span key={l} className="chip blush">
                      {l}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="work" className="section band sec-orchid">
          <SectionHead kicker={c.work.kicker} title={c.work.title} />
          <article className="card employer reveal">
            <header className="employer-head">
              <span className="employer-logo" aria-hidden>
                N
              </span>
              <div>
                <h3>{c.work.company}</h3>
                <p className="muted">
                  <bdi>{c.work.role}</bdi> · <bdi>{c.work.count}</bdi>
                </p>
              </div>
              <span className="employer-dates">{c.work.dates}</span>
            </header>
            <ol className="nested">
              {c.work.jobs.map((j, i) =>
                i < 3 || showAllJobs ? (
                  <li key={j.role + j.dates}>
                    <div className="nested-main">
                      <h4>{j.project ?? j.role}</h4>
                      <p className="muted">
                        <Mixed text={c.work.summaries[i]} lang={lang} />
                      </p>
                      {j.tech.length > 0 && (
                        <p className="nested-tech" dir="ltr">
                          {j.tech.join(' · ')}
                        </p>
                      )}
                    </div>
                    <span className="nested-dates">{j.dates}</span>
                  </li>
                ) : null,
              )}
            </ol>
            {c.work.jobs.length > 3 && (
              <button className="more" onClick={() => setShowAllJobs((v) => !v)} aria-expanded={showAllJobs}>
                <svg className={showAllJobs ? 'up' : ''} viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="m6 9 6 6 6-6" />
                </svg>
                {showAllJobs ? c.work.less : c.work.more.replace('{n}', String(c.work.jobs.length - 3))}
              </button>
            )}
          </article>
        </section>

        <section id="projects" className="section sec-aqua">
          <SectionHead kicker={c.projects.kicker} title={c.projects.title} />
          <div className="projects">
            {c.projects.list.map((p, i) => (
              <article key={p.id} className={`card lift project reveal ${i === 0 ? 'featured c-blush' : i === 1 ? 'c-orchid' : 'c-aqua'}`}>
                {i === 0 && (
                  <>
                    <div className="peeker" aria-hidden>
                      <Raccoon item="none" />
                    </div>
                    <div className="paws" aria-hidden>
                      <i />
                      <i />
                    </div>
                  </>
                )}
                <div className={`shot shot-${p.id}`}>{p.image ? <img src={p.image} alt={p.name} loading="lazy" /> : <CodeArt />}</div>
                <div className="project-body">
                  <div className="chips">
                    <span className="chip orchid">{p.tag}</span>
                    {p.status && <span className="chip status">{p.status}</span>}
                  </div>
                  <h3>{p.name}</h3>
                  <p className="project-title">{p.title}</p>
                  <p className="muted">{p.description}</p>
                  <ul className="checks">
                    {p.points.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                  <Tags items={p.tech} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="section band sec-mint">
          <div className="sleeper" aria-hidden>
            <Raccoon item="none" sleeping />
            <span className="zzz">
              <i>z</i>
              <i>z</i>
              <i>z</i>
            </span>
          </div>
          <SectionHead kicker={c.skills.kicker} title={c.skills.title} />
          <p className="sub-label reveal">{c.skills.core}</p>
          <div className="core-skills">
            {coreSkills.map((k) => (
              <div key={k.id} className="card lift core reveal">
                <span className="core-icon" aria-hidden>
                  <SkillIcon id={k.id} />
                </span>
                <h3 dir="ltr">{k.name}</h3>
                <p className="muted">
                  {c.skills.usedOn} <span dir="ltr">{k.proof}</span>
                </p>
              </div>
            ))}
          </div>
          <p className="sub-label reveal">{c.skills.also}</p>
          <div className="reveal">
            <Tags items={otherSkills.map((x) => skillName(lang, x))} />
          </div>
        </section>

        <section id="services" className="section sec-blush">
          <SectionHead kicker={c.services.kicker} title={c.services.title} />
          <p className="section-intro reveal">{c.services.intro}</p>
          <div className="services">
            {c.services.list
              .filter((sv) => sv.id === 'webapp')
              .map((sv) => (
                <article key={sv.id} className="card service featured-service reveal">
                  <span className="chip blush">{c.services.featured}</span>
                  <span className="sv-icon" aria-hidden>
                    <ServiceIcon id={sv.id} />
                  </span>
                  <h3>{sv.title}</h3>
                  <p className="muted">{sv.desc}</p>
                  <ul className="checks">
                    {sv.points.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                  {sv.example && (
                    <p className="sv-example">
                      <Mixed text={sv.example} lang={lang} />
                    </p>
                  )}
                  <a className="btn primary" href="#contact" onClick={() => setReason('freelance')}>
                    {c.services.cta} <ArrowIcon />
                  </a>
                </article>
              ))}
            <div className="service-rows">
              {c.services.list
                .filter((sv) => sv.id !== 'webapp')
                .map((sv) => (
                  <article key={sv.id} className={`card lift service-row reveal sv-${sv.id}`}>
                    <span className="sv-icon" aria-hidden>
                      <ServiceIcon id={sv.id} />
                    </span>
                    <div>
                      <h3>{sv.title}</h3>
                      <p className="muted">{sv.desc}</p>
                      {sv.example && (
                    <p className="sv-example">
                      <Mixed text={sv.example} lang={lang} />
                    </p>
                  )}
                    </div>
                  </article>
                ))}
            </div>
          </div>
          <div className="steps reveal">
            <h3>{c.services.stepsTitle}</h3>
            <ol>
              {c.services.steps.map((st, i) => (
                <li key={st.t}>
                  <span className={`step-n ${i === c.services.steps.length - 1 ? 'last' : ''}`}>{i === c.services.steps.length - 1 ? '✓' : i + 1}</span>
                  <b>{st.t}</b>
                  <span className="muted">{st.d}</span>
                </li>
              ))}
            </ol>
            <div className="ctas center">
              <a className="btn whatsapp" href={whatsappUrl(c.contact.whatsappText)} target="_blank" rel="noreferrer">
                <WhatsAppIcon /> {c.services.whatsapp}
              </a>
            </div>
          </div>
        </section>

        <section id="contact" className="section band sec-aqua">
          <SectionHead kicker={c.contact.kicker} title={c.contact.title} />
          <div className="contact-grid">
            <ContactForm lang={lang} reason={reason} setReason={setReason} />
            <div className="card c-aqua reveal contact-side">
              <p>{c.contact.intro}</p>
              <p className="muted small">{c.contact.or}</p>
              <a className="link-row" href={`mailto:${config.email}`}>
                <span className="ico">
                  <MailIcon />
                </span>{' '}
                <span dir="ltr">{config.email}</span>
              </a>
              <a className="link-row" href={whatsappUrl(c.contact.whatsappText)} target="_blank" rel="noreferrer">
                <span className="ico wa">
                  <WhatsAppIcon />
                </span>{' '}
                {c.contact.whatsapp}
              </a>
              <a className="link-row" href={config.linkedin} target="_blank" rel="noreferrer">
                <span className="ico li">
                  <LinkedInIcon />
                </span>{' '}
                <span dir="ltr">linkedin.com/in/asma-mostare</span>
              </a>
              <a className="link-row" href={config.cv} download>
                <span className="ico cv">
                  <CvIcon />
                </span>{' '}
                {c.contact.cv}
              </a>
              <Raccoon className="mini" item="letter" />
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>
          © {new Date().getFullYear()} Asma Mostare · {c.footer}
        </span>
      </footer>

      <Sparkles />

      <button className={`peek ${scrolled && !pixelInView ? 'show' : ''}`} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label={c.top}>
        <span className="peek-bubble">{c.top} ↑</span>
        <Raccoon className="peek-rc" item="none" />
      </button>
    </>
  );
}

function ServiceIcon({ id }: { id: 'site' | 'webapp' | 'mobile' | 'desktop' | 'care' }) {
  const common = { viewBox: '0 0 24 24', width: 24, height: 24, fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  switch (id) {
    case 'site':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3Z" />
        </svg>
      );
    case 'webapp':
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="16" rx="2.5" />
          <path d="M3 8.5h18M6 6.3h.01M8.5 6.3h.01" />
          <path d="M7 12h4v5H7zM14 12h3M14 15h3" />
        </svg>
      );
    case 'mobile':
      return (
        <svg {...common}>
          <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
          <path d="M10.5 18.5h3" />
        </svg>
      );
    case 'desktop':
      return (
        <svg {...common}>
          <rect x="2.5" y="4" width="19" height="12.5" rx="2" />
          <path d="M8.5 20.5h7M12 16.5v4" />
        </svg>
      );
    case 'care':
      return (
        <svg {...common}>
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z" />
        </svg>
      );
  }
}

function SkillIcon({ id }: { id: 'java' | 'react' | 'rn' | 'ts' }) {
  const common = { viewBox: '0 0 24 24', width: 26, height: 26, fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  switch (id) {
    case 'java':
      return (
        <svg {...common}>
          <path d="M4 11h13v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-3Z" />
          <path d="M17 12h1.5a2.5 2.5 0 0 1 0 5H16M8 3c-.8 1 .8 2 0 3M12 3c-.8 1 .8 2 0 3" />
        </svg>
      );
    case 'react':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="1.6" />
          <ellipse cx="12" cy="12" rx="10" ry="4" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'rn':
      return (
        <svg {...common}>
          <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
          <path d="M10.5 18.5h3" />
        </svg>
      );
    case 'ts':
      return (
        <svg {...common}>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M7 11h5M9.5 11v6M17 11.5c-.4-.4-1-.6-1.6-.6-1 0-1.6.6-1.6 1.3 0 1.8 3.4 1.1 3.4 3.1 0 .8-.7 1.5-1.8 1.5-.7 0-1.4-.3-1.8-.8" />
        </svg>
      );
  }
}

/** In Arabic, wraps Latin runs (names like "Coding Hub") in <bdi> so mixed text keeps its order. */
function Mixed({ text, lang }: { text: string; lang: Lang }) {
  if (lang !== 'ar') return <>{text}</>;
  const parts = text.split(/([A-Za-z0-9][A-Za-z0-9 .\/&+-]*[A-Za-z0-9]|[A-Za-z])/g);
  return <>{parts.map((p, i) => (i % 2 ? <bdi key={i}>{p}</bdi> : p))}</>;
}

function Tags({ items }: { items: readonly string[] }) {
  return (
    <div className="tags" dir="ltr">
      {items.map((x) => (
        <span key={x} className="tag">
          {x}
        </span>
      ))}
    </div>
  );
}

function SectionHead({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="section-head reveal">
      <span className="kicker">✦ {kicker}</span>
      <h2>
        {title}
        <svg className="squiggle" viewBox="0 0 200 14" preserveAspectRatio="none" aria-hidden>
          <path d="M2 8 Q 14 1 26 8 T 50 8 T 74 8 T 98 8 T 122 8 T 146 8 T 170 8 T 198 8" />
        </svg>
      </h2>
    </div>
  );
}

function CodeArt() {
  return (
    <div className="code-art" aria-hidden dir="ltr">
      <div className="win">
        <i />
        <i />
        <i />
      </div>
      <pre>
        <span className="k">@GetMapping</span>(<span className="s">"/exam/{'{id}'}"</span>){'\n'}
        <span className="k">public</span> Exam start(Long id) {'{'}
        {'\n'}  timer.start();{'\n'}  autosave.on();{'\n'}  <span className="k">return</span> exam;{'\n'}
        {'}'}
      </pre>
    </div>
  );
}

function ContactForm({ lang, reason, setReason }: { lang: Lang; reason: Reason; setReason: (r: Reason) => void }) {
  const c = t[lang].contact;
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error' | 'mail'>('idle');
  const freelance = reason === 'freelance';
  // Validation messages in the page's language, not the browser's.
  const check = {
    onInvalid: (e: FormEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const el = e.currentTarget;
      el.setCustomValidity(el.validity.valueMissing ? c.required : el.validity.typeMismatch ? c.badEmail : '');
    },
    onInput: (e: FormEvent<HTMLInputElement | HTMLTextAreaElement>) => e.currentTarget.setCustomValidity(''),
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const get = (k: string) => String(f.get(k) || '').trim();
    const typeKey = get('type') as (typeof projectTypes)[number] | '';
    const data = {
      reason: c.reasons[reason],
      name: get('name'),
      email: get('email'),
      phone: get('phone'),
      type: freelance && typeKey ? c.types[typeKey] : '',
      budget: freelance ? get('budget') : '',
      timeline: freelance ? get('timeline') : '',
      message: get('message'),
      lang,
      website: get('website'),
    };

    if (!config.quoteEndpoint) {
      setState('mail');
      const lines = [data.message, '', data.name, data.email, data.phone, data.type, data.budget, data.timeline].filter(Boolean);
      window.location.href = `mailto:${config.email}?subject=${encodeURIComponent(`Portfolio · ${data.reason} · ${data.name}`)}&body=${encodeURIComponent(lines.join('\n'))}`;
      return;
    }
    setState('sending');
    try {
      await sendQuote(data);
      setState('sent');
      form.reset();
    } catch {
      setState('error');
    }
  }

  return (
    <form className="card c-orchid reveal form" onSubmit={onSubmit}>
      <fieldset className="reasons">
        <legend>{c.reason}</legend>
        <div className="pills">
          {reasons.map((r) => (
            <label key={r} className={`pill-radio ${reason === r ? 'on' : ''}`}>
              <input type="radio" name="reason" value={r} checked={reason === r} onChange={() => setReason(r)} />
              {c.reasons[r]}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="row">
        <label>
          <span>{c.name}</span>
          <input name="name" required maxLength={100} autoComplete="name" {...check} />
        </label>
        <label>
          <span>{c.email}</span>
          <input name="email" type="email" required maxLength={200} autoComplete="email" dir="ltr" {...check} />
        </label>
      </div>
      <label>
        <span>
          {c.phone} <em>({c.optional})</em>
        </span>
        <input name="phone" type="tel" maxLength={40} autoComplete="tel" dir="ltr" />
      </label>

      {freelance && (
        <div className="row three">
          <label>
            <span>{c.type}</span>
            <select name="type" defaultValue="">
              <option value="">{c.choose}</option>
              {projectTypes.map((k) => (
                <option key={k} value={k}>
                  {c.types[k]}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>{c.budget}</span>
            <select name="budget" defaultValue="">
              <option value="">{c.choose}</option>
              {c.budgets.map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>
          </label>
          <label>
            <span>{c.timeline}</span>
            <select name="timeline" defaultValue="">
              <option value="">{c.choose}</option>
              {c.timelines.map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>
          </label>
        </div>
      )}

      <label>
        <span>{c.message}</span>
        <textarea name="message" required rows={5} maxLength={3000} placeholder={freelance ? c.messageHint : ''} {...check} />
      </label>

      {/* Honeypot for bots: hidden from people and screen readers. */}
      <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden />

      <button className="btn primary" disabled={state === 'sending'}>
        {state === 'sending' ? c.sending : c.send}
      </button>
      <p className="form-status" role="status">
        {state === 'sent' && c.sent}
        {state === 'error' && c.error}
        {state === 'mail' && c.mailFallback}
      </p>
    </form>
  );
}
