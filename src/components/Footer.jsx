import { FaWhatsapp, FaPhone, FaHeart, FaPaw } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[#050F09] border-t border-[#1B5E3B]/30 py-12">
      <div className="max-w-6xl mx-auto px-5">
        <div className="grid md:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-9 h-9 rounded-full bg-[#D4850A] flex items-center justify-center text-white font-black text-lg" style={{ fontFamily: 'var(--font-heading)' }}>
                C
              </div>
              <span className="font-black text-white text-lg" style={{ fontFamily: 'var(--font-heading)' }}>
                Canino House Panamá
              </span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              Peluquería canina profesional en Panamá. Tu mascota en las mejores manos — con amor, dedicación y años de experiencia.
            </p>
            <div className="flex items-center gap-2 mt-4 text-[#4AAF7A]">
              <FaPaw className="text-sm" />
              <span className="text-xs font-semibold">5.0 ★ en Google Reviews</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-black text-white text-sm uppercase tracking-widest mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
              Navegación
            </h4>
            <ul className="flex flex-col gap-2">
              {[
                { label: 'Inicio', href: '#inicio' },
                { label: 'Servicios', href: '#servicios' },
                { label: 'Nosotros', href: '#nosotros' },
                { label: 'Reseñas', href: '#resenas' },
                { label: 'Contacto', href: '#contacto' },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/50 hover:text-[#F0A830] text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-black text-white text-sm uppercase tracking-widest mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
              Contacto
            </h4>
            <div className="flex flex-col gap-3">
              <a
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[#25D366] hover:text-[#F0A830] text-sm transition-colors"
              >
                <FaWhatsapp />
                <span>+507 6470-5229 (WhatsApp)</span>
              </a>
              <a
                href="tel:64705229"
                className="flex items-center gap-2 text-white/50 hover:text-[#F0A830] text-sm transition-colors"
              >
                <FaPhone />
                <span>6470-5229</span>
              </a>
              <div className="mt-3 p-3 bg-[#1B5E3B]/20 rounded-xl">
                <p className="text-white/60 text-xs font-semibold mb-1">Miércoles</p>
                <p className="text-white/80 text-xs">8:00 a.m. – 8:00 p.m.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#1B5E3B]/20 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-white/30 text-xs">
            © {year} Canino House Panamá. Todos los derechos reservados.
          </p>
          <p className="text-white/30 text-xs flex items-center gap-1">
            Desarrollado con <FaHeart className="text-[#D4850A] text-xs" /> por{' '}
            <a
              href="https://axiomsais.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#4AAF7A] hover:text-[#F0A830] transition-colors"
            >
              Axiom Software &amp; AI Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
