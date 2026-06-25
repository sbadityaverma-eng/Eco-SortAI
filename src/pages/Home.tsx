import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ChevronRight, Globe, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';

export const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero Section */}
      <section className="relative px-6 py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
          <div className="text-left bg-white/90 backdrop-blur-xl p-10 rounded-[3rem] border border-white/50 shadow-2xl">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/20 border border-green-500/30 text-[10px] font-black uppercase tracking-widest text-[#16A34A] mb-8"
            >
              <Sparkles size={12} />
              Next-Gen Waste Intelligence
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="heading-xl mb-8"
            >
              Intelligent <br />
              <span className="text-emerald-700">Eco-Sorting</span> <br />
              System.
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg text-neutral-800 max-w-lg mb-10 font-bold leading-relaxed"
            >
              Transforming the environmental impact of disposal through Computer Vision. Classify, analyze, and divert waste with 99.4% accuracy.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex items-center gap-4"
            >
              <button 
                onClick={() => navigate('/classify')}
                className="bg-[#16A34A] text-white px-8 py-4 rounded-xl font-bold hover:bg-black transition-all flex items-center gap-2 shadow-2xl shadow-green-900/40 active:scale-95"
              >
                Analyze Waste
                <ChevronRight size={18} />
              </button>
              <button 
                onClick={() => navigate('/dashboard')}
                className="bg-white text-neutral-900 border border-gray-200 px-8 py-4 rounded-xl font-bold hover:bg-neutral-50 transition-all active:scale-95 shadow-lg shadow-black/5"
              >
                Eco Stats
              </button>
            </motion.div>
          </div>

          <div className="hidden md:block relative animate-float">
            <div className="absolute inset-0 bg-[#16A34A]/20 rounded-[3rem] blur-3xl -z-10 animate-pulse"></div>
            <img 
              src="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=800" 
              className="rounded-[2.5rem] shadow-2xl border-8 border-white/30 backdrop-blur-xl"
              alt="Environmental data"
            />
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 py-32">
        <div className="p-8 bg-white/90 backdrop-blur-xl rounded-[2.5rem] border border-white shadow-2xl transition-all hover:bg-white">
          <div className="w-14 h-14 bg-indigo-500/10 rounded-2xl flex items-center justify-center text-indigo-700 mb-6 border border-indigo-500/20">
            <Sparkles size={28} />
          </div>
          <h3 className="text-xl font-black text-neutral-900 mb-4 tracking-tight">Neural Vision</h3>
          <p className="text-neutral-700 text-sm font-bold leading-relaxed">Advanced transfer learning models classify 99% of materials instantly from a single photon.</p>
        </div>
        <div className="p-8 bg-white/90 backdrop-blur-xl rounded-[2.5rem] border border-white shadow-2xl transition-all hover:bg-white">
          <div className="w-14 h-14 bg-emerald-500/10 rounded-2xl flex items-center justify-center text-emerald-700 mb-6 border border-emerald-500/20">
            <Globe size={28} />
          </div>
          <h3 className="text-xl font-black text-neutral-900 mb-4 tracking-tight">Planet Guard</h3>
          <p className="text-neutral-700 text-sm font-bold leading-relaxed">Interactive impact tracking maps exactly how your sorting affects global biodiversity.</p>
        </div>
        <div className="p-8 bg-white/90 backdrop-blur-xl rounded-[2.5rem] border border-white shadow-2xl transition-all hover:bg-white">
          <div className="w-14 h-14 bg-amber-500/10 rounded-2xl flex items-center justify-center text-amber-700 mb-6 border border-amber-500/20">
            <ShieldCheck size={28} />
          </div>
          <h3 className="text-xl font-black text-neutral-900 mb-4 tracking-tight">Safe Disposal</h3>
          <p className="text-neutral-700 text-sm font-bold leading-relaxed">Curated intelligence on handling hazardous components like e-waste and batteries.</p>
        </div>
      </section>

      {/* Global Impact Feed */}
      <div className="py-20 px-8">
        <div className="max-w-7xl mx-auto bg-white/95 backdrop-blur-3xl p-12 rounded-[4rem] border border-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-24 text-emerald-500/5 -z-10">
            <Globe size={400} />
          </div>
          <div className="flex items-center justify-between mb-12 relative z-10">
            <div>
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-700 mb-3">Community Hub</h3>
              <h2 className="text-4xl font-black text-neutral-900 tracking-tighter leading-none">Global Impact <span className="text-emerald-700">Live</span></h2>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden sm:block text-right">
                <p className="text-xl font-black tracking-tighter text-neutral-900">12,492 Items</p>
                <p className="text-[9px] font-black uppercase tracking-widest text-neutral-500">Diverted Today</p>
              </div>
              <div className="w-12 h-12 bg-white/40 backdrop-blur rounded-full border border-white/50 flex items-center justify-center text-emerald-700 shadow-xl shadow-green-900/10">
                <Globe size={24} className="animate-spin-slow" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { user: "Sarah K.", item: "Plastic Bottle", time: "2m ago", region: "London", color: "bg-blue-500/10" },
              { user: "Mark R.", item: "Glass Jar", time: "5m ago", region: "Berlin", color: "bg-emerald-500/10" },
              { user: "Anna I.", item: "Aluminum Can", time: "8m ago", region: "Tokyo", color: "bg-amber-500/10" },
              { user: "David L.", item: "Cardboard", time: "12m ago", region: "New York", color: "bg-indigo-500/10" }
            ].map((activity, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="bg-white/40 backdrop-blur-xl p-6 rounded-[2rem] border border-white/50 shadow-xl transition-all hover:bg-white/60"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[9px] font-black uppercase tracking-widest text-neutral-400">{activity.time}</span>
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
                </div>
                <div className="flex items-center gap-4 mb-6">
                  <div className={cn("w-10 h-10 rounded-full flex items-center justify-center text-xs font-black", activity.color)}>
                    {activity.user[0]}
                  </div>
                  <div>
                    <p className="text-xs font-black text-neutral-900 underline decoration-white decoration-2 underline-offset-4">{activity.user}</p>
                    <p className="text-[10px] font-bold text-neutral-500">{activity.region}</p>
                  </div>
                </div>
                <p className="text-xs font-bold text-neutral-700">Classified <span className="text-neutral-900 font-black">{activity.item}</span></p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
