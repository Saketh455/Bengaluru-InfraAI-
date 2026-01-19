
import React from 'react';
// Fix: Added BrainCircuit to the imports from lucide-react
import { X, TrendingUp, Users, Target, Activity, Trash2, MapPin, Landmark, Sparkles, AlertTriangle, BrainCircuit } from 'lucide-react';
import { SimulationResult, InfrastructureType } from '../types';
import { ALL_INFRA_ITEMS } from '../constants';

interface SimulationPanelProps {
  id: string;
  result: SimulationResult;
  type: InfrastructureType;
  onClose: () => void;
  onDelete: (id: string) => void;
}

const SimulationPanel: React.FC<SimulationPanelProps> = ({ id, result, type, onClose, onDelete }) => {
  const tool = ALL_INFRA_ITEMS.find(t => t.type === type);

  const getPriorityColor = (ranking: string) => {
    switch (ranking) {
      case 'Critical': return 'text-rose-600 bg-rose-50 border-rose-100';
      case 'High': return 'text-orange-600 bg-orange-50 border-orange-100';
      case 'Medium': return 'text-amber-600 bg-amber-50 border-amber-100';
      default: return 'text-emerald-600 bg-emerald-50 border-emerald-100';
    }
  };

  const getFeasibilityBadge = (status?: string) => {
    if (status === 'Restricted') return <span className="flex items-center gap-1 text-[9px] font-bold text-rose-500 bg-rose-50 px-2 py-0.5 rounded-full"><AlertTriangle className="w-3 h-3" /> RESTRICTED ZONE</span>;
    if (status === 'Permitted') return <span className="flex items-center gap-1 text-[9px] font-bold text-emerald-500 bg-emerald-50 px-2 py-0.5 rounded-full"><Sparkles className="w-3 h-3" /> PERMITTED</span>;
    return <span className="flex items-center gap-1 text-[9px] font-bold text-blue-500 bg-blue-50 px-2 py-0.5 rounded-full">REVIEW REQUIRED</span>;
  };

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 w-[600px] bg-white rounded-3xl shadow-2xl border border-slate-200 z-[3000] animate-in slide-in-from-bottom duration-300 overflow-hidden max-h-[85vh] flex flex-col">
      <div className="p-6 overflow-y-auto">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className={`p-4 rounded-2xl ${tool?.color} text-white shadow-lg`}>
              {tool?.icon}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-slate-800">{tool?.label} Analysis</h2>
                {getFeasibilityBadge(result.spatialFeasibility)}
              </div>
              <p className="text-xs text-slate-400 font-mono">NODE ID: {id.slice(-8).toUpperCase()}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => onDelete(id)}
              className="p-2.5 bg-rose-50 text-rose-500 hover:bg-rose-100 rounded-xl transition-colors"
              title="Decommission Project"
            >
              <Trash2 className="w-5 h-5" />
            </button>
            <button onClick={onClose} className="p-2.5 hover:bg-slate-100 rounded-xl transition-colors">
              <X className="w-5 h-5 text-slate-400" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col justify-center">
            <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1 tracking-wider">Suitability</span>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-black text-slate-800">{result.suitabilityScore}</span>
              <span className="text-sm font-bold text-slate-300">/ 100</span>
            </div>
          </div>

          <div className={`p-4 rounded-2xl border flex flex-col justify-center ${getPriorityColor(result.priorityRanking)}`}>
            <span className="text-[10px] font-bold uppercase opacity-70 block mb-1 tracking-wider">AI Priority</span>
            <span className="text-2xl font-black">{result.priorityRanking}</span>
          </div>

          <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-2xl flex flex-col justify-center">
            <span className="text-[10px] font-bold text-indigo-400 uppercase block mb-1 tracking-wider">Market Valuation</span>
            <span className="text-xs font-black text-indigo-700 leading-tight">
              {result.landPriceEstimate || "Querying..."}
            </span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-blue-50/50 p-5 rounded-2xl border border-blue-100">
            <h4 className="text-[10px] font-black text-blue-500 uppercase flex items-center gap-2 mb-3 tracking-widest">
              <Activity className="w-4 h-4" />
              AI Strategic Reasoning
            </h4>
            <p className="text-sm text-slate-700 leading-relaxed italic">
              "{result.aiReasoning || result.predictedImpact}"
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <h4 className="text-[10px] font-black text-slate-400 uppercase flex items-center gap-2 mb-3 tracking-widest">
                <Users className="w-3.5 h-3.5" />
                Catchment Demographics
              </h4>
              <p className="text-xs text-slate-600 font-medium">
                {result.demographicInsight || "High density middle-income demographic area with rapid urbanization."}
              </p>
            </div>
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <h4 className="text-[10px] font-black text-slate-400 uppercase flex items-center gap-2 mb-3 tracking-widest">
                <Landmark className="w-3.5 h-3.5" />
                Economic Impact
              </h4>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-slate-400 font-bold uppercase">Estimated Budget</span>
                  <span className="text-xs font-bold text-slate-700">{result.estimatedBudget || "₹45 Cr+"}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-slate-400 font-bold uppercase">Accessibility Score</span>
                  <span className="text-xs font-bold text-slate-700">{result.accessibilityScore}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="bg-slate-900 px-6 py-4 flex items-center justify-between text-white">
        <div className="flex items-center gap-2">
           <BrainCircuit className="w-4 h-4 text-blue-400" />
           <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80">Gemini Urban Engine 3.1</span>
        </div>
        <div className="flex gap-4">
           <span className="text-[10px] font-bold text-blue-400 uppercase">Search Grounding Enabled</span>
        </div>
      </div>
    </div>
  );
};

export default SimulationPanel;
