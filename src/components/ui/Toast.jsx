import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle } from '@phosphor-icons/react'

export default function Toast({ message, visible, onHide }) {
  useEffect(() => {
    if (visible) {
      const t = setTimeout(onHide, 2500)
      return () => clearTimeout(t)
    }
  }, [visible, onHide])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 bg-forest text-white px-5 py-3 shadow-hover"
          style={{ borderRadius: '2px' }}
          role="status"
          aria-live="polite"
        >
          <CheckCircle size={18} weight="regular" className="text-gold" />
          <span className="font-body text-sm font-light">{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
