import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaWhatsapp, FaTimes } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function WhatsAppButton() {
  const [visible, setVisible] = useState(false)
  const [tooltipOpen, setTooltipOpen] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 1500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <div className="fixed bottom-6 right-5 z-50 flex flex-col items-end gap-3">
          {/* Tooltip bubble */}
          <AnimatePresence>
            {tooltipOpen && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 10 }}
                transition={{ duration: 0.2 }}
                className="bg-white rounded-2xl shadow-xl p-4 max-w-[220px] relative"
              >
                <button
                  onClick={() => setTooltipOpen(false)}
                  className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
                >
                  <FaTimes className="text-xs" />
                </button>
                <p className="text-[#1A2B22] font-bold text-sm mb-1">¡Hola! 🐾</p>
                <p className="text-[#3D5248] text-xs mb-3 leading-snug">
                  Reserva la cita de tu mascota por WhatsApp. ¡Respuesta rápida!
                </p>
                <a
                  href={`${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappText)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center bg-[#25D366] text-white font-bold text-xs px-4 py-2 rounded-full hover:bg-[#1EB556] transition-colors"
                >
                  Escribir ahora →
                </a>
                {/* Arrow */}
                <div className="absolute -bottom-2 right-6 w-4 h-4 bg-white rotate-45" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Main button */}
          <motion.button
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            onClick={() => setTooltipOpen(!tooltipOpen)}
            className="w-14 h-14 bg-[#25D366] hover:bg-[#1EB556] rounded-full flex items-center justify-center shadow-2xl shadow-[#25D366]/40 transition-colors relative"
            aria-label="Contactar por WhatsApp"
          >
            <FaWhatsapp className="text-white text-2xl" />
            {/* Pulse ring */}
            <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-25 pointer-events-none" />
          </motion.button>
        </div>
      )}
    </AnimatePresence>
  )
}
