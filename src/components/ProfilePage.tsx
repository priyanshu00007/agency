import React, { useState } from 'react';
import { User, Music, Heart, Settings, Edit3, Camera, Award, BarChart3 } from 'lucide-react';
import { motion } from 'framer-motion';

const ProfilePage: React.FC = () => {
    const [activeTab, setActiveTab] = useState('uploads');

    const user = {
        username: 'SYNTHEX',
        bio: 'Audio engineer & visual creator. Making sound visible since 2024.',
        uploads: 142,
        likes: 12400,
        followers: 3200,
        following: 890,
    };

    const tabs = [
        { id: 'uploads', label: 'Uploads', count: 142 },
        { id: 'liked', label: 'Liked', count: 89 },
        { id: 'playlists', label: 'Playlists', count: 12 },
    ];

    return (
        <div className="min-h-screen bg-[#050508] pt-44 lg:pt-56 px-6 lg:px-10 pb-32">
            <div className="max-w-5xl mx-auto">
                {/* Profile Header */}
                <div className="flex flex-col md:flex-row items-start gap-12 mb-20">
                    <div className="relative group">
                        <div className="w-40 h-40 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-[40px] flex items-center justify-center shadow-2xl shadow-indigo-600/30">
                            <span className="text-6xl font-black text-white">S</span>
                        </div>
                        <button className="absolute -bottom-3 -right-3 w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-xl opacity-0 group-hover:opacity-100 transition-opacity">
                            <Camera className="text-black w-5 h-5" />
                        </button>
                    </div>
                    <div className="flex-1">
                        <div className="flex items-center gap-6 mb-4">
                            <h1 className="text-5xl font-black tracking-tighter uppercase">{user.username}</h1>
                            <div className="flex items-center gap-2 px-4 py-1.5 bg-amber-500/10 border border-amber-500/20 rounded-full">
                                <Award className="w-4 h-4 text-amber-400" />
                                <span className="text-[10px] font-black text-amber-400 uppercase tracking-[2px]">Pro Creator</span>
                            </div>
                        </div>
                        <p className="text-zinc-400 text-lg font-medium mb-8 max-w-lg">{user.bio}</p>
                        <div className="flex gap-12 mb-8">
                            {[
                                { label: 'Uploads', value: user.uploads },
                                { label: 'Followers', value: `${(user.followers/1000).toFixed(1)}K` },
                                { label: 'Following', value: user.following },
                                { label: 'Total Likes', value: `${(user.likes/1000).toFixed(1)}K` },
                            ].map(s => (
                                <div key={s.label}>
                                    <p className="text-3xl font-black text-white">{s.value}</p>
                                    <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-[2px]">{s.label}</p>
                                </div>
                            ))}
                        </div>
                        <div className="flex gap-4">
                            <button className="flex items-center gap-3 px-8 py-4 bg-indigo-600 text-white rounded-2xl font-black text-sm uppercase tracking-[2px] shadow-xl shadow-indigo-600/30">
                                <Edit3 size={16} /> Edit Profile
                            </button>
                            <button className="flex items-center gap-3 px-8 py-4 bg-white/5 border border-white/10 text-white rounded-2xl font-black text-sm uppercase tracking-[2px]">
                                <Settings size={16} /> Settings
                            </button>
                        </div>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex gap-2 mb-12 bg-white/5 border border-white/10 p-2 rounded-2xl w-fit">
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`px-8 py-3 rounded-xl font-black text-sm uppercase tracking-[2px] transition-all ${
                                activeTab === tab.id ? 'bg-indigo-600 text-white shadow-lg' : 'text-zinc-500 hover:text-white hover:bg-white/5'
                            }`}
                        >
                            {tab.label} <span className="text-xs ml-2 opacity-60">{tab.count}</span>
                        </button>
                    ))}
                </div>

                {/* Content Area */}
                <div className="bg-[#0c0c12] border border-dashed border-white/10 rounded-[48px] p-32 text-center">
                    <div className="w-24 h-24 bg-white/5 rounded-[32px] flex items-center justify-center mx-auto mb-10">
                        <BarChart3 className="text-zinc-600 w-10 h-10" />
                    </div>
                    <h3 className="text-2xl font-black text-white mb-4 tracking-tight uppercase">
                        {activeTab === 'uploads' ? 'Your Tracks' : activeTab === 'liked' ? 'Liked Tracks' : 'Your Playlists'}
                    </h3>
                    <p className="text-zinc-500 max-w-sm mx-auto font-medium">Content will be loaded from the database when connected.</p>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;
