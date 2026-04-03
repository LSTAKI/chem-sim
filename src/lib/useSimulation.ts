import { useState, useEffect, useCallback } from 'react';
import { type ExperimentState, INITIAL_TITRATION_STATE, SimulationEngine } from './SimulationEngine';

export const useSimulation = () => {
  const [state, setState] = useState<ExperimentState>(INITIAL_TITRATION_STATE);

  const changeExperiment = (type: 'HARDNESS' | 'POTENTIOMETRY' | 'MIXTURE' | 'CONDUCTOMETRY' | 'PKA' | 'COLORIMETRY') => {
    setState({
      ...INITIAL_TITRATION_STATE,
      type,
      // Default initial values that student CAN override in Setup
      endPoint: type === 'HARDNESS' ? 12.5 : ((type === 'POTENTIOMETRY' || type === 'CONDUCTOMETRY') ? 10.0 : 25.0),
      v1: type === 'MIXTURE' ? 8.0 : undefined,
      molarityTitrant: type === 'HARDNESS' ? 0.01 : (type === 'POTENTIOMETRY' ? 0.05 : 0.1),
      molarityAnalyte: 0.1,
      sampleVolume: 25,
      notebookRecords: []
    });
  };

  const updateSetup = (setup: Partial<ExperimentState>) => {
    setState(prev => ({ 
      ...prev, 
      ...setup,
      titrantAdded: 0,
      buretteCurrentReading: prev.buretteInitialReading,
      titrationPoints: [],
      isStarted: false,
      isCompleted: false
    }));
  };

  const startExperiment = () => setState(prev => ({ ...prev, isStarted: true }));
  
  const addBuffer = () => setState(prev => ({ ...prev, bufferAdded: true }));
  
  const addIndicator = () => setState(prev => ({ 
    ...prev, 
    indicatorAdded: true,
    conicalFlaskColor: SimulationEngine.getConicalFlaskColor({ ...prev, indicatorAdded: true })
  }));

  const addAcid = () => setState(prev => ({ ...prev, acidAdded: true }));

  const setDropRate = (rate: number) => {
    setState(prev => {
      // Create a checkpoint just before the first drop starts
      let checkpoint = prev.savedCheckpoint;
      if (rate > 0 && prev.titrantAdded === 0 && !prev.savedCheckpoint) {
        const snapshot = { ...prev, savedCheckpoint: null };
        checkpoint = snapshot as Omit<ExperimentState, 'savedCheckpoint'> | null;
      }

      // Validation 1: Hardness setup checks
      if (rate > 0 && prev.type === 'HARDNESS') {
        if (!prev.bufferAdded) {
          return { ...prev, mistakeMessage: 'Scientific Error: You started the titration without adding the Ammonia Buffer. The pH is not stabilized for the reaction.', dropRate: 0, isDropInProgress: false, savedCheckpoint: checkpoint };
        }
        if (!prev.indicatorAdded) {
          return { ...prev, mistakeMessage: 'Scientific Error: You started titration without the EBT indicator. You will not be able to observe the endpoint color change.', dropRate: 0, isDropInProgress: false, savedCheckpoint: checkpoint };
        }
      }

      if (rate > 0 && prev.type === 'POTENTIOMETRY') {
        if (!prev.acidAdded) {
          return { ...prev, mistakeMessage: 'Scientific Error: Cannot read potentials without adding 25mL of Dilute H₂SO₄. The acid provides the necessary H⁺ ions for the redox reaction to proceed.', dropRate: 0, isDropInProgress: false, savedCheckpoint: checkpoint };
        }
      }

      // Completion Logic: If student stops the stopcock (rate === 0) after crossing the endpoint, mark as complete.
      const isCompleted = (rate === 0 && prev.titrantAdded >= prev.endPoint && !prev.mistakeMessage);

      return { 
        ...prev, 
        dropRate: rate,
        isDropInProgress: rate > 0,
        savedCheckpoint: checkpoint,
        isCompleted: isCompleted || prev.isCompleted
      };
    });
  };

  const restoreCheckpoint = () => {
    setState(prev => {
      if (prev.savedCheckpoint) {
        return {
          ...prev.savedCheckpoint,
          savedCheckpoint: prev.savedCheckpoint,
          mistakeMessage: null,
          isStirring: prev.isStirring // maintain stirrer state across restores
        } as ExperimentState;
      }
      return prev;
    });
  };

  const toggleStirrer = () => {
    setState(prev => ({ ...prev, isStirring: !prev.isStirring }));
  };

  const addNotebookRecord = useCallback(() => {
    setState(prev => ({
      ...prev,
      notebookRecords: [
        ...prev.notebookRecords,
        { volume: parseFloat(prev.titrantAdded.toFixed(2)), reading: prev.reading }
      ]
    }));
  }, []);

  const resetExperiment = () => setState(prev => ({
    ...INITIAL_TITRATION_STATE,
    type: prev.type,
    molarityAnalyte: prev.molarityAnalyte,
    molarityTitrant: prev.molarityTitrant,
    molarityWeakAcid: prev.molarityWeakAcid,
    sampleVolume: prev.sampleVolume,
    endPoint: prev.endPoint,
    v1: prev.v1,
    notebookRecords: []
  }));

  // Simulation loop for titration
  useEffect(() => {
    let intervalId: number;
    if (state.isDropInProgress && state.dropRate > 0 && !state.isCompleted) {
      intervalId = window.setInterval(() => {
        setState(prev => {
          const nextTitrant = prev.titrantAdded + (prev.dropRate * 0.05); 
          const nextBurette = prev.buretteInitialReading + nextTitrant;
          
          // Equivalence check
          const isFull = nextBurette >= 50;

          let currentReading = 0;
          if (prev.type === 'POTENTIOMETRY') {
            currentReading = SimulationEngine.getEMF({ ...prev, titrantAdded: nextTitrant });
          } else if (prev.type === 'MIXTURE') {
            currentReading = SimulationEngine.getMixtureConductance({ ...prev, titrantAdded: nextTitrant });
          } else if (prev.type === 'CONDUCTOMETRY') {
            currentReading = SimulationEngine.getSABSConductance({ ...prev, titrantAdded: nextTitrant });
          } else if (prev.type === 'PKA') {
            currentReading = SimulationEngine.getPH({ ...prev, titrantAdded: nextTitrant });
          } else if (prev.type === 'COLORIMETRY') {
            currentReading = SimulationEngine.getAbsorbance({ ...prev, titrantAdded: nextTitrant });
          }

          // Validation 2: Overshooting the endpoint severely
          if (nextTitrant > prev.endPoint + 2.5 && prev.type !== 'MIXTURE' && prev.type !== 'CONDUCTOMETRY' && prev.type !== 'PKA' && prev.type !== 'COLORIMETRY') {
             return {
               ...prev,
               mistakeMessage: `Scientific Error: You have overshot the expected endpoint (${prev.endPoint} mL) significantly without stopping the stopcock. The accuracy of this trial is compromised.`,
               isDropInProgress: false,
               dropRate: 0
             };
          }

          if (!prev.isStirring) {
            // Add noise up to ±10% to simulate heterogeneous mixing
            const noise = (Math.random() - 0.5) * 0.2 * currentReading;
            currentReading += noise;
          }

          const nextPoints = [...prev.titrationPoints];
          const nextNotebook = [...prev.notebookRecords];
          // Colorimetry/conductometry have fast sampling rates. Potentiometry/Hardness/pKa are slower.
          const samplingInterval = (prev.type === 'MIXTURE' || prev.type === 'CONDUCTOMETRY' || prev.type === 'COLORIMETRY') ? 0.1 : 0.5;
          if (Math.floor(nextTitrant / samplingInterval) > Math.floor(prev.titrantAdded / samplingInterval)) {
            const point = { volume: parseFloat(nextTitrant.toFixed(2)), reading: parseFloat(currentReading.toFixed(3)) };
            nextPoints.push(point);
            nextNotebook.push(point);
          }

          // Remove forced auto-stop. The student must stop the stopcock to complete the trial.
          // However, we still change color at the endpoint dynamically.
          // If the burette empties, it stops automatically.
          if (isFull) {
            return { 
              ...prev, 
              isCompleted: true, 
              isDropInProgress: false, 
              dropRate: 0,
              titrantAdded: nextTitrant,
              buretteCurrentReading: nextBurette,
              conicalFlaskColor: SimulationEngine.getConicalFlaskColor({ ...prev, titrantAdded: nextTitrant }),
              reading: currentReading,
              titrationPoints: nextPoints,
              notebookRecords: nextNotebook
            };
          }

          return { 
            ...prev, 
            titrantAdded: nextTitrant,
            buretteCurrentReading: nextBurette,
            conicalFlaskColor: SimulationEngine.getConicalFlaskColor({ ...prev, titrantAdded: nextTitrant }),
            reading: currentReading,
            titrationPoints: nextPoints,
            notebookRecords: nextNotebook
          };
        });
      }, 100);
    }
    return () => clearInterval(intervalId);
  }, [state.isDropInProgress, state.dropRate, state.isCompleted]);

  return {
    state,
    startExperiment,
    addBuffer,
    addIndicator,
    addAcid,
    setDropRate,
    resetExperiment,
    changeExperiment,
    updateSetup,
    addNotebookRecord,
    restoreCheckpoint,
    toggleStirrer
  };
};
