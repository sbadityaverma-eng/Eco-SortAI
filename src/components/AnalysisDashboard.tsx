import React from 'react';
import { motion } from 'motion/react';
import { 
  ShieldAlert, 
  Trash2, 
  Leaf, 
  Thermometer, 
  Droplets, 
  Wind, 
  AlertTriangle,
  Recycle,
  ArrowRight,
  Info
} from 'lucide-react';
import { WasteAnalysisResult } from '../lib/gemini';
import { cn } from '../lib/utils';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface AnalysisDashboardProps {
  result: WasteAnalysisResult;
}

export const AnalysisDashboard: React.FC<AnalysisDashboardProps> = ({ result }) => {
  const getThreatColor = (level: string) => {
    switch (level) {
      case 'Low': return 'border-emerald-100 bg-emerald-50 text-emerald-700';
      case 'Medium': return 'border-orange-100 bg-orange-50 text-orange-700';
      case 'High': return 'border-red-100 bg-red-50 text-red-700';
      case 'Critical': return 'border-red-200 bg-red-100 text-red-900';
      default: return 'border-gray-100 bg-gray-50 text-gray-700';
    }
  };

  const getThreatIcon = (level: string) => {
    switch (level) {
      case 'Low': return <Leaf size={20} />;
      case 'Medium': return <Info size={20} />;
      case 'High': return <AlertTriangle size={20} />;
      case 'Critical': return <ShieldAlert size={20} />;
      default: return <Info size={20} />;
    }
  };

  const confidenceData = [
    { name: 'Confidence', value: result.confidence * 100 },
    { name: 'Remaining', value: (1 - result.confidence) * 100 },
  ];

  const chartColors = ['#16A34A', '#F3F4F6'];

  return (
    <div id="results" className="max-w-7xl mx-auto py-12 grid grid-cols-12 gap-8">
      {/* Sidebar - Analysis & Threat */}
      <div className="col-span-12 md:col-span-4 flex flex-col gap-6">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white/90 backdrop-blur-3xl rounded-3xl p-8 shadow-2xl border border-white flex flex-col gap-8"
        >
          <div className="space-y-4">
            <div className={cn(
              "inline-flex items-center gap-2 px-3 py-1 rounded-full border text-[10px] font-black uppercase tracking-widest",
              getThreatColor(result.environmentalImpact.threatLevel)
            )}>
              {getThreatIcon(result.environmentalImpact.threatLevel)}
              {result.environmentalImpact.threatLevel} Threat
            </div>
            
            <div className="flex items-center gap-2 mb-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="text-[9px] font-black uppercase tracking-[0.2em] text-green-700">Live Verification Active</span>
            </div>

            <h1 className="text-4xl font-black text-neutral-900 tracking-tight leading-none">
              {result.predictedClass}
            </h1>
            <p className="text-neutral-800 text-sm leading-relaxed font-bold">{result.description}</p>
          </div>

          <div className="space-y-4 pt-4 border-t border-white/20">
            <div className="flex justify-between items-end">
              <div>
                <p className="text-[10px] font-black text-neutral-500 uppercase tracking-widest">AI Confidence</p>
                <div className="flex items-baseline gap-1">
                  <motion.h2 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-3xl font-black tracking-tighter text-neutral-900"
                  >
                    {(result.confidence * 100).toFixed(1)}
                  </motion.h2>
                  <span className="text-sm text-neutral-500 font-black">%</span>
                </div>
              </div>
              <div className="w-12 h-12">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={confidenceData} innerRadius={18} outerRadius={24} paddingAngle={0} dataKey="value" startAngle={90} endAngle={-270}>
                      {confidenceData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={chartColors[index % chartColors.length]} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="w-full h-2 bg-black/5 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${result.confidence * 100}%` }}
                className="h-full bg-green-600 rounded-full"
                style={{ boxShadow: '0 0 10px rgba(22, 163, 74, 0.4)' }}
              />
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white/90 backdrop-blur-3xl rounded-3xl p-8 shadow-2xl border border-white flex-1"
        >
          <h3 className="text-[10px] font-black text-neutral-500 uppercase tracking-widest mb-8">Threat Assessment</h3>
          <div className="flex flex-col items-center">
            <div className="relative w-48 h-24 overflow-hidden mb-8">
              <div className="absolute top-0 left-0 w-48 h-48 rounded-full border-[12px] border-black/5"></div>
              <div 
                className="absolute top-0 left-0 w-48 h-48 rounded-full border-[12px] border-emerald-600" 
                style={{ 
                  clipPath: `polygon(0 0, 100% 0, 100% 50%, 0 50%)`,
                  transform: `rotate(${result.environmentalImpact.threatLevel === 'Low' ? -45 : result.environmentalImpact.threatLevel === 'Medium' ? 0 : 45}deg)`,
                  filter: 'drop-shadow(0 0 10px rgba(5, 150, 105, 0.3))'
                }}
              ></div>
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex flex-col items-center">
                <span className="text-2xl font-black text-neutral-900">{result.environmentalImpact.threatLevel}</span>
                <span className="text-[10px] text-neutral-500 uppercase font-black tracking-widest">Risk Level</span>
              </div>
            </div>
            <p className="text-xs text-neutral-700 text-center leading-relaxed font-black uppercase tracking-tighter">
              Impact forecast indicates {result.environmentalImpact.threatLevel.toLowerCase()} disruption to local ecosystems.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Main Content Area */}
      <div className="col-span-12 md:col-span-8 flex flex-col gap-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Impact Breakdown */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/90 backdrop-blur-3xl rounded-3xl p-8 shadow-2xl border border-white"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-red-500/10 text-red-700 rounded-xl flex items-center justify-center border border-red-500/20">
                <Wind size={20} />
              </div>
              <h3 className="text-xs font-black uppercase tracking-widest text-neutral-900 underline underline-offset-8 decoration-2 decoration-red-500/20">Impact Analysis</h3>
            </div>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <div className="w-1.5 h-1.5 rounded-full bg-red-600 mt-2 shrink-0"></div>
                <div>
                  <p className="text-sm font-black text-neutral-900">Soil & Land</p>
                  <p className="text-[11px] text-neutral-700 font-bold leading-relaxed mt-1">{result.environmentalImpact.soil}</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-2 shrink-0"></div>
                <div>
                  <p className="text-sm font-black text-neutral-900">Hydro-Analysis</p>
                  <p className="text-[11px] text-neutral-700 font-bold leading-relaxed mt-1">{result.environmentalImpact.water}</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-2 shrink-0"></div>
                <div>
                  <p className="text-sm font-black text-neutral-900">Atmosphere</p>
                  <p className="text-[11px] text-neutral-700 font-bold leading-relaxed mt-1">{result.environmentalImpact.air}</p>
                </div>
              </li>
            </ul>
          </motion.div>

          {/* Disposal Guide */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-emerald-700/80 backdrop-blur-2xl rounded-3xl p-8 shadow-2xl text-white"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center border border-white/20">
                <Recycle size={20} />
              </div>
              <h3 className="text-xs font-black uppercase tracking-widest underline underline-offset-8 decoration-2 decoration-white/20">Handling Protocol</h3>
            </div>
            <div className="space-y-4">
              {result.disposalGuidance.recycling.map((step, idx) => (
                <div key={idx} className="flex items-center gap-4 bg-white/10 p-4 rounded-2xl border border-white/10 group hover:bg-white/20 transition-all cursor-default">
                  <div className="w-6 h-6 rounded-full border-2 border-white/40 flex items-center justify-center text-[10px] font-black shrink-0 group-hover:border-white">
                    {idx + 1}
                  </div>
                  <p className="text-xs font-bold leading-relaxed">{step}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Forecast & Health */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 flex-1">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="col-span-2 bg-white/90 backdrop-blur-3xl rounded-3xl p-8 shadow-2xl border border-white flex flex-col"
          >
            <div className="flex justify-between items-center mb-10">
              <h3 className="text-[10px] font-black text-neutral-500 uppercase tracking-widest">Decomposition Lifecycle</h3>
              <span className="text-[10px] font-black bg-white/40 backdrop-blur px-3 py-1 rounded-full text-neutral-900 border border-white/50 shadow-sm">Est. {result.environmentalImpact.decompositionTime}</span>
            </div>
            
            <div className="flex-1 flex items-end gap-4 pb-4">
              {['Org', 'Pap', result.predictedClass.substring(0, 3), 'Met', 'Gla'].map((label, idx) => (
                <div key={idx} className="flex-1 flex flex-col gap-2 group">
                  <div 
                    className={cn(
                      "w-full rounded-t-xl transition-all duration-700",
                      label === result.predictedClass.substring(0, 3) ? "bg-emerald-600 h-[90%] shadow-[0_0_15px_rgba(5,150,105,0.3)]" : "bg-black/5 h-[30%] group-hover:bg-white/40 group-hover:h-[40%]"
                    )}
                  />
                  <span className={cn(
                    "text-[9px] font-black uppercase text-center tracking-tighter",
                    label === result.predictedClass.substring(0, 3) ? "text-emerald-700" : "text-neutral-400"
                  )}>{label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/90 backdrop-blur-3xl rounded-3xl p-8 shadow-2xl border border-white flex flex-col items-center justify-center text-center group"
          >
            <div className="w-14 h-14 rounded-full bg-amber-500/10 text-amber-700 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform border border-amber-500/20">
              <Info size={28} />
            </div>
            <p className="text-[10px] font-black uppercase tracking-widest text-neutral-500 mb-2">Safety Vector</p>
            <p className="text-xs font-bold leading-relaxed text-neutral-900">
              {result.healthRisks.substring(0, 100)}...
            </p>
            <button className="mt-6 text-[10px] font-black uppercase text-emerald-700 tracking-widest border-b-2 border-emerald-700/20 hover:border-emerald-700 pb-1 transition-all">Full Safety Data</button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
