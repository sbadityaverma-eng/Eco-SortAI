import React, { useState, useEffect } from 'react';
import { db } from '../lib/firebase';
import { collection, query, where, orderBy, limit, onSnapshot } from 'firebase/firestore';
import { useAuth } from '../hooks/useAuth';
import { History, ChevronRight, BarChart3, TrendingUp, Target } from 'lucide-react';
import { motion } from 'motion/react';

export const Dashboard = () => {
  const { user, profile } = useAuth();
  const [scanHistory, setScanHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let unsubscribe: (() => void) | null = null;

    if (user) {
      setLoading(true);
      const q = query(
        collection(db, 'scans'),
        where('userId', '==', user.uid),
        orderBy('timestamp', 'desc'),
        limit(10)
      );

      unsubscribe = onSnapshot(q, (snap) => {
        setScanHistory(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
        setLoading(false);
      }, (error) => {
        console.error("History listen error:", error);
        setLoading(false);
      });
    }

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, [user]);

  if (!user) {
    return (
      <div className="max-w-4xl mx-auto py-32 px-6 text-center">
        <div className="w-20 h-20 bg-neutral-100 rounded-3xl flex items-center justify-center text-neutral-300 mx-auto mb-8">
          <History size={40} />
        </div>
        <h2 className="text-3xl font-black text-neutral-900 mb-4 tracking-tighter">Sign in to track progress</h2>
        <p className="text-neutral-500 mb-8 max-w-sm mx-auto">Your personal eco-dashboard saves all your classifications and calculates your total environmental impact.</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 animate-in fade-in duration-700">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <motion.div 
          whileHover={{ y: -5 }}
          className="bg-white p-8 rounded-[2.5rem] border border-white shadow-xl"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 bg-green-500/10 rounded-2xl flex items-center justify-center text-green-700 border border-green-500/20">
              <BarChart3 size={24} />
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-neutral-400">Total Scans</p>
              <h3 className="text-3xl font-black text-neutral-900 tracking-tighter">{profile?.itemsScanned || 0}</h3>
            </div>
          </div>
          <div className="w-full h-2 bg-neutral-100 rounded-full overflow-hidden">
            <div className="h-full bg-green-600 rounded-full" style={{ width: '70%', boxShadow: '0 0 15px rgba(22, 163, 74, 0.2)' }}></div>
          </div>
        </motion.div>

        <motion.div 
          whileHover={{ y: -5 }}
          className="bg-white p-8 rounded-[2.5rem] border border-white shadow-xl"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-700 border border-blue-500/20">
              <TrendingUp size={24} />
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-neutral-400">Impact Score</p>
              <h3 className="text-3xl font-black text-neutral-900 tracking-tighter">{profile?.ecoScore || 0}/100</h3>
            </div>
          </div>
          <p className="text-xs font-black text-blue-700 uppercase tracking-widest">Top 12% globally</p>
        </motion.div>

        <motion.div 
          whileHover={{ y: -5 }}
          className="bg-white p-8 rounded-[2.5rem] border border-white shadow-xl"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 bg-amber-500/10 rounded-2xl flex items-center justify-center text-amber-700 border border-amber-500/20">
              <Target size={24} />
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-neutral-400">CO2 Diverted</p>
              <h3 className="text-3xl font-black text-neutral-900 tracking-tighter">{((profile?.itemsScanned || 0) * 0.5).toFixed(1)}kg</h3>
            </div>
          </div>
          <p className="text-xs font-black text-amber-700 uppercase tracking-widest">Equivalent to 4 trees</p>
        </motion.div>
      </div>

      <div className="bg-white rounded-[3rem] border border-white p-10 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 text-neutral-50 -z-0">
          <History size={200} />
        </div>
        <div className="flex items-center justify-between mb-12 relative z-10">
          <div>
            <p className="subheading mb-3">Activity Feed</p>
            <h2 className="text-4xl font-black text-neutral-900 tracking-tighter">Classification Log</h2>
            <p className="text-neutral-500 font-bold text-sm">Verify and manage your sorting history</p>
          </div>
          <button className="text-[11px] font-black uppercase tracking-widest text-neutral-900 hover:bg-neutral-50 px-6 py-3 rounded-full border border-neutral-100 transition-all shadow-sm">Export Data</button>
        </div>

        {loading ? (
          <div className="py-20 text-center text-neutral-500 font-black uppercase tracking-widest text-[11px] animate-pulse">Loading History...</div>
        ) : scanHistory.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 relative z-10">
            {scanHistory.map((scan) => (
              <motion.div 
                key={scan.id}
                whileHover={{ scale: 1.02, y: -4 }}
                className="group bg-white p-5 rounded-[2.5rem] border border-neutral-100 hover:border-emerald-100 transition-all cursor-pointer shadow-lg hover:shadow-xl"
              >
                <div className="aspect-square bg-neutral-50 rounded-3xl mb-4 overflow-hidden relative border border-neutral-100 group-hover:bg-emerald-50/30 transition-colors">
                  <div className="w-full h-full flex items-center justify-center text-neutral-300 group-hover:text-emerald-200">
                    <History size={32} strokeWidth={1.5} />
                  </div>
                  <div className="absolute top-3 right-3 px-2 py-1 bg-white/90 backdrop-blur-md rounded-full text-[9px] font-black uppercase tracking-widest text-emerald-700 shadow-sm border border-white">
                    {(scan.classification.confidence * 100).toFixed(0)}%
                  </div>
                </div>
                <h4 className="font-black text-neutral-900 text-base mb-1 truncate">{scan.classification.predictedClass}</h4>
                <p className="text-[10px] font-black text-neutral-400 uppercase tracking-widest">
                  {scan.timestamp ? new Date(scan.timestamp.toDate()).toLocaleDateString() : 'Processing...'}
                </p>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="py-20 text-center">
            <p className="text-neutral-400 font-black uppercase tracking-widest text-sm">No scans found yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};
