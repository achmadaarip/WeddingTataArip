import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Calendar, Clock, Navigation } from 'lucide-react';

export default function Events() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  const mapUrl = "https://www.google.com/maps/search/?api=1&query=Ijen+Estate+Banyuwangi";

  return (
    <section
      id="events"
      className="relative py-28 px-6 bg-cream flex flex-col items-center justify-center overflow-hidden"
    >
      <motion.div
        className="w-full max-w-5xl mx-auto flex flex-col items-center z-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
      >
        {/* Simple elegant title */}
        <div className="text-center mb-16 select-none">
          <span className="font-display text-[0.68rem] tracking-[0.4em] uppercase text-gold block mb-2 font-semibold">
            THE CELEBRATION
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-light text-ink tracking-wide">
            Where &amp; When
          </h2>
        </div>

        {/* Minimal Grid cards - no line borders, no gradients, clean flat containers */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full max-w-4xl px-4">
          
          {/* Card 1: Holy Matrimony */}
          <motion.div
            className="bg-bone p-8 md:p-10 flex flex-col items-center text-center shadow-sm rounded-sm transition-all duration-300"
            variants={cardVariants}
          >
            <span className="font-display text-[0.62rem] tracking-[0.3em] text-gold uppercase mb-2 font-semibold">
              01
            </span>
            <h3 className="font-display text-2xl font-light text-ink mb-1">
              Akad
            </h3>
            
            <div className="font-script text-xl text-plum mb-6">
              Saturday afternoon
            </div>

            {/* Flat details with subtle layouts */}
            <div className="flex flex-col gap-4 w-full mb-8 font-serif text-[0.88rem] text-ink/80 max-w-xs">
              <div className="flex items-center justify-center gap-2.5 pb-2 border-b border-ink/5">
                <Calendar className="w-3.5 h-3.5 text-gold shrink-0" />
                <span>1 August 2026</span>
              </div>
              <div className="flex items-center justify-center gap-2.5 pb-2 border-b border-ink/5">
                <Clock className="w-3.5 h-3.5 text-gold shrink-0" />
                <span>14.00 WIB</span>
              </div>
              <div className="flex items-start justify-center gap-2.5 pt-1">
                <MapPin className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5" />
                <div className="text-center">
                  <strong className="text-ink block font-medium mb-1">Ijen Estate</strong>
                  <span className="text-xs text-ink/60 leading-relaxed block">
                    Jl. Trenggono No. 8, Kebalenan<br />
                    Kec. Banyuwangi, Kab. Banyuwangi<br />
                    Jawa Timur
                  </span>
                </div>
              </div>
            </div>

            {/* Minimal flat button link */}
            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 font-display text-[0.65rem] tracking-[0.2em] uppercase text-gold font-semibold border-b border-gold pb-0.5 hover:text-plum hover:border-plum transition-all duration-300"
            >
              <Navigation className="w-3 h-3" />
              <span>VIEW ON GOOGLE MAPS</span>
            </a>
          </motion.div>

          {/* Card 2: Wedding Luncheon */}
          <motion.div
            className="bg-bone p-8 md:p-10 flex flex-col items-center text-center shadow-sm rounded-sm transition-all duration-300"
            variants={cardVariants}
          >
            <span className="font-display text-[0.62rem] tracking-[0.3em] text-gold uppercase mb-2 font-semibold">
              02
            </span>
            <h3 className="font-display text-2xl font-light text-ink mb-1">
              Resepsi
            </h3>
            
            <div className="font-script text-xl text-plum mb-6">
              Saturday evening
            </div>

            {/* Flat details with subtle layouts */}
            <div className="flex flex-col gap-4 w-full mb-8 font-serif text-[0.88rem] text-ink/80 max-w-xs">
              <div className="flex items-center justify-center gap-2.5 pb-2 border-b border-ink/5">
                <Calendar className="w-3.5 h-3.5 text-gold shrink-0" />
                <span>1 August 2026</span>
              </div>
              <div className="flex items-center justify-center gap-2.5 pb-2 border-b border-ink/5">
                <Clock className="w-3.5 h-3.5 text-gold shrink-0" />
                <span>15.30 WIB</span>
              </div>
              <div className="flex items-start justify-center gap-2.5 pt-1">
                <MapPin className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5" />
                <div className="text-center">
                  <strong className="text-ink block font-medium mb-1">Ijen Estate</strong>
                  <span className="text-xs text-ink/60 leading-relaxed block">
                    Jl. Trenggono No. 8, Kebalenan<br />
                    Kec. Banyuwangi, Kab. Banyuwangi<br />
                    Jawa Timur
                  </span>
                </div>
              </div>
            </div>

            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 font-display text-[0.65rem] tracking-[0.2em] uppercase text-gold font-semibold border-b border-gold pb-0.5 hover:text-plum hover:border-plum transition-all duration-300"
            >
              <Navigation className="w-3 h-3" />
              <span>VIEW ON GOOGLE MAPS</span>
            </a>
          </motion.div>

        </div>
      </motion.div>
    </section>
  );
}
