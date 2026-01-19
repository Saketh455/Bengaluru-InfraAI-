
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import MapContainer from './components/MapContainer';
import SimulationPanel from './components/SimulationPanel';
import { InfrastructureType, ProjectMarker } from './types';
import { getAIUrbanAnalysis } from './services/aiAdvisor';
import { BrainCircuit } from 'lucide-react';

const App: React.FC = () => {
  const [activeSearch, setActiveSearch] = useState<string>('Central Bengaluru');
  const [draggingType, setDraggingType] = useState<InfrastructureType | null>(null);
  const [markers, setMarkers] = useState<ProjectMarker[]>([]);
  const [selectedProject, setSelectedProject] = useState<ProjectMarker | null>(null);
  const [isAnalysing, setIsAnalysing] = useState(false);
  const [sidebarWidth, setSidebarWidth] = useState(320);

  const handleSearch = (region: string) => {
    setActiveSearch(region);
  };

  const handleDragStart = (type: InfrastructureType) => {
    setDraggingType(type);
  };

  const handleAddMarker = async (marker: ProjectMarker) => {
    setIsAnalysing(true);
    // Analysis is now purely AI-driven, grounded in search
    const aiResult = await getAIUrbanAnalysis(marker.position.lat, marker.position.lng, marker.type, activeSearch);
    
    const finalMarker = {
      ...marker,
      result: aiResult
    };

    setMarkers(prev => [...prev, finalMarker]);
    setSelectedProject(finalMarker);
    setIsAnalysing(false);
  };

  const handleSelectMarker = (marker: ProjectMarker) => {
    setSelectedProject(marker);
  };

  const handleDeleteProject = (id: string) => {
    setMarkers(prev => prev.filter(m => m.id !== id));
    setSelectedProject(null);
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-50 font-sans text-slate-900">
      <Sidebar 
        onSearch={handleSearch} 
        onDragStart={handleDragStart} 
        activeRegion={activeSearch}
        selectedProject={selectedProject}
        width={sidebarWidth}
        onWidthChange={setSidebarWidth}
      />

      <main className="flex-1 relative overflow-hidden bg-slate-200 h-full">
        <MapContainer 
          markers={markers}
          onAddMarker={handleAddMarker}
          onSelectMarker={handleSelectMarker}
          searchRegion={activeSearch}
          draggingType={draggingType}
        />

        <div className="absolute top-4 left-4 flex flex-col gap-2 pointer-events-none z-[1000]">
          <div className="bg-white/90 backdrop-blur px-4 py-3 rounded-2xl shadow-lg border border-slate-100 min-w-[220px]">
            <span className="text-[10px] text-slate-400 font-black block uppercase tracking-widest mb-1">Infrastructure Portfolio</span>
            <div className="flex items-end justify-between">
               <div>
                  <span className="text-xl font-black text-slate-800">{markers.length}</span>
                  <span className="text-[10px] font-bold text-slate-400 ml-1">SITES ANALYZED</span>
               </div>
               <span className="text-[10px] font-bold text-indigo-500 bg-indigo-50 px-2 py-0.5 rounded-full uppercase">Grounded AI</span>
            </div>
          </div>
          
          {isAnalysing && (
            <div className="bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-xl flex items-center gap-3 animate-pulse border border-slate-700">
              <BrainCircuit className="w-5 h-5 text-blue-400 animate-spin" />
              <div className="flex flex-col">
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Urban Intelligence Core</span>
                <span className="text-[11px] font-medium italic">Searching land usage & feasibility...</span>
              </div>
            </div>
          )}
        </div>
      </main>

      {selectedProject && (
        <SimulationPanel 
          id={selectedProject.id}
          result={selectedProject.result} 
          type={selectedProject.type} 
          onClose={() => setSelectedProject(null)}
          onDelete={handleDeleteProject}
        />
      )}
    </div>
  );
};

export default App;
