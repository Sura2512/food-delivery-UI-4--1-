import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Particle = ({ delay, size, left, top, duration }) => (
  <motion.div
    className="absolute rounded-full bg-white/10 pointer-events-none"
    initial={{ opacity: 0, scale: 0, y: 0 }}
    animate={{ 
      opacity: [0, 0.3, 0], 
      scale: [0, size / 50, 0], 
      y: [0, -50, -100] 
    }}
    transition={{ 
      duration, 
      delay, 
      repeat: Infinity, 
      ease: "linear" 
    }}
    style={{ 
      width: size, 
      height: size, 
      left: `${left}%`, 
      top: `${top}%` 
    }}
  />
);

const FoodSilhouette = ({ src, left, top, scale, rotate, delay }) => (
  <motion.div
    className="absolute opacity-5 blur-3xl pointer-events-none"
    initial={{ opacity: 0, scale: scale * 0.8 }}
    animate={{ opacity: 0.05, scale }}
    transition={{ duration: 2, delay, ease: "easeOut" }}
    style={{ left: `${left}%`, top: `${top}%`, transform: `rotate(${rotate}deg)` }}
  >
    <img src={src} alt="" className="w-64 h-64 object-contain" />
  </motion.div>
);

const Scooter = () => (
  <motion.div
    className="absolute bottom-20 left-0"
    initial={{ x: -200, opacity: 1 }}
    animate={{ x: '120vw', opacity: [1, 1, 0] }}
    transition={{ duration: 1.2, delay: 0.8, ease: "easeInOut" }}
  >
    <div className="relative">
      {/* Glowing trail */}
      <motion.div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-32 h-2 bg-gradient-to-l from-[#FF6B00]/80 to-transparent rounded-full blur-sm"
        animate={{ width: [20, 120, 20] }}
        transition={{ duration: 0.5, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="text-6xl">🛵</div>
    </div>
  </motion.div>
);

export default function IntroAnimation({ show, onComplete }) {
  const [animationStarted, setAnimationStarted] = useState(false);

  useEffect(() => {
    if (show) {
      const startTimeout = setTimeout(() => setAnimationStarted(true), 100);
      const completeTimeout = setTimeout(onComplete, 3000);
      return () => {
        clearTimeout(startTimeout);
        clearTimeout(completeTimeout);
      };
    }
  }, [show, onComplete]);

  return (
    <AnimatePresence>
      {show && animationStarted && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] bg-[#0B0B0B] flex flex-col items-center justify-center overflow-hidden"
        >
          {/* Particles */}
          {[...Array(30)].map((_, i) => (
            <Particle
              key={i}
              delay={i * 0.1}
              size={Math.random() * 20 + 10}
              left={Math.random() * 100}
              top={Math.random() * 100}
              duration={Math.random() * 3 + 2}
            />
          ))}

          {/* Food silhouettes */}
          <FoodSilhouette 
            src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=300" 
            left={10} top={20} scale={0.8} rotate={-15} delay={0.5}
          />
          <FoodSilhouette 
            src="https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=300" 
            left={80} top={60} scale={1} rotate={20} delay={0.7}
          />
          <FoodSilhouette 
            src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=300" 
            left={5} top={70} scale={0.7} rotate={10} delay={0.9}
          />
          <FoodSilhouette 
            src="https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=300" 
            left={85} top={20} scale={0.9} rotate={-10} delay={1.1}
          />

          {/* Centered content */}
          <div className="relative z-10 flex flex-col items-center justify-center">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5, filter: "blur(20px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
              className="mb-12"
            >
              <div className="relative">
                {/* Glow effect */}
                <motion.div
                  className="absolute -inset-8 bg-gradient-to-r from-[#FF6B00]/20 via-orange-400/30 to-[#FF6B00]/20 rounded-full blur-2xl"
                  animate={{ 
                    scale: [1, 1.1, 1], 
                    opacity: [0.3, 0.5, 0.3] 
                  }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                />
                <div className="relative flex items-center gap-4">
                  <div className="w-20 h-20 bg-gradient-to-br from-[#FF6B00] to-orange-600 rounded-3xl flex items-center justify-center shadow-[0_0_40px_rgba(255,107,0,0.5)]">
                    <span className="text-4xl">🍽️</span>
                  </div>
                  <span className="text-5xl font-black text-white tracking-tighter">
                    BLINK<span className="text-[#FF6B00]">BITE</span>
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Tagline */}
            <div className="text-center space-y-4 mb-20">
              {["Fresh", "Food.", "Fast", "Delivery."].map((word, i) => {
                const isOrange = ["Fresh", "Fast"].includes(word);
                return (
                  <motion.h1
                    key={word}
                    initial={{ 
                      opacity: 0, 
                      y: 30, 
                      scale: 0.9,
                      filter: "blur(10px)"
                    }}
                    animate={{ 
                      opacity: 1, 
                      y: 0, 
                      scale: 1,
                      filter: "blur(0px)"
                    }}
                    transition={{ 
                      duration: 0.5, 
                      delay: 0.8 + i * 0.15, 
                      ease: "easeOut"
                    }}
                    className={`text-4xl md:text-6xl font-black tracking-tight ${
                      isOrange ? "text-[#FF6B00]" : "text-white"
                    }`}
                  >
                    {word}
                  </motion.h1>
                );
              })}
            </div>

            {/* Scooter animation */}
            <Scooter />

            {/* Progress bar */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-64">
              <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#FF6B00] to-orange-400"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 2.7, ease: "easeInOut" }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
