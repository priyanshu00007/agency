import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import UploadPage from './components/UploadPage';
import VisualizerPage from './components/VisualizerPage';
import Features from './components/Features';
import Library from './components/Library';
import PlaylistsPage from './components/PlaylistsPage';
import ExplorePage from './components/ExplorePage';
import CommunityPage from './components/CommunityPage';
import ProfilePage from './components/ProfilePage';
import { Toaster } from 'react-hot-toast';
import Lenis from 'lenis';
import { AnimatePresence, motion } from 'framer-motion';

import { AuthProvider } from './context/AuthContext';
import LoginModal from './components/LoginModal';

const AppContent = () => {
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [visualMode, setVisualMode] = useState('bars');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  const handleFileUpload = (file: File) => {
    setAudioFile(file);
    const url = URL.createObjectURL(file);
    setAudioUrl(url);
    setIsPlaying(true);
    navigate('/visualize');
  };

  const handleUrlSelect = (url: string) => {
    setAudioFile(null); 
    setAudioUrl(url);
    setIsPlaying(true);
    navigate('/visualize');
  };

  const isVisualizer = location.pathname === '/visualize';

  return (
    <AuthProvider>
      <div className="bg-[#050505] min-h-screen text-white font-sans">
        <Toaster position="top-right" toastOptions={{
          style: {
            background: '#111118',
            color: '#fff',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '16px',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '1px',
            fontSize: '12px',
          },
        }} />
        {!isVisualizer && <Navbar onAuth={() => setIsAuthModalOpen(true)} />}
        
        <LoginModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />

        <AnimatePresence mode="wait">
          <motion.div
             key={location.pathname}
             initial={{ opacity: 0, y: 10 }}
             animate={{ opacity: 1, y: 0 }}
             exit={{ opacity: 0, y: -10 }}
             transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <Routes location={location}>
              <Route path="/" element={<Home onStartVisualizing={() => navigate('/upload')} />} />
              <Route path="/features" element={<Features />} />
              <Route path="/library" element={<Library onSongSelect={handleUrlSelect} />} />
              <Route path="/playlists" element={<PlaylistsPage />} />
              <Route path="/explore" element={<ExplorePage />} />
              <Route path="/community" element={<CommunityPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/upload" element={<UploadPage onFileUpload={handleFileUpload} />} />
              <Route path="/visualize" element={
                <VisualizerPage
                  audioFile={audioFile}
                  audioUrl={audioUrl}
                  isPlaying={isPlaying}
                  visualMode={visualMode}
                  onTogglePlayback={() => setIsPlaying(!isPlaying)}
                  onClose={() => navigate('/')}
                  onModeChange={setVisualMode}
                />
              } />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </div>
    </AuthProvider>
  );
};

const App = () => (
  <Router>
    <AppContent />
  </Router>
);

export default App;
