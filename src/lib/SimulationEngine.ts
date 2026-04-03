/**
 * Simulation Engine for VTU Chemistry Lab
 * 
 * Logic for Titration (Hardness of Water - EDTA)
 */

export type ExperimentType = 'HARDNESS' | 'POTENTIOMETRY' | 'MIXTURE' | 'CONDUCTOMETRY';

export interface TitrationPoint {
  volume: number;
  reading: number; // EMF or Conductance
}

export interface ExperimentState {
  type: ExperimentType;
  isStarted: boolean;
  isCompleted: boolean;
  indicatorAdded: boolean; // Only for Hardness
  bufferAdded: boolean; // Only for Hardness
  pipetteUsed: boolean;
  
  // Volumes in mL
  sampleVolume: number;
  buretteInitialReading: number;
  buretteCurrentReading: number;
  titrantAdded: number;
  
  // Concentrations & Endpoints
  molarityAnalyte: number;
  molarityTitrant: number;
  molarityWeakAcid?: number; // Only for Mixture
  endPoint: number; // V_total
  v1?: number; // V_HCl
  
  // Visuals & Readings
  conicalFlaskColor: string;
  reading: number; // EMF or Conductance
  titrationPoints: TitrationPoint[];
  
  // Controls
  isDropInProgress: boolean;
  dropRate: number;
  isStirring: boolean;
  
  // Notebook (Manual Records)
  notebookRecords: TitrationPoint[];

  // Checkpoints & Validation
  mistakeMessage: string | null;
  savedCheckpoint: Omit<ExperimentState, 'savedCheckpoint'> | null;
}

export const INITIAL_TITRATION_STATE: ExperimentState = {
  type: 'HARDNESS',
  isStarted: false,
  isCompleted: false,
  indicatorAdded: false,
  bufferAdded: false,
  pipetteUsed: false,
  sampleVolume: 25,
  buretteInitialReading: 0,
  buretteCurrentReading: 0,
  titrantAdded: 0,
  molarityAnalyte: 0.1,
  molarityTitrant: 0.01,
  endPoint: 12.5,
  conicalFlaskColor: '#e2e8f0',
  reading: 0,
  titrationPoints: [],
  isDropInProgress: false,
  dropRate: 0,
  isStirring: false,
  notebookRecords: [],
  mistakeMessage: null,
  savedCheckpoint: null
};

// Colors
export const COLORS = {
  CLEAR: '#e2e8f0',
  WINE_RED: '#7f1d1d', // Complex with EBT
  STEEL_BLUE: '#1e3a8a', // End point
  TRANSITION: '#4c1d95', // Intermediate
};

export class SimulationEngine {
  /**
   * Determine the color based on amount of titrant added
   * For EDTA Hardness: Wine Red -> Steel Blue
   */
  static getConicalFlaskColor(state: ExperimentState): string {
    if (!state.indicatorAdded) return COLORS.CLEAR;
    
    const endPoint = state.endPoint;
    const added = state.titrantAdded;
    
    if (added === 0) return COLORS.WINE_RED;
    if (added >= endPoint) return COLORS.STEEL_BLUE;
    
    if (added > endPoint - 1) return COLORS.TRANSITION;
    
    return COLORS.WINE_RED;
  }

  /**
   * Determine EMF based on titrant added for FAS potentiometric titration
   */
  static getEMF(state: ExperimentState): number {
    const v = state.titrantAdded;
    const endPoint = state.endPoint;
    
    const E0_Fe = 0.77;
    const E0_Cr = 1.33;
    
    if (v === 0) return 0.5;
    
    if (v < endPoint) {
      return E0_Fe + 0.0591 * Math.log10(v / (endPoint - v));
    }
    
    if (v === endPoint) {
      return (E0_Fe + 6 * E0_Cr) / 7;
    }
    
    return E0_Cr + (0.0591 / 6) * Math.log10((v - endPoint) / endPoint);
  }

  /**
   * Determine Conductance based on titrant added for Acid Mixture titration
   * (HCl + CH3COOH) vs NaOH
   */
  static getMixtureConductance(state: ExperimentState): number {
    const v = state.titrantAdded;
    const v1 = state.v1 || (state.endPoint * 0.4); // Use v1 if provided, else proportional
    const v2 = state.endPoint;
    
    const G0 = 15.0; 
    
    if (v <= v1) {
      return G0 - (0.8 * v);
    } else if (v <= v2) {
      return (G0 - 0.8 * v1) + (0.15 * (v - v1));
    } else {
      const Gv2 = (G0 - 0.8 * v1) + (0.15 * (v2 - v1));
      return Gv2 + (1.2 * (v - v2));
    }
  }

  /**
   * Determine Conductance based on titrant added for Strong Acid vs Strong Base titration
   * (e.g. HCl vs NaOH)
   */
  static getSABSConductance(state: ExperimentState): number {
    const v = state.titrantAdded;
    const v2 = state.endPoint;
    
    const G0 = 25.0; 
    
    if (v <= v2) {
      return G0 - (1.1 * v);
    } else {
      const Gmin = G0 - (1.1 * v2);
      return Gmin + (1.2 * (v - v2));
    }
  }

  /**
   * Calculate total hardness or other titration result
   */
  static calculateHardness(v: number, m: number, sampleV: number): number {
    return (v * m * 100000) / sampleV;
  }
}
