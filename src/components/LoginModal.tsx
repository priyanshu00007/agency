import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Lock, Mail, Loader2, Sparkles, ChevronRight } from 'lucide-react';
import { authService } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-hot-toast';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isLogin) {
        const { data } = await authService.login({ username: formData.username, password: formData.password });
        login(data.token, data.user);
        toast.success(`Welcome back, ${data.user.username}!`);
      } else {
        await authService.register(formData);
        toast.success('Registration successful! Please login.');
        setIsLogin(true);
      }
      onClose();
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose} 
            className="absolute inset-0 bg-black/80 backdrop-blur-sm" 
          />
          
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-md bg-[#0c0c12] border border-white/10 rounded-[40px] p-10 overflow-hidden shadow-2xl shadow-indigo-500/10"
          >
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600/20 blur-3xl -z-10" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-600/20 blur-3xl -z-10" />

            <div className="flex justify-between items-center mb-10">
              <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10">
                <Sparkles size={14} className="text-indigo-400" />
                <span className="text-[10px] font-black uppercase tracking-[2px] text-zinc-400">Secure Access</span>
              </div>
              <button onClick={onClose} className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center hover:bg-white/10 transition-all">
                <X size={20} />
              </button>
            </div>

            <h2 className="text-4xl font-black mb-2 tracking-tight uppercase">
              {isLogin ? 'Welcome Back' : 'Create Account'}
            </h2>
            <p className="text-zinc-500 font-medium mb-10">
              {isLogin ? 'Enter your details to access your studio.' : 'Join 50k+ creators visualizing their sound.'}
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="relative">
                <User size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-500" />
                <input 
                  type="text" placeholder="USERNAME" required
                  value={formData.username}
                  onChange={e => setFormData({...formData, username: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-14 pr-6 text-sm font-bold uppercase tracking-[1px] focus:outline-none focus:border-indigo-500 transition-all"
                />
              </div>

              {!isLogin && (
                <div className="relative">
                  <Mail size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-500" />
                  <input 
                    type="email" placeholder="EMAIL ADDRESS" required
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-14 pr-6 text-sm font-bold uppercase tracking-[1px] focus:outline-none focus:border-indigo-500 transition-all"
                  />
                </div>
              )}

              <div className="relative">
                <Lock size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-500" />
                <input 
                  type="password" placeholder="PASSWORD" required
                  value={formData.password}
                  onChange={e => setFormData({...formData, password: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-14 pr-6 text-sm font-bold uppercase tracking-[1px] focus:outline-none focus:border-indigo-500 transition-all"
                />
              </div>

              <button 
                type="submit" disabled={loading}
                className="w-full py-5 bg-indigo-600 text-white rounded-2xl font-black text-sm uppercase tracking-[3px] shadow-2xl shadow-indigo-600/30 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3"
              >
                {loading ? <Loader2 className="animate-spin" /> : (
                  <> {isLogin ? 'LOG IN' : 'CREATE ACCOUNT'} <ChevronRight size={18} /> </>
                )}
              </button>
            </form>

            <div className="mt-8 text-center">
              <button 
                onClick={() => setIsLogin(!isLogin)}
                className="text-zinc-500 text-xs font-bold uppercase tracking-[2px] hover:text-white transition-all"
              >
                {isLogin ? "DON'T HAVE AN ACCOUNT? REGISTER" : "ALREADY HAVE AN ACCOUNT? LOGIN"}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default LoginModal;
