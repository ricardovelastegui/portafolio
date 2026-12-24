import { useLayoutEffect, useState, useRef } from 'react'
import { ArrowDown, ArrowUpRight, Download, Image, BarChart3, Sun, Moon, X, Maximize2, Minimize2 } from 'lucide-react'
import './App.css'
import Contacto from './Contacto'

const projects = [
  {
    id: 1,
    title: 'Análisis de debilidades del Chelsea FC (Premier League 2024/25)',
    image: './projects/chelseadashboard.png',
    embedUrl: 'https://app.powerbi.com/view?r=eyJrIjoiOWI5OGM2ZWUtNzY1Yi00NjFlLTljYTUtZTBlMmViN2M5NTcwIiwidCI6ImI3YWY4Y2FmLTgzZDgtNDY0NC04NWFlLTMxN2M1NDUyMjNjMSIsImMiOjR9',
  },
  {
    id: 2,
    title: 'Green Metric Universities around the World',
    image: './projects/greenmetric.png',
    embedUrl: 'https://app.powerbi.com/view?r=eyJrIjoiNWU0ZjBiNmEtZmE3OC00ODViLTgyOTYtN2EwOGQ3MmM1YzIyIiwidCI6ImI3YWY4Y2FmLTgzZDgtNDY0NC04NWFlLTMxN2M1NDUyMjNjMSIsImMiOjR9',

  },
  {
    id: 3,
    title: 'Análisis estratégico de cartera bancaria (algunos datos censurados por confidencialidad)',
    image: './projects/dashbanck.jpeg',
    embedUrl: 'https://app.powerbi.com/view?r=eyJrIjoiNGUyZWExZWYtODA4OC00ZTI0LWE0YWItNzc0M2E5ZThiYWZlIiwidCI6ImI3YWY4Y2FmLTgzZDgtNDY0NC04NWFlLTMxN2M1NDUyMjNjMSIsImMiOjR9',
  }
]

const themeKey = 'rv-portfolio-theme'
const scheme = window.matchMedia('(prefers-color-scheme: dark)')

function readPreference() {
  try {
    const value = localStorage.getItem(themeKey)
    return ['light', 'dark'].includes(value) ? value : null
  } catch {
    return null
  }
}

function ThemeSwitch() {
  const [preference, setPreference] = useState(readPreference)
  const [systemDark, setSystemDark] = useState(() => scheme.matches)
  const dark = preference ? preference === 'dark' : systemDark

  useLayoutEffect(() => {
    const update = event => setSystemDark(event.matches)
    scheme.addEventListener('change', update)
    return () => scheme.removeEventListener('change', update)
  }, [])

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  }, [dark])

  function toggle() {
    const next = dark ? 'light' : 'dark'
    setPreference(next)
    try {
      localStorage.setItem(themeKey, next)
    } catch {
      // Si el navegador bloquea el almacenamiento, el cambio sigue activo en esta página.
    }
  }

  return (
    <button type="button" className="theme-switch" role="switch"
      aria-checked={dark} aria-label="Modo oscuro"
      title={dark ? 'Activar modo claro' : 'Activar modo oscuro'} onClick={toggle}>
      <span className="track" aria-hidden="true">
        <Sun size={17} strokeWidth={2.4} />
        <Moon size={16} fill="currentColor" />
      </span>
      <span className="knob" aria-hidden="true" />
    </button>
  )
}

function ReportViewer({ project, onDismiss }) {
  const modal = useRef(null)
  const panel = useRef(null)
  const [loading, setLoading] = useState(true)
  const [full, setFull] = useState(false)
  const [expanded, setExpanded] = useState(false)

  useLayoutEffect(() => {
    const dialog = modal.current
    const sync = () => setFull(document.fullscreenElement === panel.current)
    document.addEventListener('fullscreenchange', sync)
    dialog.showModal()
    return () => {
      document.removeEventListener('fullscreenchange', sync)
      dialog.close()
    }
  }, [])

  function closeViewer() {
    const dialog = modal.current
    if (!dialog.open) return
    dialog.close()
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) onDismiss()
    else window.setTimeout(onDismiss, 210)
  }

  async function toggleSize() {
    if (expanded) return setExpanded(false)
    try {
      if (full) await document.exitFullscreen()
      else await panel.current.requestFullscreen()
    } catch {
      setExpanded(!full)
    }
  }

  return (
    <dialog ref={modal} className={'report-modal' + (expanded ? ' expanded' : '')}
      aria-labelledby="report-title"
      onCancel={event => { event.preventDefault(); closeViewer() }}
      onClick={event => { if (event.target === event.currentTarget) closeViewer() }}>
      <div ref={panel} className="report-panel">
        <div className="report-tools">
          <h2 id="report-title">{project.title}</h2>
          <a href={project.embedUrl} target="_blank" rel="noopener noreferrer"
            aria-label="Abrir en otra pestaña" title="Abrir en otra pestaña"><ArrowUpRight /></a>
          <button type="button" onClick={toggleSize}
            aria-label={full || expanded ? 'Restaurar tamaño' : 'Pantalla completa'}
            title={full || expanded ? 'Restaurar tamaño' : 'Pantalla completa'}>
            {full || expanded ? <Minimize2 /> : <Maximize2 />}
          </button>
          <button type="button" onClick={closeViewer} aria-label="Cerrar informe" title="Cerrar informe"><X /></button>
        </div>
        <div className="report-body">
          {loading && <div className="report-loading" role="status">Cargando Power BI…</div>}
          <iframe title={project.title} src={project.embedUrl} allowFullScreen
            onLoad={() => setLoading(false)} />
        </div>
      </div>
    </dialog>
  )
}

function App() {
  const [active, setActive] = useState(null)
  return (
    <div className="portfolio">
      <header className="navbar">
        <a href="#inicio" className="logo">RV.</a>
        <nav>
          <a href="#inicio">Inicio</a>
          <a href="#proyectos">Proyectos</a>
          <a href="#sobre-mi">Sobre mí</a>
        </nav>
        <div className="nav-actions">
          <ThemeSwitch />
          <a href="#contacto" className="soft-button">
            Contacto <ArrowUpRight size={17} />
          </a>
        </div>
      </header>
      <main>
        <section id="inicio" className="hero">
          <span className="eyebrow">PORTAFOLIO PROFESIONAL</span>
          <h1>Ricardo Velastegui</h1>
          <p>Data Analyst · Business Intelligence</p>
          <div className="hero-actions">
            <a href="#proyectos" className="soft-button primary">
              Ver proyectos <ArrowDown size={19} />
            </a>
            <a
              className="soft-button"
              href="./cv.pdf"
              download="Ricardo-Velastegui-CV.pdf"
            >
              <Download size={19} /> Descargar CV
            </a>
          </div>
        </section>
        <section id="proyectos" className="projects">
          <div className="section-heading">
            <h2>Proyectos destacados</h2>
            <span>01 — {String(projects.length).padStart(2, '0')}</span>
          </div>
          <div className="project-grid">
            {projects.map(project => (
              <article className="project-card" key={project.id}>
                <div className="project-preview">
                  {project.image ? (
                    <img src={project.image} alt={project.title} />
                  ) : (
                    <>
                      <Image size={32} strokeWidth={1.3} />
                      <span>Captura pendiente</span>
                    </>
                  )}
                </div>
                <div className="project-info">
                  <div>
                    <h3>{project.title}</h3>
                    <span className="technology"><BarChart3 size={17} /> Power BI</span>
                  </div>
                  <button className="circle-button" aria-label={'Explorar ' + project.title}
                    type="button" aria-haspopup="dialog" onClick={() => setActive(project)}>
                    <ArrowUpRight size={22} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="sobre-mi" className="about">
  <h2>Sobre mí</h2>

  <p>
    Analista de datos enfocado en transformar información compleja
    en soluciones prácticas. Me interesa explorar el potencial de
    los datos en distintos sectores, identificar patrones y crear
    visualizaciones que faciliten la toma de decisiones y la
    optimización de procesos.
  </p>

  <p>
    Como presidente del Club de Inteligencia Artificial Politécnico
    (CIAP) de la ESPOL, lideré equipos multidisciplinarios y coordiné
    proyectos e iniciativas tecnológicas, fortaleciendo mis habilidades
    de liderazgo, comunicación y gestión de equipos.
  </p>
</section>

      <Contacto />
      </main>
      {active && <ReportViewer project={active} key={active.id} onDismiss={() => setActive(current => current === active ? null : current)} />}
      <footer>© {new Date().getFullYear()} Ricardo Velastegui</footer>
    </div>
  )
}

export default App
