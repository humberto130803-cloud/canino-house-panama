import { motion } from 'framer-motion'
import { FaWhatsapp, FaPaw } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function CTA() {
  return (
    <section
      className="relative py-20 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('${siteConfig.images.cta}')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[#0A2818]/95 via-[#1B5E3B]/90 to-[#0A2818]/95" />

      {/* Decorative paws */}
      <div className="absolute top-8 right-10 opacity-10">
        <FaPaw className="text-[#F0A830] text-[8rem] rotate-12" />
      </div>
      <div className="absolute bottom-8 left-8 opacity-10">
        <FaPaw className="text-[#F0A830] text-[6rem] -rotate-12" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-5 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 bg-[#D4850A]/20 border border-[#D4850A]/40 text-[#F0A830] text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
            <FaPaw />
            <span>¡Tu mascota nos espera!</span>
          </div>

          <h2
            className="font-black text-white leading-tight mb-5"
            style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
          >
            Dale a tu perro el cuidado<br />
            <span className="text-[#F0A830]">que se merece</span>
          </h2>

          <p className="text-white/70 text-lg leading-relaxed mb-8 max-w-xl mx-auto">
            Escríbenos ahora por WhatsApp y reserva una cita. Atención rápida, confiable y llena de amor para tu mejor amigo.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-[#D4850A] hover:bg-[#F0A830] text-white font-black text-lg px-8 py-4 rounded-full transition-all duration-200 shadow-xl shadow-[#D4850A]/30 hover:shadow-[#F0A830]/40 hover:scale-105"
            >
              <FaWhatsapp className="text-2xl" />
              Reservar cita por WhatsApp
            </a>
            <a
              href="tel:64705229"
              className="flex items-center justify-center gap-2 border-2 border-white/30 hover:border-[#F0A830] text-white hover:text-[#F0A830] font-bold text-base px-7 py-4 rounded-full transition-all duration-200"
            >
              📞 6470-5229
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
