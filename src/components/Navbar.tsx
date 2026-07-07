import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { History as HistoryIcon, LogIn, Sparkles, LogOut, ChevronDown, Crown } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface NavbarProps {
  onOpenHistory: () => void;
  historyCount: number;
  onOpenDashboard?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenHistory, historyCount, onOpenDashboard }) => {
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { user, signOut, setAuthOpen, isPro } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    if (location.pathname === '/') {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate(`/#${id}`);
    }
  };


  return (
    <nav
      className={`fixed top-4 left-1/2 -translate-x-1/2 w-[92%] max-w-7xl z-50 rounded-full transition-all duration-300 ${
        scrolled
          ? 'bg-black/60 border-white/10 backdrop-blur-xl py-3 px-6 shadow-lg shadow-black/40'
          : 'bg-white/[0.02] border-white/5 backdrop-blur-md py-4 px-8'
      } border flex items-center justify-between`}
    >
      {/* Left: Logo */}
      <div 
        className="flex items-center gap-2.5 cursor-pointer" 
        onClick={() => {
          if (location.pathname === '/') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          } else {
            navigate('/');
          }
        }}
      >
        <img
          src="/Logo.png"
          alt="BG Rem Logo"
          className="w-7 h-7 object-contain rounded-sm"
        />
        <span className="font-sans font-bold tracking-tight text-white text-lg">
          BG <span className="text-white/60 font-light">Rem</span>
        </span>
      </div>

      {/* Center: Navigation Links */}
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/60">
        <button
          onClick={() => scrollToSection('features')}
          className="hover:text-white transition-colors duration-200 relative group"
        >
          Features
          <span className="absolute -bottom-1.5 left-0 w-0 h-0.5 bg-white/40 transition-all duration-300 group-hover:w-full"></span>
        </button>
        <button
          onClick={() => scrollToSection('pricing')}
          className="hover:text-white transition-colors duration-200 relative group"
        >
          Pricing
          <span className="absolute -bottom-1.5 left-0 w-0 h-0.5 bg-white/40 transition-all duration-300 group-hover:w-full"></span>
        </button>
        <button
          onClick={() => scrollToSection('faq')}
          className="hover:text-white transition-colors duration-200 relative group"
        >
          FAQ
          <span className="absolute -bottom-1.5 left-0 w-0 h-0.5 bg-white/40 transition-all duration-300 group-hover:w-full"></span>
        </button>
        <button
          onClick={onOpenHistory}
          className="hover:text-white transition-colors duration-200 flex items-center gap-1.5 relative group"
        >
          <HistoryIcon className="w-4 h-4 text-white/55 group-hover:text-white transition-colors" />
          History
          {historyCount > 0 && (
            <span className="bg-white/10 text-white text-[10px] px-1.5 py-0.5 rounded-full font-mono">
              {historyCount}
            </span>
          )}
          <span className="absolute -bottom-1.5 left-0 w-0 h-0.5 bg-white/40 transition-all duration-300 group-hover:w-full"></span>
        </button>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-3 relative">
        {user ? (
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-2 text-sm font-medium text-white/80 hover:text-white px-3.5 py-1.5 rounded-full hover:bg-white/[0.04] transition-all border border-white/5 active:scale-95 duration-200 cursor-pointer"
            >
              {user.user_metadata?.avatar_url ? (
                <img
                  src={user.user_metadata.avatar_url}
                  alt="Avatar"
                  className="w-5.5 h-5.5 rounded-full object-cover border border-white/10"
                />
              ) : (
                <div className="w-5.5 h-5.5 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-[10px] font-bold text-white shadow-inner">
                  {(user.email || 'U').charAt(0).toUpperCase()}
                </div>
              )}
              <span className="hidden sm:inline text-xs max-w-[100px] truncate font-medium">
                {user.user_metadata?.full_name || user.email?.split('@')[0]}
              </span>
              <ChevronDown className={`w-3.5 h-3.5 text-white/40 transition-transform duration-250 ${dropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {dropdownOpen && (
              <>
                {/* Overlay to close on outside click */}
                <div className="fixed inset-0 z-40" onClick={() => setDropdownOpen(false)} />
                <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-white/10 p-2 z-50 flex flex-col gap-1 shadow-2xl bg-black/90 backdrop-blur-xl animate-fade-in shadow-black/80">
                  <div className="px-3 py-2 border-b border-white/5 flex flex-col gap-0.5">
                    <span className="text-[10px] font-mono text-white/40 truncate">{user.email}</span>
                    <span className={`text-[9px] font-bold uppercase tracking-wider ${isPro ? 'text-yellow-400' : 'text-white/35'}`}>
                      {isPro ? '👑 Pro Member' : '⚡ Free Plan'}
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      setDropdownOpen(false);
                      if (onOpenDashboard) onOpenDashboard();
                    }}
                    className="flex items-center gap-2 w-full text-left text-xs font-semibold text-white/70 hover:text-white hover:bg-white/[0.04] px-3 py-2 rounded-xl transition-all cursor-pointer"
                  >
                    <Crown className="w-4 h-4 text-white/50" />
                    My Dashboard
                  </button>
                  <button
                    onClick={() => {
                      setDropdownOpen(false);
                      signOut().catch(console.error);
                    }}
                    className="flex items-center gap-2 w-full text-left text-xs font-semibold text-red-400 hover:text-red-300 hover:bg-red-500/10 px-3 py-2 rounded-xl transition-all cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </button>
                </div>
              </>
            )}

          </div>
        ) : (
          <button 
            onClick={() => setAuthOpen(true)}
            className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-white/70 hover:text-white px-4 py-2 transition-all duration-200 cursor-pointer"
          >
            <LogIn className="w-4 h-4" />
            Login
          </button>
        )}
        <button
          onClick={() => scrollToSection('hero-preview')}
          className="bg-white/10 hover:bg-white/15 active:scale-95 border border-white/15 hover:border-white/20 text-white text-xs font-semibold px-5 py-2.5 rounded-full shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] transition-all duration-200 flex items-center gap-1.5 glass-shimmer cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5" />
          Get Started
        </button>
      </div>

    </nav>
  );
};
