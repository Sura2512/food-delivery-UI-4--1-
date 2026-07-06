import { motion, AnimatePresence } from 'framer-motion';

export default function Toast({ show, message, type = 'success' }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ type: 'spring', damping: 25, stiffness: 400 }}
          className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100]"
        >
          <div className={`px-6 py-4 rounded-3xl shadow-2xl flex items-center gap-4 ${
            type === 'success' 
              ? 'bg-gradient-to-r from-brand-green to-green-600' 
              : 'bg-gradient-to-r from-brand-orange to-orange-600'
          } text-white`}>
            <div className="w-10 h-10 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
              {type === 'success' ? '✓' : 'ℹ'}
            </div>
            <span className="font-black text-sm">{message}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
