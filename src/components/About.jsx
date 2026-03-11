import { motion } from 'framer-motion'
import { FaCheckCircle } from 'react-icons/fa'
import siteConfig from '../siteConfig'

const highlights = [
  'Trato profesional y afectuoso con cada mascota',
  'Atención personalizada según la raza y el pelaje',
  'Años construyendo confianza con las familias panameñas',
  'Compromiso con el bienestar y comodidad de tu perro',
]

export default function About() {
  return (
    <section id="nosotros" className="bg-[#0A2818] py-20">
      <div className="max-w-6xl mx-auto px-5">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden isolate rounded-3xl"
            style={{ WebkitTransform: 'translateZ(0)' }}
          >
            <img
              src={siteConfig.images.about}
              alt="Mascota bien cuidada en Canino House Panamá"
              className="w-full h-[480px] object-cover rounded-3xl"
              loading="lazy"
            />
            {/* Overlay card */}
            <div className="absolute bottom-5 left-5 right-5 bg-[#0A2818]/90 backdrop-blur-sm rounded-2xl p-5 border border-[#D4850A]/30">
              <div className="flex items-center gap-3">
                <div className="flex">
                  {[1,2,3,4,5].map(i => (
                    <span key={i} className="text-[#F0A830] text-lg">★</span>
                  ))}
                </div>
                <div>
                  <p className="text-white font-bold text-sm">5.0 estrellas en Google</p>
                  <p className="text-white/60 text-xs">Clientes 100% satisfechos</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#F0A830] font-bold text-sm uppercase tracking-widest mb-3 block">
              Quiénes somos
            </span>
            <h2
              className="font-black text-white leading-tight mb-5"
              style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.8rem, 4vw, 2.8rem)' }}
            >
              Más que una peluquería,<br />
              <span className="text-[#4AAF7A]">un hogar para tu mascota</span>
            </h2>
            <p className="text-white/70 text-base leading-relaxed mb-4">
              En Canino House Panamá, cada mascota que llega a nuestras manos recibe el mismo cuidado y amor que tú le das en casa. No somos un servicio frío o industrial — somos un espacio donde el alma de cada animal es nuestra prioridad.
            </p>
            <p className="text-white/70 text-base leading-relaxed mb-8">
              Con años de experiencia y el respaldo de familias panameñas que nos han confiado a sus compañeros de vida, nuestro trabajo habla por sí solo: confianza, profesionalismo y amor genuino en cada sesión.
            </p>

            <ul className="flex flex-col gap-3 mb-8">
              {highlights.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <FaCheckCircle className="text-[#4AAF7A] text-lg mt-0.5 flex-shrink-0" />
                  <span className="text-white/75 text-sm">{item}</span>
                </motion.li>
              ))}
            </ul>

            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#D4850A] hover:bg-[#F0A830] text-white font-bold px-6 py-3 rounded-full transition-colors"
            >
              Reserva una cita →
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
