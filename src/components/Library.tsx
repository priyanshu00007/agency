import React, { useEffect, useState } from 'react';
import { Play, Music, Heart, MoreVertical, Search, Filter, Loader2 } from 'lucide-react';
import { songService } from '../services/api';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

interface Song {
  id: number;
  title: string;
  artist: string;
  album: string;
  cover_art: string;
  file_url: string;
  duration: number;
}

interface LibraryProps {
  onSongSelect: (url: string) => void;
}

const Library: React.FC<LibraryProps> = ({ onSongSelect }) => {
    const [songs, setSongs] = useState<Song[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        fetchSongs();
    }, []);

    const fetchSongs = async () => {
        try {
            const { data } = await songService.getAll();
            setSongs(data);
        } catch (err) {
            toast.error('Failed to access library');
        } finally {
            setLoading(false);
        }
    };

    const handlePlay = (song: Song) => {
        const fullUrl = `http://localhost:5000${song.file_url}`;
        onSongSelect(fullUrl);
        navigate('/visualize');
    };

    const filtered = songs.filter(s => 
        s.title.toLowerCase().includes(search.toLowerCase()) || 
        s.artist.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-[#050508] pt-44 lg:pt-56 px-6 lg:px-10 pb-32">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-20">
                    <div>
                        <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 mb-8">
                             <Music className="w-4 h-4 text-indigo-400" />
                             <span className="text-[11px] font-black uppercase tracking-[3px] text-indigo-400">Database: {songs.length} Tracks</span>
                        </div>
                        <h1 className="text-6xl lg:text-8xl font-black tracking-tighter uppercase leading-[0.9]">
                            REALTIME <br /> <span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-400 to-purple-500">COLLECTION</span>
                        </h1>
                    </div>

                    <div className="flex flex-col md:flex-row gap-4 items-center">
                        <div className="relative w-full md:w-80">
                            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-500 w-5 h-5" />
                            <input 
                                type="text" 
                                placeholder="FILTER REPERTOIRE..." 
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                                className="w-full pl-16 pr-8 py-5 bg-white/5 border border-white/10 rounded-2xl text-sm font-black text-white focus:outline-none focus:border-indigo-500 transition-all uppercase tracking-[2px]"
                            />
                        </div>
                        <button className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center hover:bg-white/10 transition-all text-zinc-400">
                             <Filter size={20} />
                        </button>
                    </div>
                </div>

                {loading ? (
                    <div className="flex flex-col items-center justify-center py-44 gap-6">
                        <Loader2 className="animate-spin text-indigo-500 w-12 h-12" />
                        <p className="text-zinc-500 font-bold uppercase tracking-[4px]">Fetching from MySQL Cluster...</p>
                    </div>
                ) : filtered.length === 0 ? (
                    <div className="bg-[#0c0c12] border border-dashed border-white/10 rounded-[48px] p-32 text-center">
                        <Music className="text-zinc-700 w-16 h-16 mx-auto mb-8" />
                        <h3 className="text-2xl font-black text-white mb-4 tracking-tight uppercase">Empty Repository</h3>
                        <p className="text-zinc-500 max-w-sm mx-auto mb-10 font-medium font-bold uppercase tracking-widest text-[10px]">No active data found in your personal storage.</p>
                        <button onClick={() => navigate('/upload')} className="px-10 py-5 bg-indigo-600 text-white rounded-3xl font-black text-sm uppercase tracking-[3px] shadow-2xl shadow-indigo-600/30">
                            Push First Track
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        <AnimatePresence>
                        {filtered.map((song, i) => (
                            <motion.div 
                                key={song.id}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: i * 0.1 }}
                                onClick={() => handlePlay(song)}
                                className="group relative bg-[#0c0c12] border border-white/10 p-8 rounded-[40px] hover:border-indigo-500/20 hover:bg-[#111118] transition-all duration-500 cursor-pointer"
                            >
                                <div className="relative aspect-square rounded-[32px] overflow-hidden mb-8 shadow-2xl">
                                    <img src={song.cover_art || `https://source.unsplash.com/random/800x800?music,abstract&sig=${song.id}`} alt={song.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                                        <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-2xl shadow-white/30 transform scale-75 group-hover:scale-100 transition-transform duration-500">
                                            <Play className="text-black fill-current ml-2 w-8 h-8" />
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h4 className="text-2xl font-black text-white tracking-tight mb-2 uppercase truncate max-w-[200px]">{song.title}</h4>
                                        <p className="text-zinc-500 font-bold uppercase tracking-[2px] text-[10px]">{song.artist}</p>
                                    </div>
                                    <div className="flex gap-2">
                                        <button className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center hover:bg-white/10 transition-all text-zinc-500">
                                            <MoreVertical size={20} />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                        </AnimatePresence>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Library;
