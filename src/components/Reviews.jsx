import { motion } from 'framer-motion'
import { FaStar, FaGoogle } from 'react-icons/fa'
import siteConfig from '../siteConfig'

function StarRow({ count = 5 }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <FaStar key={i} className="text-[#F0A830] text-sm" />
      ))}
    </div>
  )
}

export default function Reviews() {
  return (
    <section id="resenas" className="bg-[#0A2818] py-20">
      <div className="max-w-6xl mx-auto px-5">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="text-[#F0A830] font-bold text-sm uppercase tracking-widest mb-3 block">
            Lo que dicen nuestros clientes
          </span>
          <h2
            className="font-black text-white leading-tight mb-3"
            style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.8rem, 4vw, 2.6rem)' }}
          >
            Familias que confían en nosotros
          </h2>
          {/* Rating badge */}
          <div className="inline-flex items-center gap-2 bg-[#D4850A]/15 border border-[#D4850A]/30 rounded-full px-5 py-2 mt-2">
            <FaGoogle className="text-white/70 text-sm" />
            <div className="flex gap-0.5">
              {[1,2,3,4,5].map(i => <FaStar key={i} className="text-[#F0A830] text-sm" />)}
            </div>
            <span className="text-white font-black text-sm">5.0</span>
            <span className="text-white/50 text-xs">en Google</span>
          </div>
        </motion.div>

        {/* Review cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {siteConfig.reviews.map((review, i) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-[#1B5E3B]/20 border border-[#2E8B57]/20 rounded-3xl p-6 flex flex-col gap-4 hover:border-[#D4850A]/30 transition-colors"
            >
              {/* Stars */}
              <StarRow count={review.rating} />

              {/* Quote */}
              <p className="text-white/80 text-sm leading-relaxed flex-1">
                &ldquo;{review.text}&rdquo;
              </p>

              {/* Reviewer */}
              <div className="flex items-center gap-3 pt-2 border-t border-white/10">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#2E8B57] to-[#1B5E3B] flex items-center justify-center text-white font-black text-sm" style={{ fontFamily: 'var(--font-heading)' }}>
                  {review.name.charAt(0)}
                </div>
                <div>
                  <p className="text-white font-bold text-sm">{review.name}</p>
                  {review.badge && (
                    <span className="text-[#F0A830] text-xs">{review.badge}</span>
                  )}
                </div>
                <FaGoogle className="text-white/30 text-sm ml-auto" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
