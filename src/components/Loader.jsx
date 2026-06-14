import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Loader() {
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 15) + 5;
      if (current >= 100) {
        current = 100;
        clearInterval(interval);
        setTimeout(() => setLoading(false), 500);
      }
      setProgress(current);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 1 }}
      animate={{ opacity: loading ? 1 : 0 }}
      transition={{ duration: 0.8 }}
      onAnimationComplete={(definition) => {
        if (definition.opacity === 0) {
          document.getElementById('loader-container').style.pointerEvents = 'none';
        }
      }}
      id="loader-container"
      className="fixed inset-0 z-50 flex items-center justify-center bg-bg"
    >
      <div className="text-center">
        <div className="mb-8">
          <svg width="40" height="40" viewBox="0 0 40 40" className="mx-auto">
            <circle cx="20" cy="20" r="16" fill="none" stroke="#2563eb" strokeWidth="2" strokeDasharray="80" strokeDashoffset="60" strokeLinecap="round">
              <animateTransform attributeName="transform" type="rotate" from="0 20 20" to="360 20 20" dur="1s" repeatCount="indefinite"/>
            </circle>
          </svg>
        </div>
        <div className="font-mono text-sm tracking-[3px] uppercase text-textSec mb-6">
          Initializing Data Environment
        </div>
        <div className="w-[180px] h-[2px] bg-black/5 rounded-sm mx-auto overflow-hidden">
          <motion.div 
            className="h-full bg-accent rounded-sm"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: "easeOut" }}
          />
        </div>
      </div>
    </motion.div>
  );
}
