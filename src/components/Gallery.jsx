import { motion } from 'framer-motion'
import siteConfig from '../siteConfig'

const galleryItems = [
  { src: siteConfig.images.gallery1, alt: 'Perro feliz después del grooming' },
  { src: siteConfig.images.about, alt: 'Mascota bien cuidada' },
  { src: siteConfig.images.gallery2, alt: 'Resultado profesional' },
  { src: '/salon-photo.jpg', alt: 'Canino House Panamá' },
  { src: siteConfig.images.gallery3, alt: 'Mascota lista' },
  { src: siteConfig.images.service1, alt: 'Perro feliz' },
]

export default function Gallery() {
  return (
    <section className="bg-[#F0F7F2] py-16">
      <div className="max-w-6xl mx-auto px-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <span className="text-[#D4850A] font-bold text-sm uppercase tracking-widest mb-3 block">
            Galería
          </span>
          <h2
            className="font-black text-[#1A2B22] leading-tight"
            style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.6rem, 3.5vw, 2.4rem)' }}
          >
            Mascotas felices, dueños tranquilos
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {galleryItems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="overflow-hidden isolate rounded-2xl aspect-square"
              style={{ WebkitTransform: 'translateZ(0)' }}
            >
              <img
                src={item.src}
                alt={item.alt}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
