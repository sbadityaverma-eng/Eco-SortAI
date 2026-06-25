/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'motion/react';
import { Navigation } from './components/Navigation';
import { Home } from './pages/Home';
import { Classify } from './pages/Classify';
import { Dashboard } from './pages/Dashboard';
import { useAuth } from './hooks/useAuth';

export default function App() {
  const { user, profile } = useAuth();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <BrowserRouter>
      <div className="min-h-screen selection:bg-green-200 selection:text-green-900 font-sans relative overflow-x-hidden">
        <motion.div
          className="fixed top-0 left-0 right-0 h-1.5 bg-emerald-500 origin-left z-[100] shadow-[0_0_10px_rgba(16,185,129,0.5)]"
          style={{ scaleX }}
        />
        {/* Deep Environment Background Layer */}
        <div 
          className="fixed inset-0 -z-30 pointer-events-none"
          style={{ 
            backgroundImage: 'url("https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&q=80&w=2000")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed'
          }}
        />
        
        {/* Dynamic Atmosphere Overlays */}
        <div className="fixed inset-0 -z-20 bg-gradient-to-br from-emerald-950/20 via-transparent to-black/10 pointer-events-none" />
        <div className="fixed inset-0 -z-10 bg-white/20 backdrop-blur-[2px] pointer-events-none" />
        <div className="fixed inset-0 -z-10 bg-gradient-to-b from-white/40 via-transparent to-white/10 pointer-events-none" />

        <Navigation />

        <main className="pt-24 pb-20 overflow-hidden">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/classify" element={<Classify />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </main>


      </div>
    </BrowserRouter>
  );
}
