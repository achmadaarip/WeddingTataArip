import React from 'react';
import { motion } from 'motion/react';
import preweddingPhoto from '../assets/images/Prewed2.jpg';
import arifPhoto from "../assets/images/arif.png";
import marthaPhoto from "../assets/images/martha.png";

// Elegant Victorian/Baroque Oval Photo Frame with vector motifs and a central portrait placeholder
function SvgPhotoFrame({ imageUrl, name }: { imageUrl: string; name: string }) {
  const clipId = `oval-clip-${name.toLowerCase().replace(/\s+/g, '-')}`;
  return (
    <svg
      width="240"
      height="300"
      viewBox="0 0 240 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-[200px] sm:w-[240px] h-auto drop-shadow-lg select-none transition-transform duration-700 hover:scale-[1.04]"
    >
      <defs>
        {/* Clip Path for the Portrait */}
        <clipPath id={clipId}>
          <ellipse cx="120" cy="150" rx="72" ry="102" />
        </clipPath>
        
        {/* Gold linear gradient for metallic luxury frames */}
        <linearGradient id="gold-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#DFCEAA" />
          <stop offset="50%" stopColor="#C9A86A" />
          <stop offset="100%" stopColor="#9C7E4A" />
        </linearGradient>
      </defs>

      {/* Decorative Outer Victorian Flourishes & Filigrees */}
      {/* Top Ornate Crown Scroll */}
      <path
        d="M120 18 C130 18, 142 12, 148 5 C154 10, 150 20, 140 23 C135 24, 126 23, 120 28 C114 23, 105 24, 100 23 C90 20, 86 10, 92 5 C98 12, 110 18, 120 18 Z"
        fill="url(#gold-grad)"
      />
      <path
        d="M120 10 C125 10, 128 5, 128 0 C123 5, 120 6, 120 10 Z"
        fill="url(#gold-grad)"
      />
      <path
        d="M120 10 C115 10, 112 5, 112 0 C117 5, 120 6, 120 10 Z"
        fill="url(#gold-grad)"
      />

      {/* Bottom Ornate Scroll */}
      <path
        d="M120 282 C130 282, 142 288, 148 295 C154 290, 150 280, 140 277 C135 276, 126 277, 120 272 C114 277, 105 276, 100 277 C90 280, 86 290, 92 295 C98 288, 110 282, 120 282 Z"
        fill="url(#gold-grad)"
      />
      <path
        d="M120 290 C125 290, 128 295, 128 300 C123 295, 120 294, 120 290 Z"
        fill="url(#gold-grad)"
      />
      <path
        d="M120 290 C115 290, 112 295, 112 300 C117 295, 120 294, 120 290 Z"
        fill="url(#gold-grad)"
      />

      {/* Left/Right Accent Flourishes */}
      <path
        d="M25 150 C25 140, 19 128, 12 122 C17 128, 25 132, 28 142 C29 147, 28 156, 33 162 C28 156, 29 147, 28 142 C25 132, 17 128, 12 122 C19 128, 25 140, 25 150 Z"
        fill="url(#gold-grad)"
      />
      <path
        d="M215 150 C215 140, 221 128, 228 122 C223 128, 215 132, 212 142 C211 147, 212 156, 207 162 C212 156, 211 147, 212 142 C215 132, 223 128, 228 122 C221 128, 215 140, 215 150 Z"
        fill="url(#gold-grad)"
      />

      {/* Outer Ornate Frame Ellipse */}
      <ellipse cx="120" cy="150" rx="84" ry="114" stroke="url(#gold-grad)" strokeWidth="2.5" />
      
      {/* Middle Beaded / Dotted Gold Ellipse */}
      <ellipse cx="120" cy="150" rx="78" ry="108" stroke="url(#gold-grad)" strokeWidth="1.2" strokeDasharray="3, 4" />

      {/* Inner Frame Solid Border */}
      <ellipse cx="120" cy="150" rx="74" ry="104" stroke="#4F5E40" strokeWidth="1.5" />

      {/* Image Content (Clipped) */}
      <g clipPath={`url(#${clipId})`}>
        {/* Soft Background Tint inside Frame before Image */}
        <rect x="30" y="30" width="180" height="240" fill="#ECE6D9" />
        <image
          href={imageUrl}
          x="44"
          y="44"
          width="152"
          height="212"
          preserveAspectRatio="xMidYMid slice"
          className="filter grayscale contrast-115 brightness-95"
          opacity="0.95"
        />
        {/* Fine artistic shading/vignette inside frame */}
        <ellipse cx="120" cy="150" rx="72" ry="102" fill="none" stroke="rgba(79, 94, 64, 0.15)" strokeWidth="8" />
        <ellipse cx="120" cy="150" rx="72" ry="102" fill="none" stroke="rgba(0, 0, 0, 0.12)" strokeWidth="3" />
      </g>

      {/* Extreme Inner Filigree Gold Ellipse Lining */}
      <ellipse cx="120" cy="150" rx="70" ry="100" stroke="url(#gold-grad)" strokeWidth="1" opacity="0.8" />
    </svg>
  );
}

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.25,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1.1, ease: [0.25, 1, 0.5, 1] },
    },
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-ivory"
    >
      {/* Cinematic Full Screen Unblurred Background with Ken Burns Zoom */}
      <div className="absolute inset-0 z-0 overflow-hidden select-none pointer-events-none">
        <img
          src={preweddingPhoto}
          alt="Dreamy pre-wedding editorial photoshoot"
          className="w-full h-full object-cover object-[center_65%] brightness-[0.58] saturate-[1.0] animate-kenburns"
          referrerPolicy="no-referrer"
        />
        {/* Soft olive dark overlay (mix-blend mode for luxury stationery look) */}
        <div className="absolute inset-0 bg-[#4F5E40]/25 mix-blend-multiply" />
        {/* Subtle vignette */}
        <div className="absolute inset-0 vignette-overlay" />
      </div>

      {/* Main Luxury Wedding Title Content */}
      <div className="relative z-10 w-full min-h-screen flex flex-col items-center justify-center text-center px-6 py-20 select-none">
        <motion.div
          className="w-full max-w-4xl mx-auto flex flex-col items-center gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Eyebrow */}
          <motion.span
            className="font-display text-[0.7rem] sm:text-[0.75rem] tracking-[0.45em] text-gold uppercase font-semibold block"
            variants={itemVariants}
          >
            THE WEDDING OF
          </motion.span>

          {/* Grand elegant clean Names */}
          <motion.h1
            className="font-display text-5xl sm:text-7xl md:text-8xl font-extralight tracking-wide text-ivory text-center leading-[1.1] my-4"
            variants={itemVariants}
          >
            Martha
            <span className="block md:inline-block font-script text-4xl sm:text-5xl md:text-6xl text-gold italic md:mx-8 my-3 md:my-0">
              &amp;
            </span>
            Arif
          </motion.h1>

          {/* Location Details */}
          <motion.p
            className="font-display text-[0.7rem] sm:text-[0.75rem] tracking-[0.38em] text-gold uppercase font-medium mt-2"
            variants={itemVariants}
          >
            AT IJEN ESTATE, BANYUWANGI
          </motion.p>
        </motion.div>
      </div>

      {/* Minimalist Editorial Layout for Couple's Family Information */}
      <div className="relative z-10 w-full bg-ivory py-28 px-6 select-none flex flex-col items-center">
        <motion.div
          className="w-full max-w-3xl mx-auto flex flex-col items-center text-center"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1.2, ease: [0.25, 1, 0.5, 1] }}
        >
          {/* Section Marker */}
          <span className="font-display text-[0.62rem] tracking-[0.35em] text-gold uppercase font-semibold block mb-14">
            THE HAPPY COUPLE
          </span>

          <div className="flex flex-col items-center justify-center w-full max-w-xl space-y-16">
            
            {/* Bride Details */}
            <div className="flex flex-col items-center text-center">
              {/* Ornate Photo Frame SVG */}
              <div className="relative mb-6 select-none">
                <SvgPhotoFrame
                  imageUrl={marthaPhoto}
                  name="Martha"
                />
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-light text-olive-dark tracking-wide mb-3">
                Martha Khusnul Aulia
              </h2>
              <p className="font-display text-[0.65rem] tracking-[0.25em] text-gold uppercase mb-2 font-bold">
                PUTRI DARI
              </p>
              <p className="font-serif text-[0.95rem] text-ink/75 italic leading-relaxed">
                Bapak alm.Nuri Arifin &amp; Ibu Nurbaya
              </p>
            </div>

            {/* Separator '&' symbol */}
            <div className="flex items-center justify-center py-2">
              <span className="font-script text-4xl text-gold italic">&amp;</span>
            </div>

            {/* Groom Details */}
            <div className="flex flex-col items-center text-center">
              {/* Ornate Photo Frame SVG */}
              <div className="relative mb-6 select-none">
                <SvgPhotoFrame
                  imageUrl={arifPhoto}
                  name="Arif"
                />
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-light text-olive-dark tracking-wide mb-3">
                Achmad Arif Triyulianto
              </h2>
              <p className="font-display text-[0.65rem] tracking-[0.25em] text-gold uppercase mb-2 font-bold">
                PUTRA DARI
              </p>
              <p className="font-serif text-[0.95rem] text-ink/75 italic leading-relaxed">
                Bapak Priyono &amp; Ibu Elis SUharlina
              </p>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
