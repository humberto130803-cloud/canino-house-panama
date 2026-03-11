import { motion } from 'framer-motion'
import { FaStar, FaShieldAlt, FaHeart, FaClock } from 'react-icons/fa'

const badges = [
  {
    icon: <FaStar className="text-[#D4850A] text-2xl" />,
    title: '5.0 / 5.0',
    sub: 'Google Reviews',
  },
  {
    icon: <FaShieldAlt className="text-[#2E8B57] text-2xl" />,
    title: 'Años de Experiencia',
    sub: 'Servicio de confianza',
  },
  {
    icon: <FaHeart className="text-[#D4850A] text-2xl" />,
    title: 'Con Amor y Dedicación',
    sub: 'Cada mascota es especial',
  },
  {
    icon: <FaClock className="text-[#2E8B57] text-2xl" />,
    title: 'Citas Rápidas',
    sub: 'Reserva por WhatsApp',
  },
]

export default function TrustBar() {
  return (
    <section id="confianza" className="bg-[#F0F7F2] py-10">
      <div className="max-w-6xl mx-auto px-5">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {badges.map((badge, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col items-center text-center gap-2 p-5 bg-white rounded-2xl shadow-sm border border-[#2E8B57]/10"
            >
              <div className="w-12 h-12 rounded-xl bg-[#F0F7F2] flex items-center justify-center">
                {badge.icon}
              </div>
              <p className="font-black text-[#1A2B22] text-base leading-tight" style={{ fontFamily: 'var(--font-heading)' }}>
                {badge.title}
              </p>
              <p className="text-[#3D5248] text-xs">{badge.sub}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
