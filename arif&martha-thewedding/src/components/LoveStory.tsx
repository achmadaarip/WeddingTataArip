import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Compass, Heart, Infinity } from 'lucide-react';

export default function LoveStory() {
  const chapters = [
    {
      numeral: "I",
      chapter: "CHAPTER I",
      title: "Our First Meeting",
      accent: "The Beginning",
      icon: Sparkles,
      text: "We first crossed paths unexpectedly. What began as a simple conversation turned into a deep connection that grew with every passing day.",
    },
    {
      numeral: "II",
      chapter: "CHAPTER II",
      title: "Our Journey",
      accent: "Growing Together",
      icon: Compass,
      text: "Together we explored new cities, shared endless laughter, and stood by each other through all of life's quiet and grand moments.",
    },
    {
      numeral: "III",
      chapter: "CHAPTER III",
      title: "The Proposal",
      accent: "The Promise",
      icon: Heart,
      text: "Under a quiet starlit sky, we made a promise to build our lives together forever. A simple 'yes' that changed everything.",
    },
    {
      numeral: "IV",
      chapter: "CHAPTER IV",
      title: "Forever Begins",
      accent: "Our Eternity",
      icon: Infinity,
      text: "Now, we stand at the beginning of our greatest adventure yet, and we can't wait to share this beginning with you.",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const lineVariants = {
    hidden: { height: 0 },
    visible: {
      height: '100%',
      transition: { duration: 1.5, ease: 'easeInOut' },
    },
  };

  const itemLeftVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  const itemRightVariants = {
    hidden: { opacity: 0, x: 30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <section
      id="story"
      className="relative py-28 px-6 bg-cream flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Decorative Ornate Watercolor-like Background Corner Accents */}
      <div className="absolute top-0 right-0 w-64 h-64 opacity-[0.035] pointer-events-none select-none z-0">
        <svg viewBox="0 0 100 100" className="w-full h-full text-gold fill-current">
          <path d="M100,0 C80,10 60,30 50,50 C40,70 20,90 0,100 L100,100 Z" />
        </svg>
      </div>
      <div className="absolute bottom-0 left-0 w-64 h-64 opacity-[0.035] pointer-events-none select-none z-0 rotate-180">
        <svg viewBox="0 0 100 100" className="w-full h-full text-gold fill-current">
          <path d="M100,0 C80,10 60,30 50,50 C40,70 20,90 0,100 L100,100 Z" />
        </svg>
      </div>

      <motion.div
        className="w-full max-w-5xl mx-auto z-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
      >
        {/* Header */}
        <div className="text-center mb-24 select-none">
          <span className="font-display text-[0.68rem] tracking-[0.4em] uppercase text-gold block mb-2 font-semibold">
            OUR STORY
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-light text-ink tracking-wide">
            The Journey of Us
          </h2>
          {/* Elegant decorative flourish divider under title */}
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="w-12 h-[0.5px] bg-gold/30" />
            <span className="text-gold/60 text-xs font-serif italic">◆</span>
            <div className="w-12 h-[0.5px] bg-gold/30" />
          </div>
        </div>

        {/* Premium Alternating Timeline Structure */}
        <div className="relative w-full max-w-4xl mx-auto">
          {/* Center Timeline Spine */}
          <div className="absolute top-0 bottom-0 left-4 md:left-1/2 w-[1px] -translate-x-1/2">
            {/* Base faded line */}
            <div className="absolute inset-0 bg-gold/15" />
            {/* Animated draw-down gold timeline line */}
            <motion.div
              className="absolute top-0 left-0 right-0 bg-gradient-to-b from-gold/50 via-gold to-gold/30"
              variants={lineVariants}
            />
          </div>

          {/* Timeline Cards Container */}
          <div className="space-y-16 relative">
            {chapters.map((ch, idx) => {
              const IconComponent = ch.icon;
              const isEven = idx % 2 === 0;
              // Staggered variants depending on side
              const cardAnim = isEven ? itemLeftVariants : itemRightVariants;

              return (
                <div
                  key={idx}
                  className={`flex flex-col md:grid md:grid-cols-2 relative w-full ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Timeline node - Ornate Gold & Sage circle with Icon */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 top-4 md:top-1/2 md:-translate-y-1/2 z-20 select-none">
                    <motion.div
                      className="w-10 h-10 rounded-full bg-[#FAF7F2] border border-gold/40 flex items-center justify-center shadow-md transition-all duration-300 hover:border-gold group"
                      whileHover={{ scale: 1.12, rotate: 5 }}
                    >
                      <div className="w-[34px] h-[34px] rounded-full border border-gold/15 bg-[#FAF7F2] flex flex-col items-center justify-center relative">
                        <IconComponent className="w-4 h-4 text-gold/75 group-hover:text-gold transition-colors duration-300" />
                      </div>
                    </motion.div>
                  </div>

                  {/* Left Column (Used for Odd idx cards on desktop) */}
                  <div className={`w-full ${isEven ? 'md:pr-14' : 'md:order-last md:pl-14'}`}>
                    <motion.div
                      className="ml-12 md:ml-0 relative bg-[#FDFBF7] p-6 sm:p-8 rounded-sm shadow-[0_12px_36px_-20px_rgba(79,94,64,0.12)] border border-gold/15 hover:border-gold/30 hover:-translate-y-1 transition-all duration-500 ease-out cursor-default overflow-hidden group"
                      variants={cardAnim}
                    >
                      {/* Premium textured paper texture overlay */}
                      <div className="absolute inset-0 pointer-events-none grain opacity-[0.04] mix-blend-multiply rounded-sm" />
                      
                      {/* Subtle gold foil thin inner frame */}
                      <div className="absolute inset-1.5 border border-gold/5 pointer-events-none rounded-sm" />

                      {/* Header elements of Card */}
                      <div className="flex items-center justify-between gap-4 mb-3.5 relative z-10">
                        <span className="font-display text-[0.6rem] tracking-[0.3em] text-gold font-bold uppercase">
                          {ch.chapter}
                        </span>
                      </div>

                      {/* Card Content */}
                      <div className="relative z-10">
                        <h4 className="font-display text-xl sm:text-2xl font-light text-ink mb-3 group-hover:text-olive-dark transition-colors duration-300">
                          {ch.title}
                        </h4>
                        
                        {/* Decorative line below title inside the card */}
                        <div className="w-10 h-[1px] bg-gold/20 mb-4 group-hover:w-16 transition-all duration-500" />
                        
                        <p className="font-serif text-[0.92rem] text-ink/75 leading-relaxed">
                          {ch.text}
                        </p>
                      </div>
                    </motion.div>
                  </div>

                  {/* Empty Spacer Column for Desktop */}
                  <div className="hidden md:block w-full" />
                </div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

