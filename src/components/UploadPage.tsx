import React, { useState, useRef } from 'react';
import { Upload, Layers, Monitor, Music, Check, Loader2, Sparkles, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';
import { songService } from '../services/api';
import { useNavigate } from 'react-router-dom';

interface UploadPageProps {
  onFileUpload: (file: File) => void;
}

const UploadPage: React.FC<UploadPageProps> = ({ onFileUpload }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) processFile(selectedFile);
  };

  const processFile = (file: File) => {
    if (!file.type.startsWith('audio/')) {
      toast.error('Only audio files are supported!');
      return;
    }
    setFile(file);
    toast.success(`${file.name} selected!`);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files?.[0];
    if (droppedFile) processFile(droppedFile);
  };

  const handleStart = async () => {
    if (!file) {
      toast.error('Please select a file first');
      return;
    }
    
    setIsUploading(true);
    setUploadProgress(0);

    const formData = new FormData();
    formData.append('audio', file);
    formData.append('title', file.name.split('.')[0]);
    formData.append('artist', 'Unknown Artist');
    formData.append('album', 'Single');

    try {
      // Simulate progress for UI
      const interval = setInterval(() => {
        setUploadProgress(prev => Math.min(prev + 10, 95));
      }, 200);

      await songService.upload(formData);
      clearInterval(interval);
      setUploadProgress(100);
      
      toast.success('Upload complete! Visualizing now...');
      onFileUpload(file); // Trigger visualization
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Upload failed');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050508] pt-44 lg:pt-56 px-6 lg:px-10 pb-32 overflow-hidden relative">
      
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-600/10 blur-[200px] rounded-full translate-x-1/2 -translate-y-1/2 -z-10" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-600/10 blur-[150px] rounded-full -translate-x-1/2 translate-y-1/2 -z-10" />

      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-16 items-start">
        
        {/* Left Info Column */}
        <div className="flex-1">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-8"
          >
            <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 mb-10 shadow-lg">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                <span className="text-[11px] font-black uppercase tracking-[3px] text-indigo-400">Next-Gen Upload Engine</span>
            </div>
            <h1 className="text-6xl lg:text-8xl font-black mb-8 tracking-tighter leading-[0.9]">
                TRANSFORM <br /> 
                <span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-400 to-purple-500">YOUR ENERGY</span>
            </h1>
            <p className="text-zinc-400 text-xl max-w-lg leading-relaxed font-medium mb-12">
               Upload your high-fidelity audio tracks and watch our neural-visualization engine synchronize perfectly with every beat.
            </p>

            <div className="space-y-6">
               {[
                 { icon: Music, title: "Lossless Audio Support", desc: "FLAC, WAV, and high-bitrate MP3 rendering." },
                 { icon: Layers, title: "Neural Synchronization", desc: "AI-driven beat mapping for precise visual feedback." },
                 { icon: Monitor, title: "4K Export Ready", desc: "Render and download in stunning ultra-high resolution." }
               ].map((item, i) => (
                 <div key={i} className="flex gap-6 items-start group">
                    <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center group-hover:bg-white/10 transition-colors shrink-0">
                        <item.icon className="text-zinc-400 group-hover:text-indigo-400 transition-colors w-6 h-6" />
                    </div>
                    <div>
                        <h4 className="font-black text-white text-lg tracking-tight mb-1 uppercase">{item.title}</h4>
                        <p className="text-zinc-500 text-sm leading-relaxed font-medium">{item.desc}</p>
                    </div>
                 </div>
               ))}
            </div>
          </motion.div>
        </div>

        {/* Right Upload Column */}
        <div className="w-full lg:w-[500px] shrink-0">
           <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={onDrop}
                className={`relative group bg-[#0c0c12] border-2 border-dashed rounded-[48px] p-12 flex flex-col items-center justify-center text-center transition-all duration-500 ${
                    isDragging ? 'border-indigo-500 bg-indigo-500/5 scale-[1.02]' : 'border-white/10 hover:border-white/20'
                }`}
           >
                <div className="absolute inset-0 bg-linear-to-br from-indigo-500/5 to-purple-600/5 -z-10 group-hover:opacity-100 opacity-0 transition-opacity rounded-[48px]" />
                
                <div className={`w-24 h-24 rounded-[32px] flex items-center justify-center mb-10 transition-all duration-500 ${
                    file ? 'bg-indigo-600 shadow-2xl shadow-indigo-600/40' : 'bg-white/5 group-hover:bg-white/10'
                }`}>
                    {file ? <Check className="text-white w-10 h-10" /> : <Upload className="text-zinc-500 group-hover:text-indigo-400 w-10 h-10" />}
                </div>

                <h3 className="text-2xl font-black text-white mb-2 tracking-tight uppercase">
                    {file ? file.name : "DRAG & DROP AUDIO"}
                </h3>
                <p className="text-zinc-500 font-bold uppercase tracking-[2px] text-xs mb-10">
                    {file ? `${(file.size / 1024 / 1024).toFixed(2)} MB` : "SUPPORTED: MP3, WAV, AAC, FLAC (MAX 100MB)"}
                </p>
                
                <div className="flex flex-col gap-4 w-full">
                    <button 
                        onClick={() => fileInputRef.current?.click()}
                        className="w-full py-5 bg-white/5 border border-white/10 rounded-3xl font-black hover:bg-white/10 transition-all uppercase tracking-[2px] text-sm"
                    >
                        Browse System
                        <input type="file" ref={fileInputRef} className="hidden" accept="audio/*" onChange={handleFileChange} />
                    </button>
                    
                    <button 
                        onClick={handleStart}
                        disabled={!file || isUploading}
                        className={`w-full py-5 rounded-3xl font-black transition-all flex items-center justify-center gap-3 uppercase tracking-[2px] text-sm ${
                            file && !isUploading 
                            ? 'bg-indigo-600 text-white shadow-2xl shadow-indigo-600/30 hover:scale-[1.02]' 
                            : 'bg-zinc-800 text-zinc-500 cursor-not-allowed opacity-50'
                        }`}
                    >
                        {isUploading ? (
                            <> <Loader2 className="animate-spin" /> INITIALIZING ENGINE... </>
                        ) : (
                            <> ANALYZE & SYNC <ChevronRight size={18}/> </>
                        )}
                    </button>
                </div>

                {isUploading && (
                    <motion.div 
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                        className="mt-8 space-y-3 w-full"
                    >
                        <div className="flex justify-between text-xs font-bold text-zinc-500 uppercase tracking-widest">
                            <span>Processing Neural Map</span>
                            <span>{uploadProgress}%</span>
                        </div>
                        <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                            <motion.div 
                                initial={{ width: 0 }} animate={{ width: `${uploadProgress}%` }}
                                className="h-full bg-indigo-500" 
                            />
                        </div>
                    </motion.div>
                )}
           </motion.div>

           <div className="mt-10 px-8 flex items-center gap-6">
                <div className="flex -space-x-4">
                    {[1,2,3,4].map(i => (
                        <div key={i} className="w-10 h-10 rounded-full border-2 border-[#050508] bg-zinc-800 flex items-center justify-center text-[10px] font-black">{i}</div>
                    ))}
                </div>
                <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-[2px]">Trusted by 12,000+ top independent producers</p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default UploadPage;
