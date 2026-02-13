
import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { ShieldCheck, Lock, Unlock, AlertCircle, CheckCircle2, Terminal, Cpu } from 'lucide-react';

interface Question {
  level: number;
  text: string;
  options: string[];
  correct: string;
  errorMsg: string;
}

const QUESTIONS: Question[] = [
  {
    level: 1,
    text: "If friendship had a secret code, what would unlock it?",
    options: ["Ego", "Silence", "Understanding 😌", "Drama"],
    correct: "Understanding 😌",
    errorMsg: "Access denied. Emotional intelligence loading… 😏"
  },
  {
    level: 2,
    text: "In a friendship argument, what wins?",
    options: ["Screenshot proofs", "Ego", "Who talks less", "Who cares more 😌"],
    correct: "Who cares more 😌",
    errorMsg: "Hmm… suspicious answer detected."
  },
  {
    level: 3,
    text: "Some connections don’t need daily messages. They need...?",
    options: ["WiFi", "Attention", "Loyalty 😌", "Overthinking"],
    correct: "Loyalty 😌",
    errorMsg: "Friendship server unstable…"
  },
  {
    level: 4,
    text: "What survives misunderstandings?",
    options: ["Ego", "Silence", "Real friendship 😌", "Screenshots"],
    correct: "Real friendship 😌",
    errorMsg: "Recalculating friendship algorithm…"
  },
  {
    level: 5,
    text: "Which is stronger?",
    options: ["Distance", "Time", "Misunderstanding", "A real bond 😌"],
    correct: "A real bond 😌",
    errorMsg: "Incorrect. Bond strength detected as weak."
  }
];

// Fixed: Using React.FC to properly handle implicit props like 'key' when rendering in lists
const Particle: React.FC<{ size: number; left: string; delay: number; duration: number }> = ({ size, left, delay, duration }) => (
  <div 
    className="particle" 
    style={{ 
      width: size, 
      height: size, 
      left, 
      animationDelay: `${delay}s`, 
      animationDuration: `${duration}s` 
    }} 
  />
);

const App: React.FC = () => {
  const [currentLevel, setCurrentLevel] = useState(0); // 0 to 4 (Level 1 to 5), 5 is Final
  const [error, setError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleOptionClick = (option: string) => {
    if (isProcessing) return;

    const currentQuestion = QUESTIONS[currentLevel];
    if (option === currentQuestion.correct) {
      setError(null);
      setIsProcessing(true);
      
      // Artificial delay for "Mystery" feel
      setTimeout(() => {
        setIsProcessing(false);
        if (currentLevel === QUESTIONS.length - 1) {
          setCurrentLevel(5);
          triggerConfetti();
        } else {
          setCurrentLevel(prev => prev + 1);
        }
      }, 800);
    } else {
      setError(currentQuestion.errorMsg);
      setTimeout(() => setError(null), 3000);
    }
  };

  const triggerConfetti = () => {
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) return clearInterval(interval);
      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);
  };

  const renderProgress = () => (
    <div className="flex justify-center gap-2 mb-8">
      {[1, 2, 3, 4, 5].map((lvl) => (
        <div 
          key={lvl}
          className={`h-1.5 w-12 rounded-full transition-all duration-500 ${
            currentLevel + 1 > lvl ? 'bg-violet-500 shadow-[0_0_10px_#8b5cf6]' : 'bg-white/10'
          }`}
        />
      ))}
    </div>
  );

  return (
    <div className="relative min-h-screen w-full bg-[#020617] flex items-center justify-center p-6 overflow-hidden text-white">
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-950 via-slate-950 to-purple-950 opacity-100" />
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {mounted && Array.from({ length: 30 }).map((_, i) => (
          <Particle 
            key={i}
            size={Math.random() * 3 + 1}
            left={`${Math.random() * 100}%`}
            delay={Math.random() * 20}
            duration={Math.random() * 10 + 10}
          />
        ))}
      </div>

      <motion.div 
        className="relative z-10 w-full max-w-xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <AnimatePresence mode="wait">
          {currentLevel < 5 ? (
            <motion.div
              key={currentLevel}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
              className="glass-container p-8 md:p-12 rounded-3xl border border-white/5"
            >
              <div className="flex items-center gap-2 text-violet-400 mb-2 font-mono text-sm tracking-widest uppercase">
                <Terminal size={16} />
                <span>Sequence Challenge Level {currentLevel + 1}</span>
              </div>
              
              {renderProgress()}

              <h2 className="text-2xl md:text-3xl font-bold mb-8 leading-tight glow-text">
                {QUESTIONS[currentLevel].text}
              </h2>

              <div className="space-y-4">
                {QUESTIONS[currentLevel].options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleOptionClick(option)}
                    disabled={isProcessing}
                    className="option-btn w-full text-left p-4 rounded-xl bg-white/5 hover:bg-white/10 text-lg flex items-center justify-between group"
                  >
                    <span>{option}</span>
                    <Lock size={18} className="opacity-20 group-hover:opacity-100 transition-opacity" />
                  </button>
                ))}
              </div>

              <AnimatePresence>
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center gap-3 text-red-200"
                  >
                    <AlertCircle size={20} className="shrink-0" />
                    <p>{error}</p>
                  </motion.div>
                )}
              </AnimatePresence>

              {isProcessing && (
                <div className="mt-8 flex items-center justify-center gap-3 text-violet-400 font-mono italic">
                  <div className="w-4 h-4 border-2 border-violet-400 border-t-transparent rounded-full animate-spin" />
                  <span>Validating connection...</span>
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="final"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="glass-container p-12 rounded-3xl text-center space-y-8 border border-violet-500/30"
            >
              <div className="flex justify-center">
                <motion.div
                  animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 4 }}
                  className="p-4 bg-violet-500/20 rounded-full"
                >
                  <ShieldCheck size={64} className="text-violet-400" />
                </motion.div>
              </div>

              <div className="space-y-2">
                <h1 className="text-4xl md:text-5xl font-extrabold glow-text tracking-tighter">
                  ACCESS GRANTED
                </h1>
                <p className="text-violet-300 font-mono uppercase tracking-[0.3em] text-sm">
                  Intelligence Matrix Synced
                </p>
              </div>

              <div className="py-8 px-4 bg-white/5 rounded-2xl border border-white/10 relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-violet-500" />
                <p className="text-xl md:text-2xl font-semibold leading-relaxed">
                  "You have officially passed the Friendship Intelligence Test. <br/>
                  <span className="text-violet-400">Certified Important Human.</span> <br/>
                  Friendship &gt; Ego. Always."
                </p>
                <div className="mt-6 flex justify-center gap-6 opacity-40">
                  <Cpu size={24} />
                  <Unlock size={24} />
                  <CheckCircle2 size={24} />
                </div>
              </div>

              <button 
                onClick={() => setCurrentLevel(0)}
                className="text-white/40 hover:text-white/80 transition-colors text-sm font-mono uppercase tracking-widest underline underline-offset-8"
              >
                Reset Connection Protocol
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <footer className="mt-12 text-center opacity-30 text-xs font-mono uppercase tracking-[0.5em]">
          Decrypted Connection Established // 2024
        </footer>
      </motion.div>

      {/* Background Decorative Circles */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-indigo-500/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-violet-600/10 rounded-full blur-[160px] pointer-events-none" />
    </div>
  );
};

export default App;
