import React from 'react';
import { Home } from './components/Navigation/Home';
import { LabSetup } from './components/Setup/LabSetup';
import { LabBench } from './components/LabBench/LabBench';
import { useSimulationContext } from './lib/SimulationContext';

const App: React.FC = () => {
  const { state, changeExperiment, currentView, navigateTo, hintMode, setHintMode } = useSimulationContext();

  const handleSelectExperiment = (type: 'HARDNESS' | 'POTENTIOMETRY' | 'MIXTURE' | 'CONDUCTOMETRY' | 'PKA' | 'COLORIMETRY') => {
    changeExperiment(type);
    navigateTo('SETUP');
  };

  const calculateProgress = () => {
    if (state.type === 'HARDNESS') {
      let score = 0;
      if (state.bufferAdded) score += 25;
      if (state.indicatorAdded) score += 25;
      if (state.titrantAdded > 0) score += 25;
      if (state.isCompleted) score += 25;
      return score;
    }
    return Math.min((state.titrantAdded / state.endPoint) * 100, 100);
  };

  return (
    <div className="flex-center" style={{ minHeight: '100vh', flexDirection: 'column', background: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
      {currentView === 'HOME' && <Home onSelectExperiment={handleSelectExperiment} />}
      
      {currentView === 'SETUP' && (
        <>
          <header className="glass animate-fade-in" style={{ width: '100%', maxWidth: '1200px', padding: '1rem 2rem', marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
               <div 
                  className="glass flex-center card-hover" 
                  onClick={() => navigateTo('HOME')}
                  style={{ width: '45px', height: '45px', borderRadius: '12px', cursor: 'pointer', fontSize: '1.2rem' }}>
                  🏠
                </div>
                <h1 style={{ fontSize: '1.4rem', fontWeight: '800', letterSpacing: '-0.02em' }}>
                  <span style={{ color: 'var(--accent-primary)' }}>CHEM</span>LAB SETUP
                </h1>
            </div>
          </header>
          <div style={{ flex: 1, width: '100%', maxWidth: '1200px' }}>
            <LabSetup />
          </div>
        </>
      )}

      {currentView === 'LAB' && (
        <>
          {/* Header Section */}
          <header className="glass animate-fade-in" style={{ width: '100%', maxWidth: '1200px', padding: '1rem 2rem', marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div 
                className="glass flex-center card-hover" 
                onClick={() => navigateTo('HOME')}
                style={{ width: '45px', height: '45px', borderRadius: '12px', cursor: 'pointer', fontSize: '1.2rem' }}>
                🏠
              </div>
              <div>
                <h1 style={{ fontSize: '1.4rem', fontWeight: '800', letterSpacing: '-0.02em' }}>
                  <span style={{ color: 'var(--accent-primary)' }}>CHEM</span>LAB
                </h1>
                <div style={{ width: '100px', height: '4px', background: 'var(--bg-tertiary)', borderRadius: '2px', overflow: 'hidden', marginTop: '0.25rem' }}>
                  <div style={{ width: `${calculateProgress()}%`, height: '100%', background: 'var(--accent-primary)', transition: 'width 0.4s cubic-bezier(0.4, 0, 0.2, 1)' }}></div>
                </div>
              </div>
            </div>

            <div className="flex-center" style={{ gap: '1.5rem' }}>
              {/* Beginner Hint Mode Toggle */}
              <div 
                onClick={() => setHintMode(!hintMode)}
                className="glass card-hover" 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.5rem', 
                  padding: '0.4rem 0.8rem', 
                  borderRadius: '20px', 
                  cursor: 'pointer',
                  border: `1px solid ${hintMode ? 'var(--accent-primary)' : 'var(--glass-border)'}`,
                  background: hintMode ? 'rgba(56, 189, 248, 0.1)' : 'transparent'
                }}>
                <span style={{ fontSize: '1.1rem' }}>💡</span>
                <span style={{ fontSize: '0.75rem', fontWeight: 'bold', color: hintMode ? 'var(--accent-primary)' : 'var(--text-muted)' }}>
                  HINTS: {hintMode ? 'ON' : 'OFF'}
                </span>
              </div>

              <div style={{ textAlign: 'right' }}>
                <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Active Experiment</span>
                <span style={{ fontWeight: '600', color: state.type === 'HARDNESS' ? 'var(--accent-emerald)' : 'var(--accent-primary)' }}>
                  {state.type === 'HARDNESS' ? 'Water Hardness (EDTA)' : 
                   state.type === 'POTENTIOMETRY' ? 'Potentiometry (FAS)' : 
                   state.type === 'MIXTURE' ? 'Acid Mixture Estimation' : 
                   state.type === 'PKA' ? 'pKa of Vinegar' : 
                   state.type === 'COLORIMETRY' ? 'Colorimetry (Cu)' : 'Conductometry (SABS)'}
                </span>
              </div>
            </div>
          </header>

          <div style={{ flex: 1, width: '100%', maxWidth: '1200px' }}>
            <LabBench key={state.type} />
          </div>
        </>
      )}

      {/* Lab Footer */}
      {(currentView === 'LAB' || currentView === 'SETUP') && (
        <footer className="animate-fade-in" style={{ width: '100%', maxWidth: '1200px', padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
          <div>&copy; 2026 VTU Virtual Education Initiative. Developed by Antigravity.</div>
          <div className="flex-center" style={{ gap: '1rem' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><span style={{ color: 'var(--accent-emerald)' }}>●</span> Simulator Online</span>
            <span>Version 1.1.0 (Student Centric)</span>
          </div>
        </footer>
      )}
    </div>
  );
};

export default App;
