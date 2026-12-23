import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CurtainWipe({ active, onAnimationComplete }) {
  const [selectedWord, setSelectedWord] = useState("TRAIN");

  useEffect(() => {
    if (active) {
      const words = ["TRAIN. ", "TRACK. ", "TRANSFORM. "];
      const randomIndex = Math.floor(Math.random() * words.length);
      const frame = requestAnimationFrame(() => {
        setSelectedWord(words[randomIndex]);
      });
      return () => cancelAnimationFrame(frame);
    }
  }, [active]);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="curtain-wipe"
          initial={{ skewX: -10, x: '-120%' }}
          animate={{ skewX: 0, x: '0%' }}
          exit={{ skewX: 10, x: '120%' }}
          transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          onAnimationComplete={onAnimationComplete}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'var(--indigo)',
            zIndex: 2000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 100px rgba(0,0,0,0.5)',
            pointerEvents: 'auto'
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8, letterSpacing: '4px' }}
            animate={{ opacity: 1, scale: 1, letterSpacing: '8px' }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              fontFamily: 'var(--font-bebas)',
              fontSize: '10vw',
              color: 'var(--lime)',
              fontWeight: 900
            }}
          >
            {selectedWord}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
