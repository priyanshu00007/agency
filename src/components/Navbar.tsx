import React, { useState, useEffect } from 'react';
import { Music, Menu, X, ChevronDown, User, Library, Compass, Users, LogOut } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

interface NavbarProps {
  onAuth: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onAuth }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, logout, isAuthenticated } = useAuth();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '/', icon: Music },
    { name: 'Library', href: '/library', icon: Library },
    { name: 'Playlists', href: '/playlists', icon: Compass },
    { name: 'Explore', href: '/explore', icon: Users },
    { name: 'Community', href: '/community', icon: Users },
    { name: 'Features', href: '/features', dropdown: ['Visualizer Engines', 'Audio Processing', 'Performance'] }
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className={`fixed top-0 left-0 right-0 z-100 transition-all duration-500 ${
      scrolled ? 'py-4 backdrop-blur-2xl bg-black/50 border-white/10' : 'py-8 bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-4 group">
            <div className="w-12 h-12 bg-linear-to-br from-[#6366f1] via-[#a855f7] to-[#ec4899] rounded-2xl flex items-center justify-center shadow-xl shadow-indigo-500/20 group-hover:scale-110 transition-transform duration-500">
               <Music className="text-white w-6 h-6" />
            </div>
            <div>
              <span className="text-2xl font-black tracking-tighter text-white">VibeVision</span>
              <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-[2px]">Audio Intelligence</p>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-4 bg-white/5 border border-white/10 p-2 rounded-2xl backdrop-blur-md">
            {navItems.map((item) => (
              <div key={item.name} className="relative group">
                <Link
                  to={item.href || '#'}
                  className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                    item.href && isActive(item.href) 
                    ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' 
                    : 'text-zinc-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.name}
                  {item.dropdown && <ChevronDown className="w-4 h-4" />}
                </Link>
                
                <AnimatePresence>
                {item.dropdown && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    className="absolute top-full left-0 mt-3 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-500"
                  >
                    <div className="bg-[#0f0f13] border border-white/10 p-3 rounded-2xl shadow-2xl backdrop-blur-3xl">
                      {item.dropdown.map((sub) => (
                        <a key={sub} href="#" className="block px-4 py-3 text-sm text-zinc-500 hover:text-white hover:bg-white/5 rounded-xl transition-all">
                          {sub}
                        </a>
                      ))}
                    </div>
                  </motion.div>
                )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-4">
             {isAuthenticated ? (
               <div className="flex items-center gap-4">
                 <Link to="/profile" className="flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-2.5 rounded-2xl hover:bg-white/10 transition-all">
                    <div className="w-8 h-8 rounded-xl bg-indigo-500 flex items-center justify-center font-bold text-xs uppercase">{user?.username.charAt(0)}</div>
                    <span className="text-sm font-bold text-white">{user?.username}</span>
                 </Link>
                 <button onClick={logout} className="w-12 h-12 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center hover:bg-red-500/10 hover:text-red-500 transition-all group" title="Logout">
                    <LogOut className="w-5 h-5" />
                 </button>
               </div>
             ) : (
               <button onClick={onAuth} className="px-8 py-3.5 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-600/30">
                 Login / Register
               </button>
             )}
          </div>

          {/* Mobile Menu Btn */}
          <button className="lg:hidden w-12 h-12 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="w-6 h-6"/> : <Menu className="w-6 h-6"/>}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden mt-8 overflow-hidden rounded-3xl bg-zinc-900/50 border border-white/10 p-4"
          >
            {navItems.map((item) => (
                <Link key={item.name} to={item.href || '#'} className="block px-6 py-4 text-zinc-400 font-bold hover:text-white hover:bg-white/5 rounded-2xl transition-all" onClick={() => setIsOpen(false)}>
                    {item.name}
                </Link>
            ))}
            {!isAuthenticated && (
              <button 
                onClick={() => { onAuth(); setIsOpen(false); }} 
                className="w-full mt-4 py-5 bg-indigo-600 text-white font-bold rounded-2xl"
              >
                Login / Register
              </button>
            )}
          </motion.div>
        )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default Navbar;
