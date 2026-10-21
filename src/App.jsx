import { useMemo, useState } from 'react';
import frontendProjects from './data/frontend.json';
import testingProjects from './data/testing.json';
import experience from './data/experience.json';
import './styles/Portfolio.css';
import logo from '/assets/logo-uno.png';

const monthNames = [
  'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
  'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
];

function getProjectDate(description) {
  const years = description.match(/20\d{2}/g) ?? [];
  const year = Number(years.at(-1) ?? 0);
  const months = [...description.matchAll(new RegExp(`\\b(${monthNames.join('|')})\\b`, 'gi'))];
  const month = months.length
    ? monthNames.indexOf(months.at(-1)[1].toLowerCase()) + 1
    : 0;

  return { year, month };
}

function BrandLogo() {
  return <img src={logo} alt="Logo de Carolina Pena" className="brand__mark" />;
}

function normalizeProjects(source, category, getImage, getImageAlt) {
  return source.map((project, index) => ({
    ...project,
    category,
    image: getImage(project),
    imageAlt: getImageAlt(project),
    featured: project.descripcion.includes('MEJOR PROYECTO'),
    originalOrder: index,
  }));
}

function matchesProjectFilter(project, filterId) {
  if (filterId === 'all') return true;
  if (filterId === 'featured') return project.featured;
  return project.category.toLowerCase() === filterId;
}

function renderProjectCard(project, key) {
  const description = project.descripcion.replace(/MEJOR PROYECTO🥇?/g, '').trim();
  const { year, month } = getProjectDate(project.descripcion);
  const dateLabel = month ? `${monthNames[month - 1]} ${year}` : year || '';

  return (
    <article className={`project-card${project.featured ? ' project-card--featured' : ''}`} key={key}>
      <div className={`project-card__image-wrap${project.category === 'QA' ? ' project-card__image-wrap--qa' : ''}`}>
        {project.category === 'QA' ? (
          <div className="qa-evidence">
            <figure>
              <img src={`/${project.imagenUno.replace(/^\/+/, '')}`} alt={`Casos de prueba de ${project.nombre}`} loading="lazy" />
              <figcaption>Casos de prueba</figcaption>
            </figure>
            <figure>
              <img src={`/${project.imagenDos.replace(/^\/+/, '')}`} alt={`Defectos reportados en ${project.nombre}`} loading="lazy" />
              <figcaption>Defectos e issues</figcaption>
            </figure>
          </div>
        ) : (
          <img
            className="project-card__image"
            src={`/${project.image.replace(/^\/+/, '')}`}
            alt={project.imageAlt}
            loading="lazy"
          />
        )}
        <span className="project-card__category">{project.category}</span>
        {project.featured && <span className="project-card__featured">Destacado</span>}
      </div>
      <div className="project-card__body">
        <div className="project-card__heading">
          <h3>{project.nombre}</h3>
          {dateLabel && <span className="project-card__date">{dateLabel}</span>}
        </div>
        <p className="project-card__description">{description}</p>
        {project.tecnologias?.length > 0 && (
          <ul className="tag-list" aria-label="Tecnologías">
            {project.tecnologias.map((technology) => (
              <li key={technology}>{technology.replace(/\.$/, '')}</li>
            ))}
          </ul>
        )}
        <div className="project-card__links">
          {project.web && (
            <a href={project.web} target="_blank" rel="noreferrer noopener">
              {project.category === 'QA' ? 'Ver web probada' : 'Ver proyecto'}
            </a>
          )}
          {project.especificaciones && (
            <a href={project.especificaciones.startsWith('http') ? project.especificaciones : `https://${project.especificaciones}`} target="_blank" rel="noreferrer noopener">
              Ver especificaciones
            </a>
          )}
          {project.repositorio && (
            <a href={project.repositorio} target="_blank" rel="noreferrer noopener">
              Repositorio
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

const skillGroups = [
  {
    number: '01',
    title: 'Frontend & Web',
    skills: ['JavaScript', 'React.js', 'Astro', 'HTML', 'CSS', 'Sass/SCSS', 'Bootstrap', 'Firebase', 'Firestore', 'REST APIs'],
  },
  {
    number: '02',
    title: 'QA & Testing',
    skills: ['QA manual', 'API testing · Postman', 'Pruebas funcionales', 'Regresión', 'Smoke', 'Mobile & game testing', 'Casos de prueba', 'Reportes de bugs', 'Lighthouse'],
  },
  {
    number: '03',
    title: 'Herramientas & Agilidad',
    skills: ['Git/GitHub', 'Jira', 'Azure DevOps', 'Trello', 'Mantis BugTracker', 'TestLink', 'Scrum', 'Netlify', 'Copilot', 'ChatGPT', 'Gemini'],
  },
];

const filters = [
  { id: 'all', label: 'Todos' },
  { id: 'featured', label: 'Destacados' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'qa', label: 'QA' },
];

function App() {
  const [activeFilter, setActiveFilter] = useState('all');
  const projects = useMemo(() => [
    ...normalizeProjects(
      frontendProjects,
      'Frontend',
      (project) => project.imagen,
      (project) => `Captura del proyecto ${project.nombre}`,
    ),
    ...normalizeProjects(
      testingProjects,
      'QA',
      (project) => project.imagenUno,
      (project) => `Evidencia de testing del proyecto ${project.nombre}`,
    ),
  ].sort((a, b) => {
    const dateA = getProjectDate(a.descripcion);
    const dateB = getProjectDate(b.descripcion);
    return (dateB.year - dateA.year)
      || (dateB.month - dateA.month)
      || (b.originalOrder - a.originalOrder);
  }), []);

  const visibleProjects = projects.filter((project) => matchesProjectFilter(project, activeFilter));

  return (
    <div>
      <header className="site-header">
        <a className="brand" href="#inicio">
          <BrandLogo />
        </a>
        <nav className="main-nav" aria-label="Navegación principal">
          <a href="#perfil">Perfil</a>
          <a href="#experiencia">Experiencia</a>
          <a href="#proyectos">Proyectos</a>
          <a href="#contacto">Contacto</a>
        </nav>
        <a className="header-contact" href="mailto:caropena000@gmail.com">Hablemos</a>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero__content">
            <p className="eyebrow"><span className="availability-dot" /> Portfolio Frontend & QA · Pilar, Buenos Aires, Argentina</p>
            <h1>Construyo experiencias digitales <span>con calidad en cada detalle.</span></h1>
            <p className="hero__intro">
              Soy Carolina Alejandra Pena Astigarraga, Desarrolladora Frontend y QA Tester. Mis habilidades se convierten en un complemento ideal que me permite garantizar la calidad y el correcto funcionamiento de las aplicaciones y webs que desarrollo. Si buscas alguien con atención al detalle, habilidades técnicas, leal, compañera y con gran compromiso con la excelencia, estaré encantada de colaborar contigo en proyectos y/o cualquier puesto en el que necesites mi presencia.
            </p>
            <div className="hero__actions">
              <a className="button button--primary" href="#proyectos">Explorar proyectos</a>
              <a className="button button--outline" href="/assets/CarolinaAlejandraPenaAstigarraga-Frontend-QA-CV.pdf" download>Descargar CV <span aria-hidden="true">↓</span></a>
            </div>
            <div className="hero__socials">
              <a href="https://github.com/caropenaIt" target="_blank" rel="noreferrer noopener">GitHub</a>
              <a href="https://www.linkedin.com/in/carolina-pena-astigarraga/" target="_blank" rel="noreferrer noopener">LinkedIn</a>
            </div>
          </div>
          <div className="hero__portrait">
            <div className="portrait-frame">
              <img src="/assets/mi-foto-cv.png" alt="Carolina Alejandra Pena Astigarraga" />
            </div>
            <span className="portrait-note">Frontend <span>+</span> Quality Assurance</span>
            <span className="hero__orbit hero__orbit--one" aria-hidden="true">{"</>"}</span>
            <span className="hero__orbit hero__orbit--two" aria-hidden="true">QA</span>
          </div>
        </section>

        <section className="section profile-section" id="perfil">
          <div className="section-heading">
            <p className="eyebrow">Sobre mí</p>
            <h2>Dos perspectivas.<br /><span>Un producto mejor.</span></h2>
          </div>
          <div className="profile-copy">
            <p>
              Me apasiona crear productos digitales útiles, claros y confiables. Mi experiencia en desarrollo Frontend y QA me permite pensar tanto en cómo se construye una interfaz como en cómo se comporta para las personas que la usan.
            </p>
            <p>
              Desde interfaces en React y Astro hasta pruebas funcionales y de API, aporto atención al detalle, colaboración y compromiso con la calidad en cada etapa.
            </p>
            <a className="text-link" href="#contacto">Hablemos/Estemos en contacto</a>
          </div>
        </section>

        <section className="skills-section" aria-labelledby="skills-title">
          <div className="skills-intro">
            <p className="eyebrow">Mi toolkit</p>
            <h2 id="skills-title">Habilidades que<br />se complementan.</h2>
            <p>Tecnologías, métodos y herramientas que utilizo para crear y validar experiencias web.</p>
          </div>
          <div className="skills-grid">
            {skillGroups.map((group) => (
              <article className="skill-card" key={group.number}>
                <span className="skill-card__number">{group.number}</span>
                <h3>{group.title}</h3>
                <ul className="tag-list">
                  {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="section experience-section" id="experiencia">
          <div className="section-heading">
            <p className="eyebrow">Experiencia profesional</p>
            <h2>Aprendizaje en<br /><span>cada proyecto.</span></h2>
          </div>
          <div className="timeline">
            {experience.map((item, index) => (
              <article className="timeline-item" key={`${item.company}-${item.period}`}>
                <span className="timeline-item__index">0{index + 1}</span>
                <div className="timeline-item__main">
                  <p className="timeline-item__company">{item.company}</p>
                  <h3>{item.role}</h3>
                  {item.detail && <p className="timeline-item__detail">{item.detail}</p>}
                </div>
                <span className="timeline-item__period">{item.period}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="projects-section" id="proyectos">
          <div className="projects-heading">
            <div>
              <p className="eyebrow">Mis proyectos Frontend & QA</p>
              <h2>Proyectos con<br /><span>propósito y evolución.</span></h2>
            </div>
            <p className="projects-heading__aside">De mis primeros sitios web a productos y experiencias que integran desarrollo, colaboración y calidad.(Ordenados de más a menos reciente). Los proyectos destacados son a criterio personal por la complejidad técnica y la creatividad implementadas en cada uno.</p>
          </div>

          <div className="project-filters" role="group" aria-label="Filtrar proyectos">
            {filters.map((filter) => {
              const count = projects.filter((project) => matchesProjectFilter(project, filter.id)).length;

              return (
                <button
                  className={`filter-button${activeFilter === filter.id ? ' filter-button--active' : ''}`}
                  type="button"
                  key={filter.id}
                  aria-pressed={activeFilter === filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                >
                  {filter.label}<span>{count}</span>
                </button>
              );
            })}
          </div>

          {visibleProjects.length > 0 ? (
            <div className="project-grid">
              {visibleProjects.map((project) => renderProjectCard(project, `${project.category}-${project.id}`))}
            </div>
          ) : (
            <p className="empty-projects">No hay proyectos en esta categoría todavía.</p>
          )}
        </section>

        <section className="contact-section" id="contacto">
          <div>
            <p className="eyebrow">Contacto</p>
            <h2>¿Creamos algo<br /><span>que valga la pena?</span></h2>
            <p className="contact-section__intro">Estoy abierta a conversar sobre oportunidades, colaboraciones y nuevos desafíos.</p>
          </div>
          <div className="contact-links">
            <a href="mailto:caropena000@gmail.com">Email</a>
            <a href="https://www.linkedin.com/in/carolina-pena-astigarraga/" target="_blank" rel="noreferrer noopener">LinkedIn</a>
            <a href="https://github.com/caropenaIt" target="_blank" rel="noreferrer noopener">GitHub</a>
            <a href="https://wa.me/5491144928350" target="_blank" rel="noreferrer noopener">WhatsApp</a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a href="#inicio">
          <BrandLogo />
        </a>
        <p>Diseñado y desarrollado por y para Carolina Pena. Todos los derechos reservados 2026-2027</p>
        <a href="#inicio">Volver arriba</a>
      </footer>
    </div>
  );
}

export default App;
