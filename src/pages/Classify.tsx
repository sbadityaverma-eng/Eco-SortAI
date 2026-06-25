import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ScanningZone } from '../components/ScanningZone';
import { AnalysisDashboard } from '../components/AnalysisDashboard';
import { analyzeWasteImage, WasteAnalysisResult } from '../lib/gemini';
import { db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp, doc, updateDoc, increment, getDoc } from 'firebase/firestore';
import { useAuth } from '../hooks/useAuth';
import { Sparkles, Quote, Info, ArrowRight, Lightbulb, TreePine } from 'lucide-react';
import { auth } from '../lib/firebase';

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
  }
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
    },
    operationType,
    path
  }
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

const ECO_QUOTES = [
  "The greatest threat to our planet is the belief that someone else will save it. — Robert Swan",
  "We don’t inherit the earth from our ancestors, we borrow it from our children. — Native American Proverb",
  "Small acts, when multiplied by millions of people, can transform the world. — Howard Zinn",
  "Environment is everything that isn't me. — Albert Einstein",
  "The environment is where we all meet; where we all have a mutual interest. — Lady Bird Johnson"
];

const MATERIAL_GUIDES = [
  { title: "Plastic", fact: "Recycled plastic saves 88% of the energy needed for new production.", color: "text-blue-600", bg: "bg-blue-500/10" },
  { title: "Glass", fact: "Glass is 100% recyclable and can be recycled endlessly without loss in quality.", color: "text-emerald-600", bg: "bg-emerald-500/10" },
  { title: "Paper", fact: "Recycling one ton of paper saves 17 trees and 7,000 gallons of water.", color: "text-amber-600", bg: "bg-amber-500/10" },
  { title: "Metal", fact: "Recycling aluminum uses 95% less energy than making it from raw materials.", color: "text-indigo-600", bg: "bg-indigo-500/10" }
];

export const Classify = () => {
  const { user } = useAuth();
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<WasteAnalysisResult | null>(null);
  const [quoteIndex, setQuoteIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setQuoteIndex(prev => (prev + 1) % ECO_QUOTES.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const handleAnalyze = async (base64Image: string) => {
    setIsAnalyzing(true);
    try {
      const result = await analyzeWasteImage(base64Image);
      if (result) {
        setAnalysisResult(result);
        
        if (user) {
          // Add scan record
          const scanPath = 'scans';
          try {
            await addDoc(collection(db, scanPath), {
              userId: user.uid,
              imageUrl: `data:image/jpeg;base64,${base64Image.substring(0, 50)}...`,
              timestamp: serverTimestamp(),
              classification: {
                predictedClass: result.predictedClass,
                confidence: result.confidence,
                description: result.description,
              },
              environmentalImpact: result.environmentalImpact,
              healthRisks: result.healthRisks,
              disposalGuidance: result.disposalGuidance,
            });
          } catch (error) {
            handleFirestoreError(error, OperationType.CREATE, scanPath);
          }

          // Update user profile stats
          const userPath = `users/${user.uid}`;
          try {
            const userRef = doc(db, 'users', user.uid);
            await updateDoc(userRef, {
              itemsScanned: increment(1),
              ecoScore: increment(10), // Award 10 points per scan
            });
          } catch (error) {
            handleFirestoreError(error, OperationType.UPDATE, userPath);
          }
        }
      }
    } catch (error) {
      console.error("Analysis Error:", error);
    } finally {
      setIsAnalyzing(false);
      setTimeout(() => {
        document.getElementById('results')?.scrollIntoView({ behavior: 'smooth' });
      }, 500);
    }
  };

  return (
    <div className="animate-in slide-in-from-bottom-4 duration-700 min-h-[calc(100vh-10rem)]">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="bg-white/90 backdrop-blur-3xl rounded-[3rem] border border-white/50 shadow-2xl overflow-hidden p-8 md:p-12">
          <ScanningZone onAnalyze={handleAnalyze} isAnalyzing={isAnalyzing} />
          
          <AnimatePresence>
            {analysisResult && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="overflow-hidden mt-12"
              >
                <div className="h-px w-full bg-neutral-100 mb-12"></div>
                <div id="results" className="bg-white/60 backdrop-blur-xl rounded-[2rem] p-8 border border-white shadow-inner">
                  <AnalysisDashboard result={analysisResult} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* New Engaging Sections */}
        {!analysisResult && !isAnalyzing && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              {/* Quote Section */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="md:col-span-2 bg-white rounded-[3rem] p-12 border border-white shadow-2xl relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 p-8 text-neutral-50 group-hover:text-emerald-50 transition-colors -z-0">
                  <Quote size={200} strokeWidth={1} />
                </div>
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center text-emerald-700 border border-emerald-500/20">
                      <TreePine size={24} />
                    </div>
                    <h3 className="subheading">Nature Wisdom</h3>
                  </div>
                  <AnimatePresence mode="wait">
                    <motion.p 
                      key={quoteIndex}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 1.05 }}
                      transition={{ duration: 0.4 }}
                      className="text-3xl md:text-4xl font-black text-neutral-900 tracking-tighter leading-[1.1] mb-8 min-h-[8rem]"
                    >
                      "{ECO_QUOTES[quoteIndex].split(' — ')[0]}"
                    </motion.p>
                  </AnimatePresence>
                  <p className="text-xs font-black uppercase tracking-[0.2em] text-emerald-600">— {ECO_QUOTES[quoteIndex].split(' — ')[1]}</p>
                </div>
              </motion.div>

              {/* Quick Tip Card */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-neutral-900 rounded-[3rem] p-12 text-white shadow-2xl shadow-neutral-950/20 flex flex-col justify-between group h-full"
              >
                <div>
                  <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mb-10 border border-white/20 group-hover:rotate-12 transition-transform">
                    <Lightbulb size={28} className="text-emerald-400" />
                  </div>
                  <h3 className="text-3xl font-black tracking-tighter mb-6 leading-tight">Did you <span className="text-emerald-400">know?</span></h3>
                  <p className="text-base font-medium text-neutral-400 leading-relaxed">
                    Most coffee cups are not recyclable because they're lined with plastic. Consider switching to a reusable cup!
                  </p>
                </div>
                <button className="flex items-center gap-2 text-xs font-black uppercase tracking-widest mt-10 group/btn">
                  Learn More <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform text-emerald-400" />
                </button>
              </motion.div>
            </div>

            {/* Material Guide Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8">
              {MATERIAL_GUIDES.map((guide, i) => (
                <motion.div
                  key={guide.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="bg-white/80 backdrop-blur-xl p-6 rounded-[2rem] border border-white shadow-xl group cursor-help"
                >
                  <div className={`w-10 h-10 ${guide.bg} ${guide.color} rounded-xl flex items-center justify-center mb-4 border border-current opacity-60 group-hover:opacity-100 transition-opacity`}>
                    <Info size={18} />
                  </div>
                  <h4 className="font-black text-neutral-900 text-sm mb-2">{guide.title}</h4>
                  <p className="text-[10px] text-neutral-600 font-bold leading-tight">{guide.fact}</p>
                </motion.div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
