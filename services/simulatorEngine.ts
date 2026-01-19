
// Fix: Removed non-existent export ZoneData from imports
import { InfrastructureType, SimulationResult } from '../types';
import { MOCK_ZONES, DEFAULT_ZONE, BENGALURU_CENTER } from '../constants';

/**
 * Mocks the predictive analytics framework using a heuristic model
 * based on the methodology described in the research paper.
 */
export const calculateInvestmentScore = (
  lat: number,
  lng: number,
  type: InfrastructureType,
  regionName?: string
): SimulationResult => {
  // 1. Identify Zone Characteristics
  const zone = regionName && MOCK_ZONES[regionName.toLowerCase()] 
    ? MOCK_ZONES[regionName.toLowerCase()] 
    : DEFAULT_ZONE;

  // 2. Feature Engineering Logic (Simulated)
  // Distance from city center affects accessibility
  const distFromCenter = Math.sqrt(
    Math.pow(lat - BENGALURU_CENTER.lat, 2) + Math.pow(lng - BENGALURU_CENTER.lng, 2)
  );
  
  const accessibilityBase = 1 - Math.min(distFromCenter * 5, 0.8);
  const popGrowth = zone.growthRate;
  const gap = zone.infraGapIndex;
  const equityNeed = 1 - zone.socioEconomicStatus;

  let rawScore = 0;
  let impactDescription = '';
  let equityImpact: 'Low' | 'Medium' | 'High' = 'Low';

  switch (type) {
    case InfrastructureType.METRO:
      // Metro thrives in high density, high growth corridors with decent current connectivity
      rawScore = (zone.populationDensity * 40) + (popGrowth * 40) + (accessibilityBase * 20);
      impactDescription = "Optimizes transit throughput in high-density corridors, reducing peak-hour congestion by an estimated 22%.";
      equityImpact = zone.socioEconomicStatus < 0.6 ? 'High' : 'Medium';
      break;

    case InfrastructureType.HOSPITAL:
      // Hospitals are most needed where gap is high and socio-economic status is lower
      rawScore = (gap * 50) + (equityNeed * 30) + (zone.populationDensity * 20);
      impactDescription = "Reduces emergency response time for approximately 45,000 residents in underserved sectors.";
      equityImpact = equityNeed > 0.5 ? 'High' : 'Medium';
      break;

    case InfrastructureType.WATER_PLANT:
      // Water plants are critical in peripheral high-growth zones
      rawScore = (popGrowth * 50) + (gap * 40) + (10);
      impactDescription = "Secures sustainable potable water supply for expanding residential clusters, mitigating groundwater depletion.";
      equityImpact = 'Medium';
      break;

    case InfrastructureType.SOLAR_GRID:
      // Solar grids are best for low-density or high-growth zones with medium connectivity
      rawScore = (gap * 30) + (popGrowth * 30) + (0.5 * 40);
      impactDescription = "Offsets grid dependency by 15% and provides localized energy resilience for climate-adaptive planning.";
      equityImpact = 'Low';
      break;
  }

  // Normalize score 0-100
  const finalScore = Math.min(Math.max(Math.round(rawScore), 0), 100);

  // Determine Priority
  let priority: 'Critical' | 'High' | 'Medium' | 'Low' = 'Low';
  if (finalScore > 85) priority = 'Critical';
  else if (finalScore > 70) priority = 'High';
  else if (finalScore > 40) priority = 'Medium';

  return {
    suitabilityScore: finalScore,
    predictedImpact: impactDescription,
    priorityRanking: priority,
    equityImpact: equityImpact,
    accessibilityScore: Math.round(accessibilityBase * 100),
    populationGrowthFactor: Math.round(popGrowth * 100)
  };
};
