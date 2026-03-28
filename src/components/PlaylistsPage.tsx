import React, { useState, useEffect } from 'react';
import { Plus, Music, MoreVertical, Lock, Globe, Play, Disc3, X, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';
import { playlistService } from '../services/api';
import { useAuth } from '../context/AuthContext';

const PlaylistsPage: React.FC = () => {
    const [showCreate, setShowCreate] = useState(false);
    const [playlists, setPlaylists] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [creating, setCreating] = useState(false);
    const { isAuthenticated } = useAuth();
    
    const [newPlaylist, setNewPlaylist] = useState({
        name: '',
        description: '',
        is_public: true
    });

    const colors = [
        'from-indigo-600 to-purple-600',
        'from-orange-500 to-red-600',
        'from-emerald-500 to-teal-600',
        'from-pink-500 to-rose-600',
        'from-amber-500 to-yellow-600',
        'from-cyan-500 to-blue-600'
    ];

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!isAuthenticated) return toast.error('Please login to create playlists');
        setCreating(true);
        try {
            const { data } = await playlistService.create(newPlaylist);
            setPlaylists([data, ...playlists]);
            setShowCreate(false);
            setNewPlaylist({ name: '', description: '', is_public: true });
            toast.success('Playlist created successfully!');
        } catch (err) {
            toast.error('Failed to create playlist');
        } finally {
            setCreating(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#050508] pt-44 lg:pt-56 px-6 lg:px-10 pb-32">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-20">
                    <div>
                        <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 mb-8">
                            <Disc3 className="w-4 h-4 text-purple-400" />
                            <span className="text-[11px] font-black uppercase tracking-[3px] text-purple-400">{playlists.length} Collections</span>
                        </div>
                        <h1 className="text-6xl lg:text-8xl font-black tracking-tighter uppercase leading-[0.9]">
                            YOUR <br /><span className="text-transparent bg-clip-text bg-linear-to-r from-purple-400 to-pink-500">PLAYLISTS</span>
                        </h1>
                    </div>
                    <button 
                        onClick={() => setShowCreate(true)}
                        className="flex items-center gap-3 px-10 py-5 bg-indigo-600 text-white rounded-2xl font-black text-sm uppercase tracking-[2px] shadow-2xl shadow-indigo-600/30 hover:scale-105 transition-all"
                    >
                        <Plus size={20} /> NEW PLAYLIST
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {playlists.length === 0 && !loading && (
                        <div className="col-span-full py-32 text-center bg-white/5 border border-dashed border-white/10 rounded-[48px]">
                             <Disc3 className="w-16 h-16 text-zinc-700 mx-auto mb-6" />
                             <p className="text-zinc-500 font-bold uppercase tracking-[2px]">No playlists found. Create one to get started.</p>
                        </div>
                    )}
                    {playlists.map((pl, i) => (
                        <motion.div
                            key={pl.id}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="group relative bg-[#0c0c12] border border-white/10 rounded-[40px] overflow-hidden hover:border-white/20 transition-all duration-500 cursor-pointer"
                        >
                            <div className={`aspect-4/3 bg-linear-to-br ${colors[i % colors.length]} relative overflow-hidden`}>
                                <div className="absolute inset-0 bg-black/20" />
                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                    <div className="w-20 h-20 bg-white/20 backdrop-blur-xl rounded-full flex items-center justify-center border border-white/20">
                                        <Play className="text-white fill-current ml-1 w-8 h-8" />
                                    </div>
                                </div>
                                <div className="absolute bottom-6 left-8 right-8">
                                    <div className="flex items-center gap-2 mb-3">
                                        {pl.is_public ? <Globe size={14} className="text-white/60" /> : <Lock size={14} className="text-white/60" />}
                                        <span className="text-white/60 text-[10px] font-bold uppercase tracking-[2px]">{pl.is_public ? 'Public' : 'Private'}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="p-8">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="text-xl font-black text-white tracking-tight uppercase mb-2 line-clamp-1">{pl.name}</h3>
                                        <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-[2px]">{pl.song_count || 0} tracks • {pl.description || 'No description'}</p>
                                    </div>
                                    <button className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center hover:bg-white/10 transition-all text-zinc-500">
                                        <MoreVertical size={18} />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Create Modal */}
            <AnimatePresence>
                {showCreate && (
                    <div className="fixed inset-0 z-200 flex items-center justify-center p-6">
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowCreate(false)} className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
                        <motion.form 
                            onSubmit={handleCreate}
                            initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
                            className="relative w-full max-w-lg bg-[#0c0c12] border border-white/10 rounded-[40px] p-10 overflow-hidden"
                        >
                            <h2 className="text-3xl font-black mb-8 uppercase tracking-tight">Create New Collection</h2>
                            <div className="space-y-6 mb-10">
                                <div>
                                    <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-[2px] mb-3">Playlist Name</label>
                                    <input 
                                        type="text" required
                                        value={newPlaylist.name}
                                        onChange={e => setNewPlaylist({...newPlaylist, name: e.target.value})}
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 px-6 font-bold focus:outline-none focus:border-indigo-500 transition-all uppercase tracking-wider text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-[2px] mb-3">Description</label>
                                    <textarea 
                                        rows={3}
                                        value={newPlaylist.description}
                                        onChange={e => setNewPlaylist({...newPlaylist, description: e.target.value})}
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 px-6 font-bold focus:outline-none focus:border-indigo-500 transition-all uppercase tracking-wider text-sm resize-none"
                                    />
                                </div>
                                <div className="flex items-center gap-4">
                                    <button 
                                        type="button"
                                        onClick={() => setNewPlaylist({...newPlaylist, is_public: !newPlaylist.is_public})}
                                        className={`flex-1 py-4 rounded-xl font-bold text-xs uppercase tracking-[2px] border transition-all ${newPlaylist.is_public ? 'bg-indigo-600/10 border-indigo-500 text-indigo-400' : 'bg-white/5 border-white/10 text-zinc-500'}`}
                                    >
                                        Public
                                    </button>
                                    <button 
                                        type="button"
                                        onClick={() => setNewPlaylist({...newPlaylist, is_public: !newPlaylist.is_public})}
                                        className={`flex-1 py-4 rounded-xl font-bold text-xs uppercase tracking-[2px] border transition-all ${!newPlaylist.is_public ? 'bg-rose-600/10 border-rose-500 text-rose-400' : 'bg-white/5 border-white/10 text-zinc-500'}`}
                                    >
                                        Private
                                    </button>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <button type="button" onClick={() => setShowCreate(false)} className="flex-1 py-5 bg-white/5 text-white rounded-2xl font-black text-sm uppercase tracking-[2px]">Cancel</button>
                                <button type="submit" disabled={creating} className="flex-1 py-5 bg-indigo-600 text-white rounded-2xl font-black text-sm uppercase tracking-[2px] shadow-xl shadow-indigo-600/30 flex items-center justify-center gap-2">
                                    {creating ? <Loader2 className="animate-spin" /> : 'Create Now'}
                                </button>
                            </div>
                        </motion.form>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default PlaylistsPage;
