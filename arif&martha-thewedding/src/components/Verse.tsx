import React from 'react';
import { motion } from 'motion/react';

export default function Verse() {
  return (
    <section
      id="verse"
      className="relative min-h-[50vh] flex flex-col items-center justify-center py-24 px-6 overflow-hidden bg-plum"
    >
      {/* Background Image with flat solid color tint overlay (no gradient) */}
      <div className="absolute inset-0 z-0 select-none">
        <img
          src="https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&q=80&w=1600"
          alt="Minimal backdrop"
          className="w-full h-full object-cover opacity-15 filter sepia-[20%] brightness-[40%] pointer-events-none"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Main Verse Content */}
      <motion.div
        className="relative max-w-2xl mx-auto text-center z-10 px-4"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 1, ease: 'easeOut' }}
      >
        <span className="text-gold text-lg block mb-6">✦</span>

        {/* The elegant quote */}
        <blockquote className="font-display font-light italic text-2xl sm:text-3xl md:text-4xl text-cream leading-relaxed tracking-wide">
          &ldquo;Dan Dia menjadikan di antaramu rasa kasih dan sayang.&rdquo;
        </blockquote>

        {/* Citation */}
        <cite className="font-display not-italic text-[0.7rem] sm:text-[0.75rem] tracking-[0.35em] uppercase text-gold font-semibold block mt-8">
          QS. Ar-Rum (30):21
        </cite>
      </motion.div>
    </section>
  );
}
