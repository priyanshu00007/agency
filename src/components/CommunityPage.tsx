import React from 'react';
import { Users, Heart, Upload, TrendingUp, Award, Music, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

const CommunityPage: React.FC = () => {
    const activity = [
        { user: 'SYNTHEX', action: 'uploaded a new track', item: 'Midnight Protocol', time: '2m ago', icon: Upload },
        { user: 'PRISM', action: 'liked', item: 'Neural Cascade', time: '5m ago', icon: Heart },
        { user: 'NEONWAVE', action: 'created a playlist', item: 'Synthwave Essentials', time: '12m ago', icon: Music },
        { user: 'ZERØGRAVITY', action: 'uploaded a new track', item: 'Quantum Break', time: '18m ago', icon: Upload },
        { user: 'DATAFLOW', action: 'liked', item: 'Crystal Frequencies', time: '25m ago', icon: Heart },
    ];

    const leaderboard = [
        { rank: 1, user: 'SYNTHEX', uploads: 142, likes: '12.4K', badge: '🏆' },
        { rank: 2, user: 'PRISM', uploads: 98, likes: '8.7K', badge: '🥈' },
        { rank: 3, user: 'NEONWAVE', uploads: 87, likes: '7.2K', badge: '🥉' },
        { rank: 4, user: 'DATAFLOW', uploads: 76, likes: '5.9K', badge: '' },
        { rank: 5, user: 'ZERØGRAVITY', uploads: 64, likes: '4.1K', badge: '' },
    ];

    return (
        <div className="min-h-screen bg-[#050508] pt-44 lg:pt-56 px-6 lg:px-10 pb-32">
            <div className="max-w-7xl mx-auto">
                <div className="mb-20">
                    <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-rose-500/10 border border-rose-500/20 mb-8">
                        <Users className="w-4 h-4 text-rose-400" />
                        <span className="text-[11px] font-black uppercase tracking-[3px] text-rose-400">2,847 Online Now</span>
                    </div>
                    <h1 className="text-6xl lg:text-8xl font-black tracking-tighter uppercase leading-[0.9]">
                        VIBE <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-orange-400">COMMUNITY</span>
                    </h1>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    {/* Activity Feed */}
                    <div className="lg:col-span-2">
                        <h2 className="text-lg font-black uppercase tracking-[4px] text-zinc-400 mb-8">LIVE ACTIVITY</h2>
                        <div className="space-y-4">
                            {activity.map((item, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="flex items-center gap-6 bg-[#0c0c12] border border-white/5 rounded-3xl px-8 py-6 hover:border-white/15 transition-all group cursor-pointer"
                                >
                                    <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-indigo-600/20 transition-colors">
                                        <item.icon className="text-zinc-500 group-hover:text-indigo-400 transition-colors w-6 h-6" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-white font-bold">
                                            <span className="text-indigo-400">{item.user}</span> {item.action} <span className="text-white">{item.item}</span>
                                        </p>
                                        <p className="text-zinc-600 text-xs font-bold uppercase tracking-[2px] mt-1">{item.time}</p>
                                    </div>
                                    <ArrowUpRight className="text-zinc-700 group-hover:text-white transition-colors w-5 h-5 shrink-0" />
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Leaderboard */}
                    <div>
                        <h2 className="text-lg font-black uppercase tracking-[4px] text-zinc-400 mb-8 flex items-center gap-3">
                            <Award className="text-amber-500" /> TOP CREATORS
                        </h2>
                        <div className="bg-[#0c0c12] border border-white/10 rounded-[32px] p-8 space-y-6">
                            {leaderboard.map((user, i) => (
                                <motion.div
                                    key={user.rank}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="flex items-center gap-6 group cursor-pointer"
                                >
                                    <span className="text-2xl font-black text-zinc-700 w-8">{user.badge || user.rank}</span>
                                    <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center text-white font-black text-sm">
                                        {user.user.charAt(0)}
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="text-white font-black text-sm tracking-tight uppercase">{user.user}</h4>
                                        <p className="text-zinc-600 text-[10px] font-bold uppercase tracking-[2px]">{user.uploads} uploads • {user.likes} likes</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CommunityPage;
