import React, { createContext, useContext, useState, type ReactNode } from 'react';
import { useSimulation } from './useSimulation';

type SimulationContextType = ReturnType<typeof useSimulation> & {
  currentView: 'HOME' | 'SETUP' | 'LAB';
  navigateTo: (view: 'HOME' | 'SETUP' | 'LAB') => void;
  hintMode: boolean;
  setHintMode: (val: boolean) => void;
  vivaScore: number;
  setVivaScore: (val: number) => void;
  restoreCheckpoint: () => void;
  toggleStirrer: () => void;
};

const SimulationContext = createContext<SimulationContextType | undefined>(undefined);

export const SimulationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [view, setView] = useState<'HOME' | 'SETUP' | 'LAB'>('HOME');
  const [hintMode, setHintMode] = useState(false);
  const [vivaScore, setVivaScore] = useState(0);
  const simulation = useSimulation();

  const navigateTo = (newView: 'HOME' | 'SETUP' | 'LAB') => setView(newView);

  return (
    <SimulationContext.Provider value={{ 
      ...simulation, 
      currentView: view, 
      navigateTo, 
      hintMode, 
      setHintMode,
      vivaScore,
      setVivaScore,
      restoreCheckpoint: simulation.restoreCheckpoint,
      toggleStirrer: simulation.toggleStirrer
    }}>
      {children}
    </SimulationContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useSimulationContext = () => {
  const context = useContext(SimulationContext);
  if (context === undefined) {
    throw new Error('useSimulationContext must be used within a SimulationProvider');
  }
  return context;
};
