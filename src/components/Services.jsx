import { motion } from 'framer-motion'
import { FaShower, FaCut, FaStar, FaHeart, FaWhatsapp } from 'react-icons/fa'
import siteConfig from '../siteConfig'

const iconMap = {
  FaShower: FaShower,
  FaCut: FaCut,
  FaStar: FaStar,
  FaHeart: FaHeart,
}

const serviceImages = [
  'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=500&q=75&fit=crop',
  'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=500&q=75&fit=crop',
  'https://images.unsplash.com/photo-1552053831-71594a27632d?w=500&q=75&fit=crop',
  'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?w=500&q=75&fit=crop',
]

export default function Services() {
  return (
    <section id="servicios" className="bg-[#FDFAF4] py-20">
      <div className="max-w-6xl mx-auto px-5">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="text-[#D4850A] font-bold text-sm uppercase tracking-widest mb-3 block">
            Nuestros servicios
          </span>
          <h2
            className="font-black text-[#1A2B22] leading-tight mb-4"
            style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.8rem, 4vw, 2.8rem)' }}
          >
            Todo lo que tu mascota necesita
          </h2>
          <p className="text-[#3D5248] max-w-xl mx-auto">
            Desde un baño relajante hasta un corte de show — ofrecemos servicios completos de estética canina con calidad profesional.
          </p>
        </motion.div>

        {/* Services grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteConfig.services.map((service, i) => {
            const Icon = iconMap[service.icon] || FaHeart
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group bg-white rounded-3xl overflow-hidden shadow-sm border border-[#1B5E3B]/10 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                {/* Image */}
                <div className="relative h-44 overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
                  <img
                    src={serviceImages[i]}
                    alt={service.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A2818]/60 to-transparent" />
                  <div className="absolute bottom-3 left-4 w-10 h-10 bg-[#D4850A] rounded-xl flex items-center justify-center">
                    <Icon className="text-white text-lg" />
                  </div>
                </div>
                {/* Content */}
                <div className="p-5">
                  <h3 className="font-black text-[#1A2B22] text-base mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                    {service.name}
                  </h3>
                  <p className="text-[#3D5248] text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-10"
        >
          <p className="text-[#3D5248] mb-4">¿Tienes dudas sobre algún servicio?</p>
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#1B5E3B] hover:bg-[#2E8B57] text-white font-bold px-7 py-3.5 rounded-full transition-colors"
          >
            <FaWhatsapp className="text-lg" />
            Consultar por WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  )
}
