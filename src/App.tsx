import { useState, useCallback } from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Activity, Radio } from 'lucide-react';

export default function App() {
  const [highScore, setHighScore] = useState(0);

  const handleScoreChange = useCallback((score: number) => {
    setHighScore(prev => Math.max(prev, score));
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-4 selection:bg-cyan-500/30 selection:text-cyan-200 overflow-hidden relative">
      {/* Background Grids */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#020617_70%)]"></div>
      </div>

      {/* Floating Particles/Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[128px] animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-rose-500/10 rounded-full blur-[128px] animate-pulse delay-1000"></div>

      <header className="relative z-10 w-full max-w-6xl flex justify-between items-end mb-12 border-b border-slate-800 pb-6 px-4">
        <div>
          <motion.h1 
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="text-5xl font-black italic tracking-tighter uppercase leading-none"
          >
            Neon <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-rose-400 italic">Serenade</span>
          </motion.h1>
          <div className="flex items-center gap-3 mt-2 text-slate-500 font-mono text-xs uppercase tracking-[0.3em]">
            <span className="flex items-center gap-1"><Activity size={12} className="text-cyan-500" /> Pulse Active</span>
            <span className="w-1 h-1 bg-slate-700 rounded-full"></span>
            <span className="flex items-center gap-1"><Radio size={12} className="text-rose-500" /> Frequency Lock</span>
          </div>
        </div>

        <div className="flex flex-col items-end">
          <span className="text-[10px] text-slate-500 uppercase font-mono tracking-widest mb-1">Local High Record</span>
          <motion.div 
            key={highScore}
            initial={{ scale: 1.2, color: '#22d3ee' }}
            animate={{ scale: 1, color: '#f1f5f9' }}
            className="text-4xl font-black font-mono leading-none flex items-center gap-2"
          >
            {highScore.toString().padStart(4, '0')}
          </motion.div>
        </div>
      </header>

      <main className="relative z-10 w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side: Game Info / Decor */}
        <div className="lg:col-span-3 hidden lg:flex flex-col gap-8">
          <div className="p-6 border-l-2 border-slate-800 space-y-4">
            <h4 className="font-mono text-xs uppercase tracking-widest text-cyan-500 font-bold">System Status</h4>
            <div className="space-y-2">
              {[
                { label: 'Latency', val: '12ms', active: true },
                { label: 'Neural Link', val: 'Stable', active: true },
                { label: 'Buffer', val: '98%', active: false },
              ].map((item, i) => (
                <div key={i} className="flex justify-between items-center text-[11px] font-mono">
                  <span className="text-slate-400">{item.label}</span>
                  <span className={item.active ? 'text-cyan-400' : 'text-slate-600'}>{item.val}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="p-6 border-l-2 border-slate-800">
            <p className="text-xs text-slate-500 leading-relaxed font-serif italic">
              "In the grid of time, every move is a note, and every meal is a beat. Stay hungry, stay rhythmic."
            </p>
          </div>
        </div>

        {/* Center: Game */}
        <div className="lg:col-span-6 flex flex-col items-center">
          <SnakeGame onScoreChange={handleScoreChange} />
        </div>

        {/* Right Side: Music Player */}
        <div className="lg:col-span-3 flex justify-center lg:justify-end">
          <MusicPlayer />
        </div>
      </main>

      {/* Footer Meta */}
      <footer className="mt-20 relative z-10 w-full max-w-6xl border-t border-slate-800 pt-8 px-4 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-mono text-slate-600 uppercase tracking-widest">
        <div className="flex items-center gap-6">
          <span>Build: Alpha-09</span>
          <span>© 2026 AI Oracle Systems</span>
        </div>
        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-cyan-500 transition-colors">Documentation</a>
          <a href="#" className="hover:text-cyan-500 transition-colors">Terminals</a>
          <a href="#" className="hover:text-cyan-500 transition-colors">Neural Log</a>
        </div>
      </footer>
    </div>
  );
}

