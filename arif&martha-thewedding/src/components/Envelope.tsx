import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export interface WaxSealProps {
  iconSrc?: string;
}

interface EnvelopeProps {
  onOpen: () => void;
  guestName: string;
  iconSrc?: string;
}

export default function Envelope({ onOpen, guestName, iconSrc }: EnvelopeProps) {
  const [isClicked, setIsClicked] = useState(false);
  const [isOpened, setIsOpened] = useState(false);
  const [isFadedOut, setIsFadedOut] = useState(false);
  
  // Floating ambient dust particles
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; size: number; speed: number; delay: number }[]>([]);

  useEffect(() => {
    // Generate gentle ambient floating particles
    const temp = Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 1.5 + Math.random() * 3,
      speed: 0.5 + Math.random() * 1.5,
      delay: Math.random() * 5,
    }));
    setParticles(temp);
  }, []);

  const handleOpen = () => {
    if (isClicked) return;
    setIsClicked(true);

    // Timeline of luxurious cinematic opening:
    // 1. Wax seal presses inward (scale down) immediately.
    // 2. Seal breaks / splits, flap slowly opens (at ~300ms).
    // 3. Card slides up, camera zooms in, light leaks / dust erupts (at ~700ms).
    // 4. Smooth fade out and transition to Hero section (at ~2000ms).

    setTimeout(() => {
      setIsOpened(true);
    }, 400);

    setTimeout(() => {
      setIsFadedOut(true);
      setTimeout(() => {
        onOpen();
      }, 950);
    }, 2200);
  };

  return (
    <AnimatePresence>
      {!isFadedOut && (
        <motion.div
          id="opening"
          className="fixed inset-0 z-[1000] flex flex-col items-center justify-center overflow-hidden bg-[#F5EFE2]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: [0.43, 0.13, 0.23, 0.96] }}
        >
          {/* Solid Warm Ivory Page Background with subtle light leaks & paper texture */}
          <div className="absolute inset-0 z-0 overflow-hidden select-none bg-[#F5EFE2]">
            {/* Fine luxury paper grain overlay */}
            <div className="absolute inset-0 pointer-events-none grain opacity-[0.035] mix-blend-multiply" />

            {/* Subtle Royal Golden Ambient Light Leaks */}
            <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
              <div className="absolute -top-[20%] -left-[10%] w-[80%] h-[80%] rounded-full bg-gold/10 filter blur-[100px] animate-lightleak" />
              <div className="absolute -bottom-[10%] -right-[10%] w-[60%] h-[60%] rounded-full bg-gold/5 filter blur-[120px] animate-lightleak" style={{ animationDelay: '-5s' }} />
            </div>
          </div>

          {/* Sparkles / Dust Eruption when opened, plus ambient drift */}
          <div className="absolute inset-0 pointer-events-none z-40 overflow-hidden">
            {particles.map((p) => (
              <motion.span
                key={p.id}
                className="absolute rounded-full bg-gold/70 shadow-[0_0_8px_rgba(201,168,106,0.8)]"
                style={{
                  left: `${p.x}%`,
                  top: `${p.y}%`,
                  width: p.size,
                  height: p.size,
                }}
                animate={
                  isOpened
                    ? {
                        y: [-20, -180 - Math.random() * 150],
                        x: [0, (Math.random() - 0.5) * 200],
                        scale: [1, 2, 0.5],
                        opacity: [0, 1, 0.9, 0],
                      }
                    : {
                        y: [0, -40],
                        x: [0, (Math.random() - 0.5) * 20],
                        opacity: [0, 0.4, 0],
                      }
                }
                transition={{
                  duration: isOpened ? 2.2 + Math.random() * 1 : 4 + Math.random() * 4,
                  repeat: isOpened ? 0 : Infinity,
                  delay: isOpened ? Math.random() * 0.4 : p.delay,
                  ease: 'easeOut',
                }}
              />
            ))}
          </div>

          {/* 1. Guest Invitation info on TOP of the envelope */}
          {guestName && (
            <motion.div
              className="relative z-25 mb-10 text-center px-4"
              animate={isClicked ? { opacity: 0, y: -25 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeInOut' }}
            >
              <span className="font-display text-[0.62rem] tracking-normal text-gold uppercase block mb-1.5 font-bold">
                EXCLUSIVELY INVITED TO
              </span>
              <span className="font-display text-xl sm:text-2xl font-light text-[#4F5E40] tracking-wide block">
                {guestName}
              </span>
            </motion.div>
          )}

          {/* 2. Envelope Container (Middle) with subtle camera zoom-in and centering adjustment */}
          <motion.div
            className="relative z-20 flex flex-col items-center justify-center w-full px-4"
            animate={isClicked ? { scale: 1.06, y: 55 } : { scale: 1, y: 0 }}
            transition={{ duration: 2.2, ease: [0.25, 1, 0.5, 1] }}
          >
            {/* The Green Envelope Box */}
            <div
              className="relative w-[275px] h-[177px] sm:w-[330px] sm:h-[213px] select-none rounded-sm transition-all duration-1000"
              style={{ perspective: '1400px' }}
            >
              {/* Envelope Body - Luxury Solid Olive Green (#66785A) with subtle gradient */}
              <div
                className={`absolute inset-0 bg-gradient-to-br from-[#5D6F52] via-[#526348] to-[#45533B] rounded-sm transition-all duration-1000 ${
                  isClicked ? 'shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)]' : 'shadow-[0_15px_30px_rgba(0,0,0,0.3)]'
                }`}
              >
                {/* Subtle gold line framing inside the envelope body */}
                <div className="absolute inset-[6px] border border-gold/15 pointer-events-none rounded-sm z-10" />

                {/* Behind the front folds: Sliding Ivory Card */}
                <div
                  className={`absolute left-[12%] right-[12%] bottom-[12%] h-[76%] bg-[#FAF7F2] rounded-sm p-4 flex flex-col items-center justify-center transition-all duration-[1400ms] cubic-bezier(0.25, 1, 0.5, 1) z-10 border border-[#DFD8C8] shadow-[inset_0_0_8px_rgba(0,0,0,0.03),0_4px_12px_rgba(0,0,0,0.08)] ${
                    isOpened ? 'translate-y-[-60%] scale-[1.03] shadow-md' : 'translate-y-[12%] scale-[0.95]'
                  }`}
                >
                  {/* Fine luxury paper texture overlay inside the invitation card */}
                  <div className="absolute inset-0 pointer-events-none grain opacity-[0.065] mix-blend-multiply rounded-sm z-0" />

                  {/* Gold frame inside sliding card - Luxury double border with corner flourishes */}
                  <div className="w-full h-full border border-gold/30 p-0.5 rounded-sm z-10 relative">
                    <div className="w-full h-full border border-gold/15 p-2 flex flex-col items-center justify-center text-center relative">
                      {/* Elegant royal corner accent ornaments */}
                      <div className="absolute top-1 left-1 w-2.5 h-2.5 border-t border-l border-gold/40" />
                      <div className="absolute top-1 right-1 w-2.5 h-2.5 border-t border-r border-gold/40" />
                      <div className="absolute bottom-1 left-1 w-2.5 h-2.5 border-b border-l border-gold/40" />
                      <div className="absolute bottom-1 right-1 w-2.5 h-2.5 border-b border-r border-gold/40" />

                      <span className="font-display font-semibold text-[0.6rem] tracking-[0.35em] text-gold uppercase mb-2">
                        YOU ARE INVITED
                      </span>
                      <h3 className="font-display font-light text-lg sm:text-xl text-[#4F5E40] tracking-wide mb-1">
                        Martha &amp; Arif
                      </h3>
                      <div className="w-6 h-[0.5px] bg-gold/40 my-1.5" />
                      <span className="font-serif text-[0.65rem] tracking-widest text-[#4F5E40]/70 uppercase">
                        01 . 08 . 2026
                      </span>
                    </div>
                  </div>
                </div>

                {/* Left & Right front overlays (geometric clean folds of the envelope) */}
                <div className="absolute inset-0 pointer-events-none z-20">
                  <svg className="w-full h-full" viewBox="0 0 380 245" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* Shadowed side folds */}
                    <path d="M0 245 L175 122 L0 0 Z" fill="rgba(60,75,50,0.22)" />
                    <path d="M380 245 L205 122 L380 0 Z" fill="rgba(60,75,50,0.22)" />
                    {/* Solid side overlays with thin golden seams */}
                    <path d="M0 245 L175 122 L0 0 Z" fill="url(#left-grad)" />
                    <path d="M380 245 L205 122 L380 0 Z" fill="url(#right-grad)" />
                    {/* Bottom lap overlay */}
                    <path d="M0 245 L190 95 L380 245 Z" fill="#4B5A41" />
                    <path d="M0 245 L190 95 L380 245 Z" fill="url(#bottom-grad)" />
                    <path d="M0 245 L190 95 L380 245 Z" stroke="rgba(201,168,106,0.18)" strokeWidth="0.8" />
                    
                    {/* 3D embossed touch highlight lines caught by fold bevels */}
                    <path d="M0 0 L175 122 L0 245" stroke="rgba(255,255,255,0.06)" strokeWidth="0.8" />
                    <path d="M380 0 L205 122 L380 245" stroke="rgba(255,255,255,0.06)" strokeWidth="0.8" />

                    <defs>
                      <linearGradient id="left-grad" x1="0" y1="0" x2="1" y2="0.5">
                        <stop offset="0%" stopColor="#627557" />
                        <stop offset="50%" stopColor="#56674C" />
                        <stop offset="100%" stopColor="#4A5941" />
                      </linearGradient>
                      <linearGradient id="right-grad" x1="1" y1="0" x2="0" y2="0.5">
                        <stop offset="0%" stopColor="#627557" />
                        <stop offset="50%" stopColor="#56674C" />
                        <stop offset="100%" stopColor="#4A5941" />
                      </linearGradient>
                      <linearGradient id="bottom-grad" x1="0.5" y1="1" x2="0.5" y2="0">
                        <stop offset="0%" stopColor="#516147" />
                        <stop offset="100%" stopColor="#414E38" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>

                {/* Fine paper texture overlay specifically for the front of the envelope */}
                <div className="absolute inset-0 pointer-events-none grain opacity-[0.045] mix-blend-multiply rounded-sm z-30" />

                {/* 3D Folding Top Flap */}
                <div
                  className="absolute top-0 left-0 right-0 h-[63%] origin-top transition-transform duration-[1200ms] ease-in-out z-35"
                  style={{
                    transformOrigin: 'top center',
                    transform: isOpened ? 'rotateX(165deg)' : 'rotateX(0deg)',
                    backfaceVisibility: 'hidden',
                  }}
                >
                  <svg className="w-full h-full drop-shadow-[0_4px_6px_rgba(0,0,0,0.2)]" viewBox="0 0 380 155" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0 0 H380 L190 155 Z" fill="#46543E" />
                    <path d="M0 0 H380 L190 155 Z" stroke="rgba(201,168,106,0.25)" strokeWidth="1" />
                    {/* Elegant nested gold border for a luxury royal feel */}
                    <path d="M10 2 H370 L190 145 Z" stroke="rgba(201,168,106,0.18)" strokeWidth="0.7" />
                  </svg>
                  {/* Paper texture overlay for the top flap - perfectly clipped to triangle */}
                  <div
                    className="absolute inset-0 pointer-events-none grain opacity-[0.045] mix-blend-multiply z-10"
                    style={{ clipPath: 'polygon(0% 0%, 100% 0%, 50% 100%)' }}
                  />
                </div>

                 {/* Olive Green Wax Seal Button (centered) */}
                <div className="absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 z-40">
                  {/* Subtle golden sheen/glow around the wax seal */}
                  {!isOpened && (
                    <div 
                      className="absolute -inset-6 rounded-full pointer-events-none z-0 opacity-70 animate-pulse-slow" 
                      style={{ background: 'radial-gradient(circle, rgba(201,168,106,0.3) 0%, rgba(201,168,106,0) 70%)' }} 
                    />
                  )}
                  <AnimatePresence>
                    {!isOpened ? (
                      <motion.button
                        id="wax-seal"
                        className="relative w-12 h-12 rounded-full flex items-center justify-center cursor-pointer select-none focus:outline-none z-10"
                        onClick={handleOpen}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.90 }}
                        animate={isClicked ? { scale: 0.9, rotate: 5 } : { scale: 1, rotate: 0 }}
                        transition={{ duration: 0.3 }}
                        aria-label="Wax Seal - Click to break and open wedding invitation"
                      >
                        {/* Realistic Organic Wax Seal Outer Frame in Premium Brushed Gold */}
                        <div 
                          className="absolute inset-0 rounded-full border border-[#AA7C11]/35" 
                          style={{
                            background: 'radial-gradient(circle at 30% 30%, #FFEFA6 0%, #D4AF37 35%, #B8860B 70%, #805B00 100%)',
                            boxShadow: '0 4px 12px rgba(0,0,0,0.45), inset 0 2px 5px rgba(255,255,255,0.5), inset 0 -3px 6px rgba(0,0,0,0.4)'
                          }}
                        />
                        
                        {/* Secondary irregular wax rim */}
                        <div 
                          className="absolute inset-[2.5px] rounded-full border border-[#8F6A0C]/25" 
                          style={{
                            background: 'radial-gradient(circle at 35% 35%, #FCE082 0%, #C59B27 50%, #946C09 100%)',
                          }}
                        />

                        {/* Gold-Embossed Elegant Central Area */}
                        <div 
                          className="absolute inset-[5px] rounded-full flex items-center justify-center text-gold"
                          style={{
                            background: 'radial-gradient(circle at 50% 50%, #D4AF37 0%, #946C09 75%, #614603 100%)',
                            boxShadow: 'inset 0 2.5px 4px rgba(0, 0, 0, 0.5), inset 0 -1px 2px rgba(255, 255, 255, 0.25)'
                          }}
                        >
                          {iconSrc ? (
                            <img
                              src={iconSrc}
                              alt="Seal Icon"
                              className="w-7 h-7 object-contain"
                              style={{
                                filter: 'drop-shadow(0px -0.5px 0.5px rgba(0,0,0,0.5)) drop-shadow(0px 0.5px 0.5px rgba(255,255,255,0.2))'
                              }}
                            />
                          ) : (
                            /* Fallback Elegant Gold Four-Point Sparkle */
                            <svg 
                              className="w-5 h-5 text-[#FFEFA6] opacity-95" 
                              viewBox="0 0 24 24" 
                              fill="none"
                              style={{
                                filter: 'drop-shadow(0px -0.5px 0.5px rgba(0,0,0,0.5)) drop-shadow(0px 0.5px 0.5px rgba(255,255,255,0.2))'
                              }}
                            >
                              <path 
                                d="M12 3 Q12 12 21 12 Q12 12 12 21 Q12 12 3 12 Q12 12 12 3 Z" 
                                fill="currentColor" 
                              />
                            </svg>
                          )}
                        </div>
                      </motion.button>
                    ) : (
                      // Softly Broken Seal Animation in Premium Gold
                      <div className="relative w-12 h-12 pointer-events-none select-none flex items-center justify-center z-10">
                        {/* Left Half */}
                        <motion.div
                          className="absolute w-6 h-12 left-0 overflow-hidden"
                          initial={{ x: 0, opacity: 1, rotate: 0 }}
                          animate={{ x: -25, opacity: 0, rotate: -25 }}
                          transition={{ duration: 0.9, ease: 'easeOut' }}
                        >
                          <div 
                            className="absolute w-12 h-12 rounded-full border border-[#AA7C11]/35" 
                            style={{ 
                              left: 0,
                              background: 'radial-gradient(circle at 30% 30%, #FFEFA6 0%, #D4AF37 35%, #B8860B 70%, #805B00 100%)',
                              boxShadow: '0 4px 12px rgba(0,0,0,0.45), inset 0 2px 5px rgba(255,255,255,0.5), inset 0 -3px 6px rgba(0,0,0,0.4)'
                            }} 
                          />
                        </motion.div>
                        {/* Right Half */}
                        <motion.div
                          className="absolute w-6 h-12 right-0 overflow-hidden"
                          initial={{ x: 0, opacity: 1, rotate: 0 }}
                          animate={{ x: 25, opacity: 0, rotate: 25 }}
                          transition={{ duration: 0.9, ease: 'easeOut' }}
                        >
                          <div 
                            className="absolute w-12 h-12 rounded-full border border-[#AA7C11]/35" 
                            style={{ 
                              left: '-24px',
                              background: 'radial-gradient(circle at 30% 30%, #FFEFA6 0%, #D4AF37 35%, #B8860B 70%, #805B00 100%)',
                              boxShadow: '0 4px 12px rgba(0,0,0,0.45), inset 0 2px 5px rgba(255,255,255,0.5), inset 0 -3px 6px rgba(0,0,0,0.4)'
                            }} 
                          />
                        </motion.div>
                      </div>
                    )}
                  </AnimatePresence>
                </div>

              </div>
            </div>
          </motion.div>

          {/* 3. Click Helper Button on the BOTTOM */}
          <motion.div
            className="relative z-25 mt-10 text-center flex flex-col items-center px-4"
            animate={isClicked ? { opacity: 0, y: 25 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
          >
            <button
              onClick={handleOpen}
              className="flex flex-col items-center gap-1.5 bg-transparent text-[#4F5E40]/85 font-display text-[0.72rem] tracking-normal uppercase hover:text-gold transition-colors duration-300 group focus:outline-none focus:text-gold"
              aria-label="Klik untuk Membuka Undangan"
            >
              {/* Elegant pulsing glow text with deep green support */}
              <span className="animate-pulse tracking-wide font-semibold text-gold bg-gradient-to-r from-gold via-gold/90 to-gold bg-clip-text">
                Klik untuk Membuka Undangan
              </span>
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
