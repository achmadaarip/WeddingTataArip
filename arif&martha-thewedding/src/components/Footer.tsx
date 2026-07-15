import React from 'react';
import { motion } from 'motion/react';

export default function Footer() {
  return (
    <section
      id="ending"
      className="relative py-32 px-6 bg-plum text-cream flex flex-col items-center justify-center text-center overflow-hidden"
    >
      <motion.div
        className="relative max-w-xl mx-auto z-10 flex flex-col items-center select-none"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
      >
        {/* Simple elegant marker */}
        <span className="text-gold text-lg block mb-6">✦</span>

        {/* Big Thank You cursive heading */}
        <h2 className="font-script text-5xl sm:text-6xl text-gold leading-tight">
          Thank You
        </h2>

        <span className="font-display text-[0.62rem] tracking-[0.3em] text-gold uppercase block mt-6 font-semibold">
          WITH LOVE,
        </span>

        {/* Bottom Names display */}
        <h3 className="font-display text-3xl font-light text-cream tracking-wide mt-2">
          Martha &amp; Arif
        </h3>

        {/* Divider */}
        <div className="w-8 h-[1px] bg-gold/40 my-6" />

        {/* Date confirmation */}
        <p className="font-display text-[0.72rem] tracking-[0.25em] text-cream uppercase font-light">
          SEE YOU ON 01 . 08 . 2026
        </p>

      </motion.div>
    </section>
  );
}
