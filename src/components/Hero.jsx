import { motion } from 'framer-motion'
import { FaWhatsapp, FaStar, FaArrowDown } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-[100dvh] flex items-center overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('${siteConfig.images.hero}')` }}
      />
      {/* Deep green gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0A2818]/92 via-[#0A2818]/80 to-[#1B5E3B]/70" />
      {/* Decorative circle accent */}
      <div className="absolute top-1/4 right-0 w-[600px] h-[600px] rounded-full bg-[#D4850A]/8 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-[#2E8B57]/10 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-5 pt-24 pb-16 w-full">
        <div className="max-w-2xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-[#D4850A]/20 border border-[#D4850A]/40 text-[#F0A830] text-sm font-semibold px-4 py-1.5 rounded-full mb-6"
          >
            <FaStar className="text-[#F0A830]" />
            <span>Peluquería Canina — Panamá</span>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-black text-white leading-tight mb-4"
            style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2.4rem, 6vw, 4.2rem)' }}
          >
            Tu mascota en{' '}
            <span className="text-[#F0A830]">las mejores manos</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/75 text-lg leading-relaxed mb-8 max-w-xl"
          >
            Baño, corte y estética canina con amor genuino y dedicación profesional. Años de experiencia haciendo sonreír a mascotas y dueños en Panamá.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-3 mb-10"
          >
            <a
              href={`${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#D4850A] hover:bg-[#F0A830] text-white font-bold text-base px-7 py-3.5 rounded-full transition-all duration-200 shadow-lg shadow-[#D4850A]/30 hover:shadow-[#F0A830]/40 hover:scale-105"
            >
              <FaWhatsapp className="text-xl" />
              Reservar cita por WhatsApp
            </a>
            <a
              href="tel:64705229"
              className="flex items-center gap-2 border-2 border-white/30 hover:border-[#F0A830] text-white hover:text-[#F0A830] font-semibold text-base px-6 py-3.5 rounded-full transition-all duration-200"
            >
              Llamar: 6470-5229
            </a>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap gap-5"
          >
            {[
              { label: '5.0★ en Google', sub: '100% clientes felices' },
              { label: 'Años de experiencia', sub: 'Confianza probada' },
              { label: 'Trato personalizado', sub: 'Cada mascota importa' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#D4850A]" />
                <div>
                  <p className="text-white font-bold text-sm leading-tight">{item.label}</p>
                  <p className="text-white/50 text-xs">{item.sub}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#confianza"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40 hover:text-[#F0A830] transition-colors"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <FaArrowDown className="text-xl" />
        </motion.div>
      </motion.a>
    </section>
  )
}
