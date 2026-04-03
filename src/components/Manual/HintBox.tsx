import React from 'react';
import { type ExperimentState } from '../../lib/SimulationEngine';

interface HintBoxProps {
  state: ExperimentState;
}

export const HintBox: React.FC<HintBoxProps> = ({ state }) => {
  const getHint = () => {
    if (state.type === 'HARDNESS') {
      if (!state.bufferAdded) return "Add Ammonia Buffer to stabilize pH to 10.";
      if (!state.indicatorAdded) return "Add EBT Indicator to see the wine-red color.";
      if (state.titrantAdded === 0) return "Adjust the stopcock slider to start dropping EDTA.";
      if (!state.isCompleted) return "Watch for the color change from wine-red to steel blue.";
    }
    
    if (state.type === 'POTENTIOMETRY') {
      if (!state.acidAdded) return "Add 25mL of Dilute H₂SO₄ to provide H⁺ ions for the redox reaction.";
      if (state.titrantAdded === 0) return "Start adding K₂Cr₂O₇ and record the EMF reading.";
      if (state.reading < 0.6) return "Continue adding titrant. The EMF will rise sharply at the end point.";
    }

    if (state.type === 'MIXTURE') {
      if (state.titrantAdded === 0) return "Record the initial high conductance of the acid mixture.";
      if (state.titrantAdded < 8) return "The conductance will drop as HCl is neutralized by NaOH.";
      if (state.titrantAdded < 18) return "The first break point reached. Now CH₃COOH is being neutralized.";
      return "The second break point reached. Excess NaOH is increasing the conductance.";
    }

    if (state.type === 'CONDUCTOMETRY') {
      if (state.titrantAdded === 0) return "Record the initial high conductance of the strong acid.";
      if (state.titrantAdded < state.endPoint) return "The conductance will drop as H⁺ is replaced by Na⁺.";
      return "Equivalence point reached. Excess OH⁻ is now increasing the conductance.";
    }

    return "Experiment in progress. Monitor the readings carefully.";
  };

  return (
    <div className="glass animate-slide-up" style={{ 
      position: 'fixed', 
      bottom: '100px', 
      left: '50%', 
      transform: 'translateX(-50%)', 
      padding: '1rem 2rem', 
      background: 'rgba(56, 189, 248, 0.1)', 
      border: '1px solid var(--accent-primary)', 
      borderRadius: '20px',
      color: 'var(--accent-primary)',
      fontSize: '0.9rem',
      fontWeight: '600',
      zIndex: 100,
      boxShadow: '0 0 20px rgba(56, 189, 248, 0.2)',
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem'
    }}>
      <span style={{ fontSize: '1.2rem' }}>💡</span>
      {getHint()}
    </div>
  );
};
