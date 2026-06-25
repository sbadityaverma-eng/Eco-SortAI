import React from 'react';
import { Leaf, LogIn, LogOut, ChevronRight } from 'lucide-react';
import { auth } from '../lib/firebase';
import { signInWithPopup, GoogleAuthProvider, signOut } from 'firebase/auth';
import { useAuth } from '../hooks/useAuth';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';
import { NavLink, useLocation } from 'react-router-dom';

export const Navigation = () => {
  const { user, profile } = useAuth();
  const location = useLocation();

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, new GoogleAuthProvider());
    } catch (error: any) {
      if (error.code === 'auth/popup-closed-by-user') {
        console.log('User closed the login popup.');
      } else if (error.code === 'auth/cancelled-popup-request') {
        console.log('Popup request was cancelled.');
      } else {
        console.error('Login Error:', error);
      }
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Logout Error:', error);
    }
  };

  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-7xl">
      <nav className="glass px-8 h-16 flex items-center justify-between shrink-0 rounded-[2rem] shadow-2xl">
        <NavLink to="/" className="flex items-center gap-3 group cursor-pointer">
          <div className="relative">
            <div className="absolute inset-0 bg-[#16A34A]/20 blur-xl rounded-full scale-0 group-hover:scale-150 transition-transform duration-500" />
            <div className="w-10 h-10 bg-[#16A34A] rounded-xl flex items-center justify-center text-white shadow-lg shadow-green-500/20 group-hover:rotate-12 transition-transform duration-500 relative z-10">
              <Leaf size={22} strokeWidth={2.5} />
            </div>
          </div>
          <span className="font-black text-xl tracking-tighter text-neutral-900 hidden sm:inline">
            EcoSort <span className="text-[#16A34A]">AI</span>
          </span>
        </NavLink>

        <div className="flex items-center gap-1 md:gap-2 h-full bg-neutral-100/50 p-1.5 rounded-full border border-neutral-200/50">
          {[
            { label: 'Home', href: '/' },
            { label: 'Classify', href: '/classify' },
            { label: 'Dashboard', href: '/dashboard' }
          ].map((item) => (
            <NavLink 
              key={item.label}
              to={item.href} 
              className={({ isActive }) => cn(
                "px-6 py-2.5 rounded-full text-[15px] font-black uppercase tracking-[0.2em] transition-all duration-300 relative z-10",
                isActive ? "text-white" : "text-neutral-500 hover:text-neutral-900"
              )}
            >
              {({ isActive }) => (
                <>
                  <span className="relative z-20">{item.label}</span>
                  {isActive && (
                    <motion.div 
                      layoutId="activeNav"
                      className="absolute inset-0 bg-[#16A34A] rounded-full shadow-lg shadow-green-500/20"
                      transition={{ type: "spring", bounce: 0.25, duration: 0.5 }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-3 pl-4 border-l border-neutral-200/50">
              <div className="text-right hidden md:block">
                <p className="text-[15px] font-black text-neutral-900 leading-none mb-1">{user.displayName}</p>
                <div className="flex items-center gap-1.5 justify-end">
                  <span className="w-1 h-1 bg-green-500 rounded-full animate-pulse" />
                  <p className="text-neutral-400 font-bold uppercase tracking-widest text-[11px]">Score: {profile?.ecoScore || 0}</p>
                </div>
              </div>
              <motion.img 
                whileHover={{ scale: 1.1 }}
                src={user.photoURL || `https://ui-avatars.com/api/?name=${user.displayName}`} 
                className="w-10 h-10 rounded-full border-2 border-white shadow-lg ring-1 ring-neutral-100 cursor-pointer"
                alt="Profile"
                referrerPolicy="no-referrer"
              />
              <button 
                onClick={handleLogout}
                className="p-2 text-neutral-300 hover:text-red-500 transition-all hover:bg-red-50 rounded-full active:scale-90"
                title="Logout"
              >
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <button 
              onClick={handleLogin}
              className="px-6 py-2.5 rounded-full bg-neutral-900 text-white text-[15px] font-black uppercase tracking-widest hover:bg-black transition-all active:scale-95 shadow-xl shadow-black/10 flex items-center gap-2 group"
            >
              <span>Sign up</span>
              <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>
          )}
        </div>
      </nav>
    </div>
  );
};
