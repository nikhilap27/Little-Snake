import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music as MusicIcon } from 'lucide-react';
import { TRACKS } from '../constants';

const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  
  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.log('Playback blocked', e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleEnded = () => {
    skipForward();
  };

  const skipForward = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setProgress(0);
  };

  const skipBack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setProgress(0);
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (audioRef.current) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const pct = x / rect.width;
      audioRef.current.currentTime = pct * audioRef.current.duration;
    }
  };

  return (
    <div className="w-full max-w-sm flex flex-col bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl relative overflow-hidden group">
      {/* Decorative Blur */}
      <div className="absolute -top-24 -left-24 w-48 h-48 bg-cyan-500/20 rounded-full blur-3xl group-hover:bg-cyan-500/30 transition-all duration-700"></div>
      <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-rose-500/20 rounded-full blur-3xl group-hover:bg-rose-500/30 transition-all duration-700"></div>

      <audio 
        ref={audioRef} 
        src={currentTrack.url} 
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />

      <div className="relative z-10 flex flex-col items-center">
        <div className="relative mb-6">
          <motion.div 
            key={currentTrack.id}
            initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            className="w-48 h-48 rounded-xl overflow-hidden shadow-[0_0_30px_rgba(0,0,0,0.5)] border-2 border-slate-800"
          >
            <img 
              src={currentTrack.cover} 
              alt={currentTrack.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          {isPlaying && (
            <div className="absolute -bottom-3 -right-3 w-12 h-12 bg-cyan-500 rounded-full flex items-center justify-center animate-bounce shadow-lg shadow-cyan-500/50">
              <MusicIcon className="text-white" size={20} />
            </div>
          )}
        </div>

        <div className="w-full text-center mb-6">
          <motion.h3 
            key={currentTrack.title}
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-xl font-bold text-white mb-1 tracking-tight"
          >
            {currentTrack.title}
          </motion.h3>
          <p className="text-slate-400 text-sm font-mono uppercase tracking-widest">{currentTrack.artist}</p>
        </div>

        <div className="w-full mb-8 px-2">
          <div 
            className="h-1.5 w-full bg-slate-800 rounded-full cursor-pointer group/progress relative overflow-hidden"
            onClick={handleProgressClick}
          >
            <div 
              className="absolute left-0 top-0 h-full bg-gradient-to-r from-cyan-500 to-cyan-300 rounded-full transition-all duration-100 ease-linear shadow-[0_0_10px_rgba(6,182,212,0.5)]"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        <div className="flex items-center gap-8 text-white">
          <button 
            onClick={skipBack}
            className="p-2 hover:text-cyan-400 transition-colors transform active:scale-90"
          >
            <SkipBack size={28} />
          </button>
          
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-16 h-16 bg-white text-slate-950 rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-xl shadow-white/10"
          >
            {isPlaying ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" className="ml-1" />}
          </button>

          <button 
            onClick={skipForward}
            className="p-2 hover:text-cyan-400 transition-colors transform active:scale-90"
          >
            <SkipForward size={28} />
          </button>
        </div>

        <div className="mt-8 flex items-center gap-3 text-slate-500">
          <Volume2 size={16} />
          <div className="w-24 h-1 bg-slate-800 rounded-full relative overflow-hidden">
            <div className="absolute left-0 top-0 h-full w-2/3 bg-slate-600 rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MusicPlayer;
