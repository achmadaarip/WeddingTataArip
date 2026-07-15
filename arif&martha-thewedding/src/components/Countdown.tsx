import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';

export default function Countdown() {
  const targetDate = new Date('2026-08-01T09:00:00+07:00').getTime();

  const [timeLeft, setTimeLeft] = useState({
    days: '00',
    hours: '00',
    minutes: '00',
    seconds: '00',
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = Date.now();
      const difference = targetDate - now;

      if (difference <= 0) {
        setTimeLeft({ days: '00', hours: '00', minutes: '00', seconds: '00' });
        return;
      }

      const d = Math.floor(difference / 86400000);
      const h = Math.floor((difference % 86400000) / 3600000);
      const m = Math.floor((difference % 3600000) / 60000);
      const s = Math.floor((difference % 60000) / 1000);

      setTimeLeft({
        days: String(d).padStart(2, '0'),
        hours: String(h).padStart(2, '0'),
        minutes: String(m).padStart(2, '0'),
        seconds: String(s).padStart(2, '0'),
      });
    };

    calculateTimeLeft();
    const interval = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <section
      id="countdown"
      className="relative py-28 px-6 bg-cream flex flex-col items-center justify-center overflow-hidden"
    >
      <motion.div
        className="w-full max-w-4xl mx-auto flex flex-col items-center text-center z-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
      >
        {/* Double-layered Oval Pill Badge from Reference image */}
        <motion.div className="oval-badge mb-10" variants={itemVariants}>
          <span className="font-display text-[0.95rem] tracking-[0.35em] text-gold uppercase font-light">
            OUR DAY
          </span>
        </motion.div>

        {/* Dynamic Countdown in ultra-minimal flat styling */}
        <div className="grid grid-cols-4 gap-4 sm:gap-10 md:gap-14 justify-center items-center max-w-3xl w-full">
          
          {/* Days */}
          <motion.div className="flex flex-col items-center" variants={itemVariants}>
            <span className="font-display text-4xl sm:text-6xl md:text-7xl font-extralight text-plum leading-none">
              {timeLeft.days}
            </span>
            <span className="font-sans text-[0.55rem] sm:text-[0.62rem] tracking-[0.3em] text-ink/50 uppercase mt-4 font-semibold">
              DAYS
            </span>
          </motion.div>

          {/* Hours */}
          <motion.div className="flex flex-col items-center" variants={itemVariants}>
            <span className="font-display text-4xl sm:text-6xl md:text-7xl font-extralight text-plum leading-none">
              {timeLeft.hours}
            </span>
            <span className="font-sans text-[0.55rem] sm:text-[0.62rem] tracking-[0.3em] text-ink/50 uppercase mt-4 font-semibold">
              HOURS
            </span>
          </motion.div>

          {/* Minutes */}
          <motion.div className="flex flex-col items-center" variants={itemVariants}>
            <span className="font-display text-4xl sm:text-6xl md:text-7xl font-extralight text-plum leading-none">
              {timeLeft.minutes}
            </span>
            <span className="font-sans text-[0.55rem] sm:text-[0.62rem] tracking-[0.3em] text-ink/50 uppercase mt-4 font-semibold">
              MINUTES
            </span>
          </motion.div>

          {/* Seconds */}
          <motion.div className="flex flex-col items-center" variants={itemVariants}>
            <span className="font-display text-4xl sm:text-6xl md:text-7xl font-extralight text-plum leading-none animate-pulse-slow">
              {timeLeft.seconds}
            </span>
            <span className="font-sans text-[0.55rem] sm:text-[0.62rem] tracking-[0.3em] text-ink/50 uppercase mt-4 font-bold">
              SECONDS
            </span>
          </motion.div>

        </div>

        {/* Minimalist Narrative Text under countdown */}
        <motion.div 
          className="max-w-md mx-auto mt-16 text-center text-ink/75 space-y-4 font-serif text-[0.95rem] leading-relaxed"
          variants={itemVariants}
        >
          <p>
            We are so excited to celebrate this special moment in our lives with our closest family and friends.
          </p>
          <p className="text-xs tracking-[0.15em] text-gold uppercase font-semibold">
            August 1, 2026 — Ijen Estate
          </p>
        </motion.div>

      </motion.div>
    </section>
  );
}
