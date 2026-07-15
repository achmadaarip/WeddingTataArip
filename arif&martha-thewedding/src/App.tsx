import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

// Import modular premium components
import Envelope from './components/Envelope';
import Hero from './components/Hero';
import Verse from './components/Verse';
import Countdown from './components/Countdown';
import Events from './components/Events';
import LoveStory from './components/LoveStory';
import RSVP from './components/RSVP';
import Footer from './components/Footer';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [guestName, setGuestName] = useState('Tamu Undangan');
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const mainRef = useRef<HTMLDivElement>(null);

  // Extract Guest Name from 'to' Query parameter
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const toParam = params.get('to');
    if (toParam) {
      setGuestName(decodeURIComponent(toParam));
    }
  }, []);

  // Lock scroll when locked, unlock when unlocked
  useEffect(() => {
    if (!isUnlocked) {
      document.body.classList.add('locked');
    } else {
      document.body.classList.remove('locked');
    }
    return () => {
      document.body.classList.remove('locked');
    };
  }, [isUnlocked]);

  // Autoplay music immediately on first user interaction or mount
  useEffect(() => {
    const playAudio = () => {
      if (audioRef.current) {
        audioRef.current.play()
          .then(() => {
            setIsPlaying(true);
            // Remove listeners once successfully playing
            window.removeEventListener('click', playAudio);
            window.removeEventListener('touchstart', playAudio);
          })
          .catch((err) => {
            console.log("Audio play deferred till user interaction:", err);
          });
      }
    };

    // Attempt to play on mount
    playAudio();

    // Register interaction fallback triggers
    window.addEventListener('click', playAudio);
    window.addEventListener('touchstart', playAudio);

    return () => {
      window.removeEventListener('click', playAudio);
      window.removeEventListener('touchstart', playAudio);
    };
  }, []);

  const handleOpenInvitation = () => {
    setIsUnlocked(true);
    setIsPlaying(true);
    
    // Play background music
    if (audioRef.current) {
      audioRef.current.play().catch((err) => {
        console.log("Audio play deferred till user interaction:", err);
      });
    }

    // Scroll to hero after animation completes
    setTimeout(() => {
      const heroSec = document.getElementById('hero');
      if (heroSec) {
        heroSec.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const handleToggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play().catch((err) => console.log(err));
        setIsPlaying(true);
      }
    }
  };

  return (
    <div className="relative min-h-screen bg-cream text-ink selection:bg-gold/30">
      {/* Paper grain overlay */}
      <div className="grain" />

      {/* Opening Envelope Screen */}
      <Envelope onOpen={handleOpenInvitation} guestName={guestName} />

      {/* SVG Flower mask definition for general browser clips if needed */}
      <svg className="absolute w-0 h-0" width="0" height="0">
        <defs>
          <clipPath id="flower-clip" clipPathUnits="objectBoundingBox">
            <path d="M0.5,0 C0.58,0.15,0.78,0.15,0.85,0.25 C0.92,0.35,0.85,0.55,0.95,0.65 C1,0.75,0.85,0.88,0.75,0.95 C0.65,1,0.45,0.92,0.35,0.98 C0.25,1,0.12,0.88,0.05,0.78 C0,0.68,0.15,0.48,0.08,0.38 C0,0.28,0.15,0.15,0.25,0.08 C0.35,0,0.45,0.08,0.5,0 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Main Invitation Website */}
      <AnimatePresence>
        {isUnlocked && (
          <motion.div
            ref={mainRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="w-full relative z-10"
          >
            {/* Sections */}
            <Hero />
            <Verse />
            <Countdown />
            <Events />
            <LoveStory />
            <RSVP />
            <Footer />

            {/* Floating Music Controller */}
            <MusicPlayer
              isPlaying={isPlaying}
              onToggle={handleToggleMusic}
              audioRef={audioRef}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hidden Audio Player */}
      <audio
        ref={audioRef}
        loop
        src="https://archive.org/download/lalala_201403/09%20Since%20I%20Found%20You.mp3"
      />
    </div>
  );
}
