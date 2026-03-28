import React, { useRef, useEffect, useState } from 'react';
import { Music, X, Pause, Play, Volume2, Maximize, SkipBack, SkipForward, Layout } from 'lucide-react';
import { VISUALIZER_MODES, CATEGORIES } from '../constants/visualizerModes';
import { VisualizationEngine } from '../utils/visualizationEngine';
import { motion, AnimatePresence } from 'framer-motion';

interface VisualizerPageProps {
  audioFile: File | null;
  audioUrl: string | null;
  isPlaying: boolean;
  visualMode: string;
  onTogglePlayback: () => void;
  onClose: () => void;
  onModeChange: (mode: string) => void;
}

const VisualizerPage: React.FC<VisualizerPageProps> = ({
  audioFile,
  audioUrl,
  isPlaying,
  visualMode,
  onTogglePlayback,
  onClose,
  onModeChange,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioTagRef = useRef<HTMLAudioElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const sourceRef = useRef<MediaElementAudioSourceNode | null>(null);
  const animationRef = useRef<number | null>(null);
  const visualizationEngineRef = useRef<VisualizationEngine | null>(null);
  
  const [showUI, setShowUI] = useState(true);
  const [volume, setVolume] = useState(0.8);
  const [progress, setProgress] = useState(0);

  const initAudio = () => {
    if (!audioContextRef.current && audioTagRef.current) {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      audioContextRef.current = new AudioContextClass();
      analyserRef.current = audioContextRef.current.createAnalyser();
      analyserRef.current.fftSize = 512; // High res for 50 modes
      
      const source = audioContextRef.current.createMediaElementSource(audioTagRef.current);
      source.connect(analyserRef.current);
      analyserRef.current.connect(audioContextRef.current.destination);
      sourceRef.current = source;
    }
  };

  useEffect(() => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (!visualizationEngineRef.current) {
      visualizationEngineRef.current = new VisualizationEngine(canvas);
    }

    let dataArray: Uint8Array = new Uint8Array(128); // fallback size

    const render = () => {
      animationRef.current = requestAnimationFrame(render);

      // Dynamically get buffer from analyser if available
      if (analyserRef.current) {
        const len = analyserRef.current.frequencyBinCount;
        if (dataArray.length !== len) {
          dataArray = new Uint8Array(len);
        }
        analyserRef.current.getByteFrequencyData(dataArray as any);
      }

      // Always render — shows idle animation even before audio plays
      if (visualizationEngineRef.current) {
        visualizationEngineRef.current.render(visualMode, ctx, dataArray);
      }

      if (audioTagRef.current && audioTagRef.current.duration) {
        setProgress((audioTagRef.current.currentTime / audioTagRef.current.duration) * 100);
      }
    };

    render();
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [visualMode]);

  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
      }
    };
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (audioTagRef.current) {
      if (isPlaying) {
        audioTagRef.current.play().catch(e => console.error("Playback failed:", e));
      } else {
        audioTagRef.current.pause();
      }
    }
  }, [isPlaying]);

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = parseFloat(e.target.value);
    setVolume(v);
    if (audioTagRef.current) audioTagRef.current.volume = v;
  };

  const currentModeData = VISUALIZER_MODES.find(m => m.id === visualMode);

  return (
    <div className="fixed inset-0 bg-[#050508] overflow-hidden flex flex-col font-sans select-none">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full cursor-none" onClick={() => setShowUI(!showUI)} />
      
      {/* UI Overlay */}
      <AnimatePresence>
      {showUI && (
        <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="relative z-10 h-full flex flex-col justify-between p-10 pointer-events-none"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between pointer-events-auto">
            <div className="flex items-center gap-6 bg-black/50 backdrop-blur-2xl px-6 py-4 rounded-3xl border border-white/10 shadow-2xl">
              <div className="w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-600/40">
                <Music className="text-white w-7 h-7" />
              </div>
              <div className="max-w-[250px]">
                <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-[2px] mb-1">NOW RENDERING</p>
                <h4 className="text-white font-black truncate text-lg uppercase tracking-tight">{audioFile?.name || 'VIBE_VISION_SYSTEM_V.1'}</h4>
                <p className="text-xs text-indigo-400 font-bold tracking-widest uppercase">{currentModeData?.name || 'Bars'}</p>
              </div>
            </div>

            <div className="flex gap-4">
              <button onClick={() => setShowUI(false)} title="Hide UI [H]" className="w-14 h-14 bg-white/5 backdrop-blur-3xl rounded-2xl border border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition-all">
                <Layout className="w-6 h-6" />
              </button>
              <button 
                onClick={onClose}
                className="w-14 h-14 bg-white/5 backdrop-blur-3xl rounded-2xl border border-white/10 flex items-center justify-center text-white hover:bg-red-500/20 hover:text-red-400 transition-all"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Bottom Bar: Multi-category Sidebar + Player Controls */}
          <div className="flex flex-col md:flex-row items-end justify-between gap-10 mt-auto">
            
            {/* Visualizer Mode Sidebar (Now scrollable and better grouped) */}
            <div className="bg-black/60 backdrop-blur-[40px] p-8 rounded-[40px] border border-white/10 w-full md:w-[450px] pointer-events-auto shadow-2xl overflow-hidden max-h-[70vh] flex flex-col">
              <div className="flex items-center justify-between mb-8">
                  <h3 className="text-sm font-black text-white tracking-[4px] uppercase">RENDER_MODES_v4.2</h3>
                  <div className="flex items-center gap-2">
                     <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
                     <span className="text-[10px] font-bold text-zinc-500">ENGINE_SYNC: OK</span>
                  </div>
              </div>
              
              <div className="overflow-y-auto pr-2 custom-scrollbar flex-1 space-y-10">
                {CATEGORIES.map(category => (
                  <div key={category.id}>
                    <div className="flex items-center gap-3 mb-4 sticky top-0 bg-transparent py-2 backdrop-blur-lg">
                      <span className="text-lg">{category.icon}</span>
                      <p className="text-xs font-black text-zinc-400 uppercase tracking-[2px]">{category.name}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      {VISUALIZER_MODES
                        .filter(mode => mode.category === category.id)
                        .map((mode) => (
                          <button
                            key={mode.id}
                            onClick={() => onModeChange(mode.id)}
                            className={`group relative px-4 py-3.5 rounded-2xl transition-all duration-500 text-left border ${
                              visualMode === mode.id 
                              ? 'bg-indigo-600 border-indigo-500 text-white shadow-xl shadow-indigo-600/30' 
                              : 'bg-white/5 text-zinc-500 border-white/5 hover:border-white/20 hover:bg-white/10'
                            }`}
                          >
                            <span className="font-bold text-[11px] uppercase tracking-wider block mb-0.5">{mode.name}</span>
                            <div className="w-full h-[1px] bg-white/10 mt-2" />
                            {visualMode === mode.id && <motion.div layoutId="active" className="absolute left-0 w-1.5 h-6 bg-white rounded-r-full my-auto inset-y-0" />}
                          </button>
                        ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Premium Mini-Player Center */}
            <div className="flex-1 flex flex-col items-center pointer-events-auto">
                <div className="bg-black/60 backdrop-blur-3xl px-12 py-10 rounded-[48px] border border-white/10 shadow-2xl w-full max-w-xl">
                    <div className="flex flex-col items-center mb-8">
                        <div className="flex items-center gap-10 mb-8">
                            <button className="text-zinc-600 hover:text-white transition-all"><SkipBack size={32}/></button>
                            <button 
                                onClick={() => {
                                  console.log("VIBE_VISION: Start Clicked");
                                  if (audioContextRef.current?.state === 'suspended') {
                                    audioContextRef.current.resume().then(() => console.log("VIBE_VISION: AudioContext Resumed"));
                                  }
                                  initAudio();
                                  onTogglePlayback();
                                }}
                                className="w-24 h-24 bg-white text-black rounded-full flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-2xl shadow-white/20"
                            >
                                {isPlaying ? <Pause className="w-10 h-10 fill-current" /> : <Play className="w-10 h-10 fill-current ml-2" />}
                            </button>
                            <button className="text-zinc-600 hover:text-white transition-all"><SkipForward size={32}/></button>
                        </div>

                        {/* Progress Bar */}
                        <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden cursor-pointer group relative">
                            <div className="h-full bg-gradient-to-r from-indigo-500 to-pink-500 rounded-full transition-all duration-300" style={{ width: `${progress}%` }} />
                        </div>
                    </div>

                    <div className="flex items-center justify-between">
                         <div className="flex items-center gap-4 text-zinc-500">
                             <Volume2 size={20} />
                             <input 
                                type="range" min="0" max="1" step="0.01" 
                                value={volume} onChange={handleVolumeChange}
                                className="w-24 h-1 appearance-none bg-white/10 rounded-full cursor-pointer accent-indigo-500"
                             />
                         </div>
                         <button className="text-zinc-500 hover:text-white transition-all" onClick={() => {
                             if (document.fullscreenElement) document.exitFullscreen();
                             else document.documentElement.requestFullscreen();
                         }}>
                             <Maximize size={20} />
                         </button>
                    </div>
                </div>
            </div>
          </div>
        </motion.div>
      )}
      </AnimatePresence>

      {audioUrl && (
        <audio 
          ref={audioTagRef} 
          src={audioUrl} 
          crossOrigin="anonymous"
          onPlay={() => console.log("VIBE_VISION: Song Playing Successfully")}
          onEnded={() => onTogglePlayback()} 
          className="hidden" 
        />
      )}

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.2); }
      `}</style>
    </div>
  );
};

export default VisualizerPage;
