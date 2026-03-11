import { motion } from 'framer-motion'
import { FaWhatsapp, FaPhone, FaClock } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function Location() {
  return (
    <section id="contacto" className="bg-[#FDFAF4] py-20">
      <div className="max-w-6xl mx-auto px-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="text-[#D4850A] font-bold text-sm uppercase tracking-widest mb-3 block">
            Contacto y horarios
          </span>
          <h2
            className="font-black text-[#1A2B22] leading-tight"
            style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.8rem, 4vw, 2.8rem)' }}
          >
            ¿Listo para reservar?
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {/* Contact card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-[#0A2818] rounded-3xl p-7 flex flex-col gap-5"
          >
            <h3 className="font-black text-white text-lg" style={{ fontFamily: 'var(--font-heading)' }}>
              Contáctanos
            </h3>

            <a
              href={`${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 bg-[#25D366]/15 border border-[#25D366]/30 rounded-2xl hover:bg-[#25D366]/25 transition-colors group"
            >
              <div className="w-11 h-11 bg-[#25D366] rounded-xl flex items-center justify-center flex-shrink-0">
                <FaWhatsapp className="text-white text-xl" />
              </div>
              <div>
                <p className="text-white font-bold text-sm group-hover:text-[#F0A830] transition-colors">WhatsApp</p>
                <p className="text-white/60 text-xs">+507 6470-5229</p>
                <p className="text-[#25D366] text-xs font-semibold mt-0.5">Reserva tu cita →</p>
              </div>
            </a>

            <a
              href="tel:64705229"
              className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-2xl hover:border-[#D4850A]/40 transition-colors group"
            >
              <div className="w-11 h-11 bg-[#D4850A] rounded-xl flex items-center justify-center flex-shrink-0">
                <FaPhone className="text-white text-base" />
              </div>
              <div>
                <p className="text-white font-bold text-sm group-hover:text-[#F0A830] transition-colors">Teléfono</p>
                <p className="text-white/60 text-xs">6470-5229</p>
              </div>
            </a>
          </motion.div>

          {/* Hours card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white rounded-3xl p-7 shadow-sm border border-[#1B5E3B]/10"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-[#F0F7F2] rounded-xl flex items-center justify-center">
                <FaClock className="text-[#1B5E3B] text-lg" />
              </div>
              <h3 className="font-black text-[#1A2B22] text-lg" style={{ fontFamily: 'var(--font-heading)' }}>
                Horarios
              </h3>
            </div>

            <table className="w-full">
              <tbody className="divide-y divide-[#1B5E3B]/10">
                {siteConfig.hours.map((item, i) => (
                  <tr key={i}>
                    <td className="py-3 text-[#3D5248] font-semibold text-sm">{item.day}</td>
                    <td className="py-3 text-[#1A2B22] font-bold text-sm text-right">{item.hours}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <p className="text-[#3D5248] text-xs mt-4 p-3 bg-[#F0F7F2] rounded-xl">
              ℹ️ Los horarios pueden variar. Te recomendamos confirmar disponibilidad por WhatsApp antes de visitar.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
