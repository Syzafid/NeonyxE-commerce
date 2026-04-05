import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Lock, User, Github, Chrome } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const AuthModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const { toast } = useToast();

  useEffect(() => {
    const handleOpenAuth = () => setIsOpen(true);
    window.addEventListener('open-auth-modal', handleOpenAuth);
    return () => window.removeEventListener('open-auth-modal', handleOpenAuth);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: mode === 'login' ? "Welcome Back!" : "Account Created!",
      description: "Successfully authenticated with Neonyx Market.",
    });
    setIsOpen(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="absolute inset-0 bg-black/60 backdrop-blur-md"
          />
          
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-md glass-card p-8 shadow-2xl overflow-hidden"
          >
            {/* Arctic Glow Decoration */}
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-blue-400/10 rounded-full blur-3xl pointer-events-none" />

            <div className="flex justify-between items-center mb-8 relative z-10">
              <h2 className="text-2xl font-bold tracking-tight">
                {mode === 'login' ? 'Welcome Back' : 'Create Account'}
              </h2>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-secondary rounded-full transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
              {mode === 'register' && (
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Username</label>
                  <div className="relative">
                    <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <input 
                      type="text" 
                      placeholder="neonyx_user"
                      className="w-full pl-10 pr-4 py-3 bg-secondary/50 border border-border/50 rounded-lg text-sm focus:outline-none focus:border-primary/50 transition-all"
                      required
                    />
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Email</label>
                <div className="relative">
                  <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input 
                    type="email" 
                    placeholder="user@neonyx.com"
                    className="w-full pl-10 pr-4 py-3 bg-secondary/50 border border-border/50 rounded-lg text-sm focus:outline-none focus:border-primary/50 transition-all"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Password</label>
                  {mode === 'login' && (
                    <a href="#" className="text-[10px] text-primary hover:underline font-bold uppercase tracking-widest">Forgot?</a>
                  )}
                </div>
                <div className="relative">
                  <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input 
                    type="password" 
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-3 bg-secondary/50 border border-border/50 rounded-lg text-sm focus:outline-none focus:border-primary/50 transition-all"
                    required
                  />
                </div>
              </div>

              <button 
                type="submit"
                className="w-full py-4 bg-primary text-primary-foreground rounded-lg font-bold text-sm tracking-widest uppercase hover:shadow-lg transition-all mt-4"
              >
                {mode === 'login' ? 'Sign In' : 'Sign Up'}
              </button>
            </form>

            <div className="relative my-8 z-10">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-border/40"></span>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white/40 px-2 text-muted-foreground backdrop-blur-sm">Or continue with</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 relative z-10">
              <button className="flex items-center justify-center gap-2 py-3 bg-secondary/50 border border-border/50 rounded-lg text-xs font-bold hover:bg-secondary transition-all">
                <Github size={16} /> GitHub
              </button>
              <button className="flex items-center justify-center gap-2 py-3 bg-secondary/50 border border-border/50 rounded-lg text-xs font-bold hover:bg-secondary transition-all">
                <Chrome size={16} /> Google
              </button>
            </div>

            <p className="mt-8 text-center text-sm text-muted-foreground relative z-10">
              {mode === 'login' ? "Don't have an account? " : "Already have an account? "}
              <button 
                onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
                className="text-primary font-bold hover:underline"
              >
                {mode === 'login' ? 'Sign up' : 'Sign in'}
              </button>
            </p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default AuthModal;
