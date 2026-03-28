import React from 'react';
import { Compass, TrendingUp, Music, Headphones, ArrowRight, Play, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const ExplorePage: React.FC = () => {
    const genres = [
        { name: 'Electronic', color: 'from-blue-600 to-cyan-500', count: '2.4K' },
        { name: 'Hip Hop', color: 'from-orange-600 to-yellow-500', count: '1.8K' },
        { name: 'Ambient', color: 'from-emerald-600 to-teal-400', count: '950' },
        { name: 'Rock', color: 'from-red-600 to-pink-500', count: '1.2K' },
        { name: 'Jazz', color: 'from-amber-600 to-orange-400', count: '780' },
        { name: 'Classical', color: 'from-purple-600 to-indigo-400', count: '620' },
        { name: 'Lo-Fi', color: 'from-pink-600 to-rose-400', count: '3.1K' },
        { name: 'Synthwave', color: 'from-violet-600 to-fuchsia-400', count: '1.5K' },
    ];

    const trending = [
        { title: 'Midnight Protocol', artist: 'SYNTHEX', plays: '245K' },
        { title: 'Neural Cascade', artist: 'DATAFLOW', plays: '189K' },
        { title: 'Quantum Break', artist: 'ZERØGRAVITY', plays: '156K' },
        { title: 'Digital Horizon', artist: 'NEONWAVE', plays: '134K' },
        { title: 'Crystal Frequencies', artist: 'PRISM', plays: '98K' },
    ];

    return (
        <div className="min-h-screen bg-[#050508] pt-44 lg:pt-56 px-6 lg:px-10 pb-32">
            <div className="max-w-7xl mx-auto">
                <div className="mb-20">
                    <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-8">
                        <Compass className="w-4 h-4 text-emerald-400" />
                        <span className="text-[11px] font-black uppercase tracking-[3px] text-emerald-400">Discovery Engine</span>
                    </div>
                    <h1 className="text-6xl lg:text-8xl font-black tracking-tighter uppercase leading-[0.9]">
                        EXPLORE <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">NEW SOUNDS</span>
                    </h1>
                </div>

                {/* Genre Grid */}
                <div className="mb-32">
                    <h2 className="text-2xl font-black uppercase tracking-[4px] text-zinc-400 mb-12">BROWSE BY GENRE</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {genres.map((genre, i) => (
                            <motion.div
                                key={genre.name}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: i * 0.05 }}
                                className={`group relative aspect-square bg-gradient-to-br ${genre.color} rounded-[32px] p-8 flex flex-col justify-between cursor-pointer hover:scale-105 transition-transform duration-500 overflow-hidden`}
                            >
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                                <div className="relative z-10">
                                    <Headphones className="w-8 h-8 text-white/80 mb-4" />
                                </div>
                                <div className="relative z-10">
                                    <h3 className="text-2xl font-black text-white tracking-tight">{genre.name}</h3>
                                    <p className="text-white/60 text-xs font-bold uppercase tracking-[2px]">{genre.count} tracks</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Trending Section */}
                <div>
                    <div className="flex items-center justify-between mb-12">
                        <h2 className="text-2xl font-black uppercase tracking-[4px] text-zinc-400 flex items-center gap-4">
                            <TrendingUp className="text-rose-500" /> TRENDING NOW
                        </h2>
                        <button className="flex items-center gap-2 text-indigo-400 font-bold text-sm uppercase tracking-[2px] hover:gap-4 transition-all">
                            View All <ArrowRight size={16} />
                        </button>
                    </div>
                    <div className="space-y-4">
                        {trending.map((track, i) => (
                            <motion.div
                                key={track.title}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="group flex items-center justify-between bg-[#0c0c12] border border-white/5 rounded-3xl px-8 py-6 hover:border-white/15 hover:bg-[#111118] transition-all duration-300 cursor-pointer"
                            >
                                <div className="flex items-center gap-8">
                                    <span className="text-3xl font-black text-zinc-700 w-12">{String(i + 1).padStart(2, '0')}</span>
                                    <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-indigo-600 transition-colors duration-300">
                                        <Play className="text-zinc-500 group-hover:text-white fill-current ml-1 w-6 h-6 transition-colors" />
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-black text-white tracking-tight uppercase">{track.title}</h4>
                                        <p className="text-zinc-500 text-xs font-bold uppercase tracking-[2px]">{track.artist}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-8">
                                    <span className="text-zinc-500 font-bold text-sm uppercase tracking-wider">{track.plays} plays</span>
                                    <Sparkles className="text-zinc-600 w-5 h-5" />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ExplorePage;
