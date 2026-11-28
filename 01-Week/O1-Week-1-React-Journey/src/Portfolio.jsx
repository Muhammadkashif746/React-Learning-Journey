// EDIT THIS DATA with your own details. Keep only claims that are true.
const ME = {
  name: 'Muhammad Kashif',
  role: 'Frontend developer (React) and CS student',
  intro: 'I build clean, responsive web interfaces.',
  email: 'thedevkashif04@gmail.com',
  github: 'https://github.com/Muhammadkashif746',
  linkedin: 'https://www.linkedin.com/in/mkashifmunir444/',
}

const SKILLS = ['HTML', 'CSS', 'JavaScript', 'React']

// Add a "live" or "code" URL to show that link. Leave it empty to hide it.
const PROJECTS = [
  { title: 'React Journey', text: 'Practice app covering React basics and hooks with live demos.', tags: ['React', 'Vite'], live: '', code: '' },
  { title: 'EstateFlow', text: 'Real estate agency website demo with PKR pricing.', tags: ['HTML', 'Tailwind', 'JavaScript'], live: '', code: '' },
  { title: 'Car Showroom Gallery', text: 'Image gallery website for a car showroom.', tags: ['HTML', 'CSS', 'JavaScript'], live: '', code: '' },
]

function ExternalLink({ href, children, ...props }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" {...props}>
      {children}
    </a>
  )
}

function Project({ title, text, tags, live, code }) {
  return (
    <li className="pf-project">
      <h3>{title}</h3>
      <div>
        <p>{text}</p>
        <ul className="pf-tags" aria-label="Technologies">
          {tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
        {(live || code) && (
          <div className="pf-links">
            {live && <ExternalLink href={live}>View live site</ExternalLink>}
            {code && <ExternalLink href={code}>View code</ExternalLink>}
          </div>
        )}
      </div>
    </li>
  )
}

export default function Portfolio() {
  return (
    <div className="portfolio">
      <header className="pf-hero">
        <h1>{ME.name}</h1>
        <p className="pf-role">{ME.role}</p>
        <p className="pf-intro">{ME.intro}</p>
        <div className="pf-actions">
          <a className="pf-button" href={`mailto:${ME.email}`}>Email me</a>
          <ExternalLink className="pf-button pf-button-outline" href={ME.github}>View GitHub</ExternalLink>
        </div>
      </header>

      <section className="pf-section">
        <h2>Projects</h2>
        <ul className="pf-projects">
          {PROJECTS.map((project) => <Project key={project.title} {...project} />)}
        </ul>
      </section>

      <section className="pf-section">
        <h2>Skills</h2>
        <ul className="pf-skills">
          {SKILLS.map((skill) => <li key={skill}>{skill}</li>)}
        </ul>
      </section>

      <footer className="pf-footer">
        <h2>Get in touch</h2>
        <div className="pf-links">
          <a href={`mailto:${ME.email}`}>{ME.email}</a>
          <ExternalLink href={ME.linkedin}>LinkedIn</ExternalLink>
          <ExternalLink href={ME.github}>GitHub</ExternalLink>
        </div>
      </footer>
    </div>
  )
}
