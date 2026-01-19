
import React, { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import { BENGALURU_CENTER, ALL_INFRA_ITEMS, MOCK_ZONES, INFRA_TOOLKIT } from '../constants';
import { InfrastructureType, ProjectMarker, InfrastructureCategory } from '../types';
import { Users, Filter, CheckCircle2, Circle } from 'lucide-react';

declare var L: any;

interface MapContainerProps {
  markers: ProjectMarker[];
  onAddMarker: (marker: ProjectMarker) => void;
  onSelectMarker: (marker: ProjectMarker) => void;
  searchRegion: string;
  draggingType: InfrastructureType | null;
}

const MapContainer: React.FC<MapContainerProps> = ({ 
  markers,
  onAddMarker,
  onSelectMarker,
  searchRegion, 
  draggingType 
}) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const leafletMap = useRef<any>(null);
  const markerLayer = useRef<any>(null);
  const densityLayer = useRef<any>(null);
  const boundaryLayer = useRef<any>(null);
  const [isReady, setIsReady] = useState(false);
  const [showDensityLayer, setShowDensityLayer] = useState(false);
  const [activeCategories, setActiveCategories] = useState<Set<InfrastructureCategory>>(
    new Set(Object.keys(INFRA_TOOLKIT) as InfrastructureCategory[])
  );
  const [ghostPos, setGhostPos] = useState<{ x: number, y: number } | null>(null);

  // Helper to map InfrastructureType to Category
  const getTypeCategory = useCallback((type: InfrastructureType): InfrastructureCategory | null => {
    for (const [category, items] of Object.entries(INFRA_TOOLKIT)) {
      if (items.some(item => item.type === type)) return category as InfrastructureCategory;
    }
    return null;
  }, []);

  // Filtered markers based on active categories
  const filteredMarkers = useMemo(() => {
    return markers.filter(m => {
      const cat = getTypeCategory(m.type);
      return cat && activeCategories.has(cat);
    });
  }, [markers, activeCategories, getTypeCategory]);

  useEffect(() => {
    if (mapRef.current && !leafletMap.current) {
      leafletMap.current = L.map(mapRef.current, {
        zoomControl: false,
        attributionControl: false
      }).setView([BENGALURU_CENTER.lat, BENGALURU_CENTER.lng], 12);
      
      L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
        maxZoom: 19
      }).addTo(leafletMap.current);

      L.control.zoom({ position: 'bottomright' }).addTo(leafletMap.current);
      markerLayer.current = L.layerGroup().addTo(leafletMap.current);
      densityLayer.current = L.layerGroup().addTo(leafletMap.current);
      boundaryLayer.current = L.layerGroup().addTo(leafletMap.current);
      setIsReady(true);
    }
  }, []);

  const getDensityColor = (d: number) => {
    return d > 0.9 ? '#800026' : d > 0.7 ? '#E31A1C' : d > 0.5 ? '#FD8D3C' : '#FFEDA0';
  };

  useEffect(() => {
    if (!isReady || !densityLayer.current) return;
    densityLayer.current.clearLayers();
    if (showDensityLayer) {
      Object.values(MOCK_ZONES).forEach((zone: any) => {
        if (zone.lat && zone.lng) {
          L.circle([zone.lat, zone.lng], {
            radius: zone.radius || 3000,
            fillColor: getDensityColor(zone.populationDensity),
            color: 'white', weight: 1, opacity: 0.3, fillOpacity: 0.5
          }).bindTooltip(`<b>${zone.name}</b>`, { sticky: true }).addTo(densityLayer.current);
        }
      });
    }
  }, [isReady, showDensityLayer]);

  // Use filteredMarkers instead of all markers
  useEffect(() => {
    if (markerLayer.current) {
      markerLayer.current.clearLayers();
      filteredMarkers.forEach(m => {
        const tool = ALL_INFRA_ITEMS.find(t => t.type === m.type);
        const customIcon = L.divIcon({
          className: 'custom-infra-marker',
          html: `<div class="flex items-center justify-center w-9 h-9 rounded-full shadow-lg border-2 border-white text-white ${tool?.color} transition-all hover:scale-110 active:scale-90">
                   <div class="pointer-events-none opacity-90 text-[10px] font-bold">
                    ${m.type.slice(0, 1)}
                   </div>
                 </div>`,
          iconSize: [36, 36],
          iconAnchor: [18, 18]
        });
        const marker = L.marker([m.position.lat, m.position.lng], { icon: customIcon });
        marker.on('click', () => onSelectMarker(m));
        marker.addTo(markerLayer.current);
      });
    }
  }, [filteredMarkers, onSelectMarker]);

  useEffect(() => {
    if (searchRegion && isReady && leafletMap.current && boundaryLayer.current) {
      boundaryLayer.current.clearLayers();
      const zoneKey = searchRegion.toLowerCase();
      const zoneData = MOCK_ZONES[zoneKey];
      if (zoneData) {
        L.circle([zoneData.lat, zoneData.lng], {
          radius: zoneData.radius || 2500,
          color: '#3b82f6', weight: 2, dashArray: '5, 10', fillColor: '#3b82f6', fillOpacity: 0.05
        }).addTo(boundaryLayer.current);
        leafletMap.current.flyTo([zoneData.lat, zoneData.lng], 14, { duration: 1.5 });
      }
    }
  }, [searchRegion, isReady]);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    if (draggingType) {
      const rect = mapRef.current?.getBoundingClientRect();
      if (rect) setGhostPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    }
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setGhostPos(null);
    if (!draggingType || !leafletMap.current) return;
    const rect = mapRef.current?.getBoundingClientRect();
    if (!rect) return;
    const point = L.point(e.clientX - rect.left, e.clientY - rect.top);
    const latlng = leafletMap.current.containerPointToLatLng(point);
    const { lat, lng } = latlng;
    
    const placeholderResult = {
      suitabilityScore: 0,
      predictedImpact: "Analyzing...",
      priorityRanking: "Pending",
      equityImpact: "Pending",
      accessibilityScore: 0,
      populationGrowthFactor: 0
    };
    
    onAddMarker({ id: `p-${Date.now()}`, type: draggingType, position: { lat, lng }, result: placeholderResult as any });
  }, [draggingType, searchRegion, onAddMarker]);

  const toggleCategory = (cat: InfrastructureCategory) => {
    setActiveCategories(prev => {
      const next = new Set(prev);
      if (next.has(cat)) next.delete(cat);
      else next.add(cat);
      return next;
    });
  };

  const activeTool = draggingType ? ALL_INFRA_ITEMS.find(t => t.type === draggingType) : null;

  return (
    <div className="relative w-full h-full">
      <div 
        ref={mapRef} 
        className="w-full h-full z-0 outline-none cursor-crosshair"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={() => setGhostPos(null)}
      />
      {ghostPos && activeTool && (
        <div 
          className="absolute pointer-events-none z-[1500] -translate-x-1/2 -translate-y-1/2"
          style={{ left: ghostPos.x, top: ghostPos.y }}
        >
          <div className={`w-10 h-10 rounded-full ${activeTool.color} opacity-40 border-2 border-white shadow-xl flex items-center justify-center animate-pulse`}>
            <div className="text-white font-bold text-[10px]">{activeTool.type.slice(0, 1)}</div>
          </div>
        </div>
      )}

      {/* Map Controls */}
      <div className="absolute top-4 right-4 z-[1000] flex flex-col gap-3 items-end">
        {/* Density Toggle */}
        <button
          onClick={() => setShowDensityLayer(!showDensityLayer)}
          className={`p-3 rounded-xl shadow-xl border flex items-center gap-2 transition-all ${showDensityLayer ? 'bg-indigo-600 text-white border-indigo-500' : 'bg-white text-slate-600 border-slate-200'}`}
        >
          <Users className="w-4 h-4" />
          <span className="text-xs font-bold uppercase tracking-wider">Density Heatmap</span>
        </button>

        {/* Filter Panel */}
        <div className="bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-slate-200 shadow-2xl w-56">
          <div className="flex items-center gap-2 mb-4 border-b border-slate-100 pb-2">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.15em]">Marker Filters</span>
          </div>
          <div className="space-y-2">
            {(Object.keys(INFRA_TOOLKIT) as InfrastructureCategory[]).map(cat => {
              const isActive = activeCategories.has(cat);
              const count = markers.filter(m => getTypeCategory(m.type) === cat).length;
              return (
                <button
                  key={cat}
                  onClick={() => toggleCategory(cat)}
                  className={`w-full flex items-center justify-between p-2 rounded-lg transition-all border ${isActive ? 'bg-slate-50 border-slate-200' : 'bg-transparent border-transparent opacity-50 grayscale hover:grayscale-0 hover:opacity-100'}`}
                >
                  <div className="flex items-center gap-2">
                    {isActive ? <CheckCircle2 className="w-3.5 h-3.5 text-indigo-500" /> : <Circle className="w-3.5 h-3.5 text-slate-300" />}
                    <span className={`text-[11px] font-bold ${isActive ? 'text-slate-800' : 'text-slate-400'}`}>{cat}</span>
                  </div>
                  {count > 0 && (
                    <span className="text-[9px] font-black bg-slate-200 text-slate-600 px-1.5 py-0.5 rounded-full">
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          {activeCategories.size < Object.keys(INFRA_TOOLKIT).length && (
             <button 
              onClick={() => setActiveCategories(new Set(Object.keys(INFRA_TOOLKIT) as InfrastructureCategory[]))}
              className="w-full mt-3 pt-3 border-t border-slate-50 text-[9px] font-black text-indigo-500 uppercase hover:text-indigo-600 transition-colors"
             >
               Reset Filters
             </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default MapContainer;
