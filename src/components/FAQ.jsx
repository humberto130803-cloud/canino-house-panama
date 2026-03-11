import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaPlus, FaMinus } from 'react-icons/fa'
import siteConfig from '../siteConfig'

function FAQItem({ question, answer, isOpen, onClick }) {
  return (
    <div
      className={`border rounded-2xl overflow-hidden transition-colors ${
        isOpen
          ? 'border-[#D4850A]/40 bg-[#D4850A]/5'
          : 'border-[#2E8B57]/20 bg-white/5 hover:border-[#2E8B57]/40'
      }`}
    >
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between px-6 py-5 text-left gap-4"
        aria-expanded={isOpen}
      >
        <span className="font-bold text-white text-sm leading-snug">{question}</span>
        <div className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-colors ${
          isOpen ? 'bg-[#D4850A]' : 'bg-[#2E8B57]/30'
        }`}>
          {isOpen ? (
            <FaMinus className="text-white text-xs" />
          ) : (
            <FaPlus className="text-white text-xs" />
          )}
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-5 text-white/65 text-sm leading-relaxed">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="bg-[#0A2818] py-20">
      <div className="max-w-2xl mx-auto px-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <span className="text-[#F0A830] font-bold text-sm uppercase tracking-widest mb-3 block">
            Preguntas frecuentes
          </span>
          <h2
            className="font-black text-white leading-tight"
            style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.6rem, 3.5vw, 2.4rem)' }}
          >
            Todo lo que necesitas saber
          </h2>
        </motion.div>

        <div className="flex flex-col gap-3">
          {siteConfig.faq.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
            >
              <FAQItem
                question={item.question}
                answer={item.answer}
                isOpen={openIndex === i}
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
