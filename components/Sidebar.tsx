import React, { useState, useRef } from 'react';
import { Search, ChevronDown, ChevronRight, BrainCircuit, Sparkles, Loader2, ListChecks, AlertCircle, MapPin } from 'lucide-react';
import { INFRA_TOOLKIT } from '../constants';
import { InfrastructureType, InfrastructureCategory, ProjectMarker } from '../types';
import { getBarrenLandSuggestions } from '../services/aiAdvisor';

interface SidebarProps {
  onSearch: (region: string) => void;
  onDragStart: (type: InfrastructureType) => void;
  activeRegion: string;
  selectedProject: ProjectMarker | null;
  width: number;
  onWidthChange: (newWidth: number) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  onSearch, 
  onDragStart, 
  activeRegion, 
  selectedProject, 
  width, 
  onWidthChange 
}) => {
  const [searchValue, setSearchValue] = useState('');
  const [openCategory, setOpenCategory] = useState<InfrastructureCategory | null>('Transport');
  const [aiSuggestions, setAiSuggestions] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const isResizing = useRef(false);

  const SUGGESTED_REGIONS = ['Whitefield', 'Indiranagar', 'Electronic City', 'Koramangala', 'Jayanagar'];

  // --- NEW: Centralized search logic ---
  const triggerSearch = () => {
    if (searchValue.trim()) {
      setValidationError(null);
      onSearch(searchValue);
    } else {
      setValidationError("Please enter a neighborhood name.");
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    triggerSearch();
  };

  // --- NEW: Explicitly handle the Enter key ---
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      triggerSearch();
    }
  };

  const toggleCategory = (cat: InfrastructureCategory) => {
    setOpenCategory(openCategory === cat ? null : cat);
  };

  const fetchAiOpportunities = async () => {
    if (!activeRegion || activeRegion === 'Central Bengaluru' && !searchValue) {
      setValidationError("Select a neighborhood before scanning.");
      return;
    }

    setValidationError(null);
    setIsAiLoading(true);
    try {
      const suggestion = await getBarrenLandSuggestions(activeRegion);
      setAiSuggestions(suggestion);
    } catch (err) {
      setValidationError("Intelligence core offline.");
    } finally {
      setIsAiLoading(false);
    }
  };

  const startResizing = (e: React.MouseEvent) => {
    isResizing.current = true;
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', stopResizing);
  };

  const stopResizing = () => {
    isResizing.current = false;
    document.removeEventListener('mousemove', handleMouseMove);
    document.removeEventListener('mouseup', stopResizing);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (isResizing.current) {
      const newWidth = Math.max(280, Math.min(800, e.clientX));
      onWidthChange(newWidth);
    }
  };

  const renderFormattedText = (text: string) => {
    const cleanText = text.replace(/#+\s?/g, '').replace(/^[\-\*\d\.\s]+/, '');
    const parts = cleanText.split(/(\*\*.*?\*\*)/g);
    
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i} className="font-extrabold text-slate-900 drop-shadow-sm">{part.slice(2, -2)}</strong>;
      }
      return <span key={i}>{part}</span>;
    });
  };

  const reasoningContent = selectedProject?.result.aiReasoning || aiSuggestions;
  const points = reasoningContent 
    ? reasoningContent.split('\n').filter(p => {
        const trimmed = p.trim();
        return trimmed.length > 0 && !/^#+$/.test(trimmed);
      }) 
    : [];

  return (
    <div 
      className="h-full bg-white shadow-xl flex flex-col z-20 border-r border-slate-200 relative select-none"
      style={{ width: `${width}px` }}
    >
      <div 
        className="absolute top-0 right-0 w-1.5 h-full cursor-col-resize hover:bg-blue-500/20 active:bg-blue-500/40 transition-colors z-30"
        onMouseDown={startResizing}
      />

      <div className="p-6 border-b border-slate-100 shrink-0">
        <h1 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <BrainCircuit className="text-blue-600 w-6 h-6" />
          InfraAI Bengaluru
        </h1>
        <p className="text-[10px] text-slate-400 mt-1 uppercase tracking-widest font-black">
          AI Urban Advisor
        </p>
      </div>

      <div className="p-6 flex-1 overflow-y-auto custom-scrollbar">
        <div className="mb-6">
          <form onSubmit={handleSearchSubmit} className="relative mb-2">
            <input
              type="text"
              placeholder="Search neighborhood..."
              className={`w-full pl-10 pr-4 py-2.5 bg-slate-100 border-2 rounded-xl outline-none text-sm font-medium transition-all ${validationError ? 'border-rose-200 bg-rose-50' : 'border-transparent focus:border-blue-500'}`}
              value={searchValue}
              onChange={(e) => {
                setSearchValue(e.target.value);
                if (validationError) setValidationError(null);
              }}
              // --- ADDED THIS LINE ---
              onKeyDown={handleKeyDown}
            />
            <Search 
              // --- ADDED CLICK HANDLER ---
              onClick={triggerSearch}
              className={`absolute left-3 top-3 w-4.5 h-4.5 cursor-pointer hover:text-blue-500 transition-colors ${validationError ? 'text-rose-400' : 'text-slate-400'}`} 
            />
          </form>
          
          <div className="flex flex-wrap gap-1.5">
            {SUGGESTED_REGIONS.map(reg => (
              <button 
                key={reg}
                onClick={() => {
                  setSearchValue(reg);
                  onSearch(reg);
                }}
                className="text-[9px] font-bold text-slate-500 bg-slate-100 hover:bg-slate-200 px-2 py-1 rounded-md transition-colors uppercase tracking-tight"
              >
                {reg}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-8 p-5 bg-slate-50 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">
          {validationError && (
            <div className="absolute top-0 left-0 w-full bg-rose-500 text-white py-2 px-4 flex items-center gap-2 z-10">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span className="text-[10px] font-bold uppercase tracking-wide">{validationError}</span>
            </div>
          )}

          <div className="flex items-center justify-between mb-4 mt-2">
            <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
              Region Analysis
            </h3>
            {!selectedProject && (
              <button 
                onClick={fetchAiOpportunities}
                disabled={isAiLoading}
                className="text-[9px] font-bold text-white bg-indigo-600 px-3 py-1.5 rounded-lg hover:bg-indigo-700 disabled:opacity-50 flex items-center gap-2"
              >
                {isAiLoading ? <Loader2 className="w-3 h-3 animate-spin" /> : 'SCAN AREA'}
              </button>
            )}
          </div>
          
          <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-inner min-h-[140px]">
            {points.length > 0 ? (
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-slate-50">
                  <MapPin className="w-4 h-4 text-indigo-500" />
                  <span className="text-[11px] font-black text-slate-800 uppercase tracking-tight">Placement Suggestions</span>
                </div>
                <ul className="space-y-3">
                  {points.map((point, idx) => (
                    <li key={idx} className="flex gap-3 text-[12px] text-slate-600 leading-relaxed">
                      <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0 mt-1.5" />
                      <div>{renderFormattedText(point)}</div>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-10 text-center">
                <BrainCircuit className="w-6 h-6 text-slate-200 mb-4" />
                <p className="text-[11px] text-slate-400 italic px-6">
                  {isAiLoading ? 'Synthesizing urban data...' : 'Click "SCAN" to identify high-potential sites in ' + activeRegion}
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">
            Infrastructure Toolkit
          </h3>
          {(Object.keys(INFRA_TOOLKIT) as InfrastructureCategory[]).map((category) => (
            <div key={category} className="border border-slate-100 rounded-xl overflow-hidden shadow-sm group">
              <button
                onClick={() => toggleCategory(category)}
                className={`w-full flex items-center justify-between p-4 text-left ${openCategory === category ? 'bg-slate-50' : 'bg-white hover:bg-slate-50'}`}
              >
                <span className="text-xs font-bold text-slate-700">{category}</span>
                {openCategory === category ? <ChevronDown className="w-4 h-4 text-slate-400" /> : <ChevronRight className="w-4 h-4 text-slate-400" />}
              </button>
              {openCategory === category && (
                <div className="p-3 bg-white grid grid-cols-1 gap-2 border-t border-slate-50">
                  {INFRA_TOOLKIT[category].map((item) => (
                    <div
                      key={item.type}
                      draggable
                      onDragStart={() => onDragStart(item.type)}
                      className="group flex items-center gap-3 p-3 rounded-lg cursor-grab hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-all active:scale-95"
                    >
                      <div className={`p-2 rounded-lg ${item.color} text-white shadow-sm transition-transform group-hover:scale-110`}>{item.icon}</div>
                      <div className="min-w-0 flex-1">
                        <div className="text-[11px] font-bold text-slate-800">{item.label}</div>
                        <div className="text-[9px] text-slate-400 leading-tight">{item.description}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;