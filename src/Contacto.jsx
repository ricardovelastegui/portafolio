import { useState, useRef, useEffect } from 'react'
import { Mail, Copy, Check, MessageCircle, ArrowUpRight } from 'lucide-react'
import './Contacto.css'

const email = 'ricanvel@espol.edu.ec'
const links = [
  ['LinkedIn', 'https://www.linkedin.com/in/ricardovelastegui', 'in'],
  ['GitHub', 'https://github.com/ricardovelastegui', '</>'],
  ['WhatsApp', 'https://wa.me/593981528417', null],
]

export default function Contacto() {
  const [status, setStatus] = useState('')
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setStatus('Correo copiado')
    } catch {
      setStatus('Selecciona el correo para copiarlo manualmente.')
    }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setStatus(''), 3000)
  }

  return (
    <section id="contacto" className="contact rv-contact" aria-labelledby="contact-title">
      <h2 id="contact-title">Contacto</h2>
      <p>¿Tienes un proyecto de análisis de datos o una oportunidad laboral? Escríbeme.</p>
      <div className="rv-email">
        <a href={'mailto:' + email}><Mail size={21} aria-hidden="true"/>{email}</a>
        <button type="button" className="soft-button" onClick={copyEmail}
          title="Copiar correo" aria-label="Copiar correo">
          {status === 'Correo copiado' ? <Check size={18}/> : <Copy size={18}/>}
        </button>
      </div>
      <div className="rv-feedback" role="status">{status}</div>
      <div className="rv-links">
        {links.map(([name, url, symbol]) => (
          <a key={name} href={url} target="_blank" rel="noopener noreferrer" className="soft-button">
            <strong aria-hidden="true">{symbol || <MessageCircle size={20}/>}</strong>
            {name}<ArrowUpRight size={16} aria-hidden="true"/>
          </a>
        ))}
      </div>
    </section>
  )
}
