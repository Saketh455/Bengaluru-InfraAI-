
export enum InfrastructureType {
  METRO = 'METRO',
  BUS_TERMINAL = 'BUS_TERMINAL',
  HOSPITAL = 'HOSPITAL',
  CLINIC = 'CLINIC',
  SCHOOL = 'SCHOOL',
  UNIVERSITY = 'UNIVERSITY',
  WATER_PLANT = 'WATER_PLANT',
  RESERVOIR = 'RESERVOIR',
  SOLAR_GRID = 'SOLAR_GRID',
  POWER_SUBSTATION = 'POWER_SUBSTATION',
  TECH_PARK = 'TECH_PARK',
  MANUFACTURING_HUB = 'MANUFACTURING_HUB',
  DATA_CENTER = 'DATA_CENTER'
}

export type InfrastructureCategory = 'Transport' | 'Healthcare' | 'Education' | 'Water' | 'Energy' | 'Industries';

export interface SimulationResult {
  suitabilityScore: number;
  predictedImpact: string;
  priorityRanking: string;
  equityImpact: string;
  accessibilityScore: number;
  populationGrowthFactor: number;
  landPriceEstimate?: string;
  demographicInsight?: string;
  spatialFeasibility?: string;
  aiReasoning?: string;
  estimatedBudget?: string;
}

export interface ProjectMarker {
  id: string;
  type: InfrastructureType;
  position: { lat: number; lng: number };
  result: SimulationResult;
}
