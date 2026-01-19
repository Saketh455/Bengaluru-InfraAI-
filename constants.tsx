
import React from 'react';
import { 
  TrainFront, Hospital, Droplets, Sun, Bus, 
  Stethoscope, GraduationCap, School, Waves, Zap,
  Building2, Factory, Database
} from 'lucide-react';
import { InfrastructureType, InfrastructureCategory } from './types';

export const BENGALURU_CENTER = { lat: 12.9716, lng: 77.5946 };

export interface ToolkitItem {
  type: InfrastructureType;
  label: string;
  icon: React.ReactNode;
  color: string;
  description: string;
}

export const INFRA_TOOLKIT: Record<InfrastructureCategory, ToolkitItem[]> = {
  'Transport': [
    {
      type: InfrastructureType.METRO,
      label: 'Metro Station',
      icon: <TrainFront className="w-5 h-5" />,
      color: 'bg-emerald-500',
      description: 'High-capacity rapid transit station.'
    },
    {
      type: InfrastructureType.BUS_TERMINAL,
      label: 'Bus Terminal',
      icon: <Bus className="w-5 h-5" />,
      color: 'bg-emerald-600',
      description: 'Intermodal transit hub.'
    }
  ],
  'Healthcare': [
    {
      type: InfrastructureType.HOSPITAL,
      label: 'Hospital',
      icon: <Hospital className="w-5 h-5" />,
      color: 'bg-rose-500',
      description: 'Full-service medical facility.'
    },
    {
      type: InfrastructureType.CLINIC,
      label: 'Clinic',
      icon: <Stethoscope className="w-5 h-5" />,
      color: 'bg-rose-400',
      description: 'Primary care community center.'
    }
  ],
  'Education': [
    {
      type: InfrastructureType.SCHOOL,
      label: 'Public School',
      icon: <School className="w-5 h-5" />,
      color: 'bg-indigo-500',
      description: 'K-12 primary/secondary education.'
    },
    {
      type: InfrastructureType.UNIVERSITY,
      label: 'University',
      icon: <GraduationCap className="w-5 h-5" />,
      color: 'bg-indigo-600',
      description: 'Higher education & research campus.'
    }
  ],
  'Water': [
    {
      type: InfrastructureType.WATER_PLANT,
      label: 'Water Plant',
      icon: <Droplets className="w-5 h-5" />,
      color: 'bg-blue-500',
      description: 'Treatment & distribution facility.'
    },
    {
      type: InfrastructureType.RESERVOIR,
      label: 'Reservoir',
      icon: <Waves className="w-5 h-5" />,
      color: 'bg-blue-600',
      description: 'Strategic water storage unit.'
    }
  ],
  'Energy': [
    {
      type: InfrastructureType.SOLAR_GRID,
      label: 'Solar Grid',
      icon: <Sun className="w-5 h-5" />,
      color: 'bg-amber-500',
      description: 'Renewable microgrid array.'
    },
    {
      type: InfrastructureType.POWER_SUBSTATION,
      label: 'Substation',
      icon: <Zap className="w-5 h-5" />,
      color: 'bg-amber-600',
      description: 'Grid distribution node.'
    }
  ],
  'Industries': [
    {
      type: InfrastructureType.TECH_PARK,
      label: 'Tech Park',
      icon: <Building2 className="w-5 h-5" />,
      color: 'bg-slate-700',
      description: 'Corporate hub for tech conglomerates.'
    },
    {
      type: InfrastructureType.MANUFACTURING_HUB,
      label: 'Manufacturing Hub',
      icon: <Factory className="w-5 h-5" />,
      color: 'bg-slate-800',
      description: 'Industrial zone for large-scale production.'
    },
    {
      type: InfrastructureType.DATA_CENTER,
      label: 'Data Center',
      icon: <Database className="w-5 h-5" />,
      color: 'bg-slate-900',
      description: 'Hyper-scale cloud infrastructure facility.'
    }
  ]
};

// Flatten for easy lookup
export const ALL_INFRA_ITEMS = Object.values(INFRA_TOOLKIT).flat();

export const MOCK_ZONES: Record<string, any> = {
  'whitefield': { 
    name: 'Whitefield', 
    populationDensity: 0.82, 
    infraGapIndex: 0.65, 
    socioEconomicStatus: 0.75, 
    growthRate: 0.92,
    lat: 12.9698,
    lng: 77.7500,
    radius: 3500
  },
  'indiranagar': { 
    name: 'Indiranagar', 
    populationDensity: 0.92, 
    infraGapIndex: 0.2, 
    socioEconomicStatus: 0.95, 
    growthRate: 0.3,
    lat: 12.9719,
    lng: 77.6412,
    radius: 2000
  },
  'electronic city': { 
    name: 'Electronic City', 
    populationDensity: 0.68, 
    infraGapIndex: 0.55, 
    socioEconomicStatus: 0.65, 
    growthRate: 0.85,
    lat: 12.8452,
    lng: 77.6635,
    radius: 4000
  },
  'koramangala': { 
    name: 'Koramangala', 
    populationDensity: 0.88, 
    infraGapIndex: 0.3, 
    socioEconomicStatus: 0.88, 
    growthRate: 0.45,
    lat: 12.9352,
    lng: 77.6245,
    radius: 2500
  },
  'yelahanka': {
    name: 'Yelahanka',
    populationDensity: 0.45,
    infraGapIndex: 0.68,
    socioEconomicStatus: 0.55,
    growthRate: 0.88,
    lat: 13.1007,
    lng: 77.5963,
    radius: 4500
  },
  'jayanagar': {
    name: 'Jayanagar',
    populationDensity: 0.96,
    infraGapIndex: 0.15,
    socioEconomicStatus: 0.9,
    growthRate: 0.25,
    lat: 12.9299,
    lng: 77.5824,
    radius: 1800
  },
  'hebbal': {
    name: 'Hebbal',
    populationDensity: 0.75,
    infraGapIndex: 0.45,
    socioEconomicStatus: 0.8,
    growthRate: 0.82,
    lat: 13.0354,
    lng: 77.5988,
    radius: 3000
  },
  'hsr layout': {
    name: 'HSR Layout',
    populationDensity: 0.8,
    infraGapIndex: 0.35,
    socioEconomicStatus: 0.85,
    growthRate: 0.75,
    lat: 12.9121,
    lng: 77.6446,
    radius: 2200
  },
  'malleshwaram': {
    name: 'Malleshwaram',
    populationDensity: 0.94,
    infraGapIndex: 0.18,
    socioEconomicStatus: 0.88,
    growthRate: 0.22,
    lat: 12.9982,
    lng: 77.5711,
    radius: 1500
  },
  'marathahalli': {
    name: 'Marathahalli',
    populationDensity: 0.85,
    infraGapIndex: 0.62,
    socioEconomicStatus: 0.68,
    growthRate: 0.88,
    lat: 12.9569,
    lng: 77.7011,
    radius: 2800
  },
  'sarjapur': {
    name: 'Sarjapur',
    populationDensity: 0.35,
    infraGapIndex: 0.75,
    socioEconomicStatus: 0.5,
    growthRate: 0.95,
    lat: 12.8557,
    lng: 77.7852,
    radius: 5000
  },
  'banashankari': {
    name: 'Banashankari',
    populationDensity: 0.82,
    infraGapIndex: 0.4,
    socioEconomicStatus: 0.72,
    growthRate: 0.55,
    lat: 12.9254,
    lng: 77.5468,
    radius: 3200
  },
  'btm layout': {
    name: 'BTM Layout',
    populationDensity: 0.9,
    infraGapIndex: 0.48,
    socioEconomicStatus: 0.75,
    growthRate: 0.6,
    lat: 12.9166,
    lng: 77.6101,
    radius: 2000
  },
  'rajajinagar': {
    name: 'Rajajinagar',
    populationDensity: 0.93,
    infraGapIndex: 0.22,
    socioEconomicStatus: 0.85,
    growthRate: 0.28,
    lat: 12.9901,
    lng: 77.5525,
    radius: 1700
  },
  'vijayanagar': {
    name: 'Vijayanagar',
    populationDensity: 0.88,
    infraGapIndex: 0.35,
    socioEconomicStatus: 0.78,
    growthRate: 0.42,
    lat: 12.9714,
    lng: 77.5303,
    radius: 2500
  },
  'nagawara': {
    name: 'Nagawara',
    populationDensity: 0.72,
    infraGapIndex: 0.58,
    socioEconomicStatus: 0.6,
    growthRate: 0.88,
    lat: 13.0285,
    lng: 77.6254,
    radius: 2800
  }
};

export const DEFAULT_ZONE = {
  name: 'Standard Urban Zone',
  populationDensity: 0.5,
  infraGapIndex: 0.4,
  socioEconomicStatus: 0.5,
  growthRate: 0.5
};
