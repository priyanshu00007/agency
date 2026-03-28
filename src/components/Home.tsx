import React, { useEffect, useRef } from 'react';
import { Play, ChevronRight, Sparkles, Zap, Music, BarChart3, Globe, Layers, Cpu, Shield, Users } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

interface HomeProps {
  onStartVisualizing: () => void;
}

const Home: React.FC<HomeProps> = ({ onStartVisualizing }) => {
  const heroRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // GSAP Reveal Animations
    if (textRef.current) {
      gsap.fromTo(textRef.current.children, 
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, stagger: 0.15, ease: "expo.out" }
      );
    }

    // Scroll Animations
    if (cardsRef.current) {
        gsap.from(cardsRef.current.children, {
            scrollTrigger: {
                trigger: cardsRef.current,
                start: "top 80%",
            },
            y: 50,
            opacity: 0,
            duration: 1,
            stagger: 0.1,
            ease: "power2.out"
        });
    }

    const ctx = gsap.context(() => {
        gsap.to(".parallax-bg", {
            scrollTrigger: {
                trigger: ".parallax-bg",
                scrub: true
            },
            y: 200,
            ease: "none"
        });
    });

    return () => ctx.revert();
  }, []);

  const stats = [
    { icon: Music, label: 'Audio Formats', value: '50+' },
    { icon: BarChart3, label: 'Visualizer Modes', value: '50+' },
    { icon: Globe, label: 'Global Users', value: '100K+' },
    { icon: Zap, label: 'Real-time FPS', value: '60' }
  ];

  const features = [
    { icon: Layers, title: "Multi-layered Rendering", desc: "Advanced pixel shaders and vertex manipulation for stunning results." },
    { icon: Cpu, title: "AI Energy Detection", desc: "Intelligent beat tracking that syncs perfectly with your music's energy." },
    { icon: Shield, title: "Privacy-Focused", desc: "We process everything on your browser. Your music stays with you." },
    { icon: Users, title: "Social Integrations", desc: "Share your visualizations instantly with the global community." }
  ];

  return (
    <div className="relative min-h-screen bg-[#050505] text-white selection:bg-indigo-500/30 overflow-hidden" ref={heroRef}>
      
      {/* Dynamic Background Mesh */}
      <div className="fixed inset-0 pointer-events-none z-0 parallax-bg opacity-40">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-600/20 blur-[180px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-600/20 blur-[180px] rounded-full animate-pulse-delay" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(20,20,30,0),rgba(5,5,8,1))] z-10" />
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMjAwIDIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iMC42NSIgbnVtT2N0YXZlcz0iMyIgc3RpdGNoVGlsZXM9InN0aXRjaCIvPjwvZmlsdGVyPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbHRlcj0idXJsKCNhKSIgb3BhY2l0eT0iLjIiLz48L3N2Zz4=')] opacity-20 pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-size-[60px_60px] opacity-10" />

      {/* Hero Content */}
      <section className="relative z-10 pt-44 lg:pt-56 pb-20 px-6 lg:px-10 max-w-7xl mx-auto flex flex-col items-center">
        
        <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} 
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-3xl mb-12 shadow-2xl"
        >
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-[11px] font-black uppercase tracking-[3px] text-zinc-400">Powered by WebGPU Technology</span>
        </motion.div>

        <h1 className="text-center mb-12" ref={textRef}>
          <span className="block text-6xl md:text-8xl lg:text-[140px] font-black leading-[0.8] tracking-[-0.05em] text-transparent bg-clip-text bg-linear-to-b from-white to-zinc-600">
            VISUALIZE
          </span>
          <span className="block text-6xl md:text-8xl lg:text-[140px] font-black leading-[0.8] tracking-[-0.05em] text-transparent bg-clip-text bg-linear-to-r from-indigo-400 via-purple-400 to-pink-500 mt-2">
            THE SOUND
          </span>
        </h1>

        <motion.p 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-center text-zinc-400 text-lg md:text-2xl max-w-3xl leading-relaxed font-medium mb-16"
        >
          Transform your music into a living, breathing cinematic experience. 
          Experience real-time reactive motion with our 50+ cutting-edge visualizer engines.
        </motion.p>

        <div className="flex flex-col sm:flex-row items-center gap-6 mb-32">
          <button 
            onClick={onStartVisualizing}
            className="group relative px-12 py-5 bg-indigo-600 text-white rounded-2xl font-black text-xl hover:scale-105 transition-all duration-500 shadow-2xl shadow-indigo-600/40"
          >
            <span className="relative z-10 flex items-center gap-3">
              START CREATING NOW <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
          <button className="px-12 py-5 bg-white/5 border border-white/10 rounded-2xl font-black text-xl hover:bg-white/10 transition-all backdrop-blur-xl">
             WATCH SHOWCASE
          </button>
        </div>

        {/* Dynamic Display Card */}
        <div className="w-full relative group">
          <div className="absolute inset-0 bg-linear-to-r from-indigo-500 to-purple-600 rounded-[40px] blur-3xl opacity-20 group-hover:opacity-30 transition-opacity duration-1000" />
          <div className="relative aspect-16/8 bg-[#0c0c12] border border-white/10 rounded-[40px] overflow-hidden shadow-2xl">
             <div className="absolute inset-0 flex items-center justify-center">
                 <div className="flex items-end gap-3 h-44">
                    {[...Array(15)].map((_, i) => (
                        <motion.div 
                            key={i}
                            animate={{ height: [20, 100 + Math.random()*80, 20] }}
                            transition={{ repeat: Infinity, duration: 0.5 + Math.random(), ease: "easeInOut" }}
                            className="w-4 bg-linear-to-t from-indigo-500 via-purple-500 to-pink-500 rounded-full"
                        />
                    ))}
                 </div>
             </div>
             <div className="absolute inset-0 bg-linear-to-t from-black via-transparent to-transparent opacity-80" />
             <div className="absolute bottom-12 left-12 right-12 flex items-end justify-between">
                <div>
                   <h3 className="text-4xl font-black text-white mb-2 tracking-tighter">NEON DREAMS</h3>
                   <p className="text-zinc-500 font-bold uppercase tracking-[2px]">Premium Visual Engine v4.0</p>
                </div>
                <div className="flex gap-4">
                  <div className="px-6 py-3 bg-white/10 border border-white/10 rounded-xl font-bold flex items-center gap-2">
                    <Zap className="w-4 h-4 text-amber-400" /> ULTRA SETTINGS
                  </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative z-10 py-32 px-10 bg-[#08080c] border-y border-white/5">
         <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-12">
            {stats.map((s, i) => (
                <div key={i} className="flex flex-col items-center">
                   <div className="w-20 h-20 bg-white/5 border border-white/10 rounded-3xl flex items-center justify-center mb-6">
                      <s.icon className="w-8 h-8 text-indigo-400" />
                   </div>
                   <h4 className="text-5xl font-black mb-2 tracking-[-0.05em]">{s.value}</h4>
                   <p className="text-zinc-500 font-bold uppercase tracking-[2px] text-xs text-center">{s.label}</p>
                </div>
            ))}
         </div>
      </section>

      {/* Features Detail Section */}
      <section className="relative z-10 py-44 px-10" ref={cardsRef}>
         <div className="max-w-7xl mx-auto">
            <div className="text-center mb-24">
               <h2 className="text-5xl lg:text-7xl font-black tracking-tight mb-8">NEXT-GEN TECHNOLOGY</h2>
               <p className="text-zinc-400 text-xl max-w-2xl mx-auto leading-relaxed">Everything you need to create world-class music visualizations in your browser.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
               {features.map((f, i) => (
                    <div key={i} className="group p-10 bg-white/5 border border-white/10 rounded-[32px] hover:bg-white/10 transition-all duration-500">
                        <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center mb-8 shadow-xl">
                            <f.icon className="text-white w-8 h-8" />
                        </div>
                        <h3 className="text-2xl font-black text-white mb-4 tracking-tight">{f.title}</h3>
                        <p className="text-zinc-500 leading-relaxed font-medium">{f.desc}</p>
                    </div>
               ))}
            </div>
         </div>
      </section>

      {/* Footer-ish CTA */}
      <section className="relative z-10 py-44 px-10 bg-indigo-600">
          <div className="max-w-5xl mx-auto text-center">
              <h2 className="text-6xl md:text-8xl font-black text-white mb-12 tracking-tighter">READY TO SYNC?</h2>
              <button onClick={onStartVisualizing} className="px-16 py-7 bg-white text-indigo-600 rounded-3xl font-black text-2xl hover:scale-105 transition-all shadow-2xl">
                  GET STARTED FREE
              </button>
          </div>
      </section>

      <style>{`
        @keyframes pulse-delay {
          0%, 100% { transform: scale(1); opacity: 0.4; }
          50% { transform: scale(1.1); opacity: 0.6; }
        }
        .animate-pulse-delay {
          animation: pulse-delay 4s infinite 2s;
        }
      `}</style>
    </div>
  );
};

export default Home;
