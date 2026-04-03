import React, { useState } from 'react';
import { useSimulationContext } from '../../lib/SimulationContext';

export const LabSetup: React.FC = () => {
  const { state, updateSetup, navigateTo } = useSimulationContext();
  
  const [setup, setSetup] = useState({
    molarityTitrant: state.molarityTitrant.toString(),
    molarityAnalyte: state.molarityAnalyte.toString(),
    sampleVolume: state.sampleVolume.toString(),
    molarityWeakAcid: state.type === 'MIXTURE' ? '0.05' : '0'
  });

  const handleStart = () => {
    const n2 = parseFloat(setup.molarityTitrant);
    const v1 = parseFloat(setup.sampleVolume);
    const n1 = parseFloat(setup.molarityAnalyte);
    const n1Weak = parseFloat(setup.molarityWeakAcid);

    // Dynamic Endpoint Calculation
    let endPoint = (n1 * v1) / n2;
    let v1_point: number | undefined = undefined;

    if (state.type === 'MIXTURE') {
       // For mixture, let's assume n1 is HCl and n1Weak is CH3COOH
       // V1 (HCl endpoint) = (n1 * v1) / n2
       // V2 (Total endpoint) = ((n1 + n1Weak) * v1) / n2
       v1_point = (n1 * v1) / n2;
       endPoint = ((n1 + n1Weak) * v1) / n2;
    } else if (state.type === 'POTENTIOMETRY') {
       endPoint = (n1 * v1) / n2;
    }

    updateSetup({
      molarityTitrant: n2,
      molarityAnalyte: n1,
      molarityWeakAcid: n1Weak,
      sampleVolume: v1,
      endPoint: parseFloat(endPoint.toFixed(2)),
      v1: v1_point ? parseFloat(v1_point.toFixed(2)) : undefined
    });
    
    navigateTo('LAB');
  };

  return (
    <div className="glass animate-fade-in" style={{ maxWidth: '600px', margin: '2rem auto', padding: '3rem' }}>
      <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '1rem', color: 'var(--accent-primary)' }}>Experiment Setup</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem' }}>Prepare your chemicals by entering the assumed concentrations and volumes.</p>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Titrant Concentration (N)</label>
          <input 
            type="number" 
            value={setup.molarityTitrant}
            onChange={(e) => setSetup({...setup, molarityTitrant: e.target.value})}
            className="glass" 
            style={{ padding: '1rem', background: 'var(--bg-tertiary)', border: '1px solid var(--glass-border)', borderRadius: '8px' }} 
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            {state.type === 'MIXTURE' ? 'Assumed [HCl] (N)' : 'Assumed Analyte Concentration (N)'}
          </label>
          <input 
            type="number" 
            value={setup.molarityAnalyte}
            onChange={(e) => setSetup({...setup, molarityAnalyte: e.target.value})}
            className="glass" 
            style={{ padding: '1rem', background: 'var(--bg-tertiary)', border: '1px solid var(--glass-border)', borderRadius: '8px' }} 
          />
        </div>

        {state.type === 'MIXTURE' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Assumed [CH₃COOH] (N)</label>
            <input 
              type="number" 
              value={setup.molarityWeakAcid}
              onChange={(e) => setSetup({...setup, molarityWeakAcid: e.target.value})}
              className="glass" 
              style={{ padding: '1rem', background: 'var(--bg-tertiary)', border: '1px solid var(--glass-border)', borderRadius: '8px' }} 
            />
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Analyte Volume (mL)</label>
          <input 
            type="number" 
            value={setup.sampleVolume}
            onChange={(e) => setSetup({...setup, sampleVolume: e.target.value})}
            className="glass" 
            style={{ padding: '1rem', background: 'var(--bg-tertiary)', border: '1px solid var(--glass-border)', borderRadius: '8px' }} 
          />
        </div>

        <div style={{ marginTop: '2rem', padding: '1.5rem', background: 'rgba(56, 189, 248, 0.05)', borderRadius: '12px', border: '1px dashed var(--accent-primary)' }}>
           <h4 style={{ fontSize: '0.8rem', color: 'var(--accent-primary)', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Safety Check</h4>
           <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Ensure all glassware is rinsed with distilled water before beginning the titration.</p>
        </div>

        <button 
          onClick={handleStart}
          className="btn-primary" 
          style={{ width: '100%', padding: '1.25rem', marginTop: '1rem', fontSize: '1rem', fontWeight: 'bold' }}>
          ENTER LABORATORY floor
        </button>
      </div>
    </div>
  );
};
