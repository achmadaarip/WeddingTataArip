import React from 'react';
import { motion } from 'motion/react';
import { Music4, VolumeX } from 'lucide-react';

interface MusicPlayerProps {
  isPlaying: boolean;
  onToggle: () => void;
  audioRef: React.RefObject<HTMLAudioElement | null>;
}

export default function MusicPlayer({ isPlaying, onToggle, audioRef }: MusicPlayerProps) {
  return (
    <div className="fixed bottom-6 right-6 z-[900] flex items-center gap-3 select-none">
      {/* Decorative active frequency ripples - flat minimal styling */}
      {isPlaying && (
        <div className="hidden sm:flex items-end gap-[3px] h-5 px-3 py-1 bg-cream/90 rounded-full shadow-sm">
          <div className="w-[1.5px] bg-plum rounded-full animate-[ripple_1s_infinite_0.1s]" style={{ height: '40%' }} />
          <div className="w-[1.5px] bg-plum rounded-full animate-[ripple_1s_infinite_0.3s]" style={{ height: '70%' }} />
          <div className="w-[1.5px] bg-plum rounded-full animate-[ripple_1s_infinite_0s]" style={{ height: '100%' }} />
          <div className="w-[1.5px] bg-plum rounded-full animate-[ripple_1s_infinite_0.5s]" style={{ height: '50%' }} />
        </div>
      )}

      {/* Styled custom spin button */}
      <motion.button
        onClick={onToggle}
        className={`w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center cursor-pointer shadow-md transition-colors ${
          isPlaying ? 'bg-plum text-cream' : 'bg-bone text-ink hover:bg-cream'
        }`}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Toggle Background Music"
      >
        <div className="relative flex items-center justify-center">
          {isPlaying ? (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 8, ease: 'linear' }}
            >
              <Music4 className="w-5 h-5" />
            </motion.div>
          ) : (
            <VolumeX className="w-5 h-5 opacity-70" />
          )}
        </div>
      </motion.button>

      {/* Custom keyframe styles for ripples */}
      <style>{`
        @keyframes ripple {
          0%, 100% { height: 20%; }
          50% { height: 100%; }
        }
      `}</style>
    </div>
  );
}
