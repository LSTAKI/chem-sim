import React, { useState } from 'react';
import { type ExperimentState } from '../../lib/SimulationEngine';

interface CalculationsPanelProps {
  state: ExperimentState;
}

export const CalculationsPanel: React.FC<CalculationsPanelProps> = ({ state }) => {
  const [isAuto, setIsAuto] = useState(true);

  const renderMixture = () => {
    // HCl Calcs
    const v1 = state.v1 || 8.0;
    const v2 = state.endPoint;
    const normalityNaOH = state.molarityTitrant;
    const totalVolume = state.sampleVolume;

    const normalityHCl = (normalityNaOH * v1) / totalVolume;
    const weightHCl = normalityHCl * 36.5;

    // CH3COOH Calcs
    const volCH3COOH = v2 - v1;
    const normalityCH3COOH = (normalityNaOH * volCH3COOH) / totalVolume;
    const weightCH3COOH = normalityCH3COOH * 60;

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <section className="glass" style={{ padding: '1rem', background: 'rgba(239, 68, 68, 0.05)' }}>
          <h3 style={{ fontSize: '0.85rem', color: 'var(--accent-crimson)', marginBottom: '0.75rem' }}>I. Estimation of HCl (Strong Acid)</h3>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>First Breakpoint (V1):</span>
              <span style={{ color: 'var(--text-primary)' }}>{v1.toFixed(2)} ml</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--glass-border)', paddingTop: '0.5rem' }}>
              <span>Normality (N_NaOH × V1 / V_total):</span>
              <span style={{ fontWeight: 'bold' }}>{isAuto ? normalityHCl.toFixed(4) : 'N1'} N</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Weight (N × 36.5):</span>
              <span style={{ fontWeight: 'bold', color: 'var(--accent-primary)' }}>{isAuto ? weightHCl.toFixed(4) : 'W1'} g/dm³</span>
            </div>
          </div>
        </section>

        <section className="glass" style={{ padding: '1rem', background: 'rgba(16, 185, 129, 0.05)' }}>
          <h3 style={{ fontSize: '0.85rem', color: 'var(--accent-emerald)', marginBottom: '0.75rem' }}>II. Estimation of CH₃COOH (Weak Acid)</h3>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Second Breakpoint Diff (V2 - V1):</span>
              <span style={{ color: 'var(--text-primary)' }}>{volCH3COOH.toFixed(2)} ml</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--glass-border)', paddingTop: '0.5rem' }}>
              <span>Normality (N_NaOH × ΔV / V_total):</span>
              <span style={{ fontWeight: 'bold' }}>{isAuto ? normalityCH3COOH.toFixed(4) : 'N2'} N</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Weight (N × 60.0):</span>
              <span style={{ fontWeight: 'bold', color: 'var(--accent-primary)' }}>{isAuto ? weightCH3COOH.toFixed(4) : 'W2'} g/dm³</span>
            </div>
          </div>
        </section>
      </div>
    );
  };

  const renderPotentiometry = () => {
    const eqPoint = state.endPoint;
    const normalityK2Cr2O7 = state.molarityTitrant;
    // FAS volume is 50mL typically (from specs) but we can use sampleVolume
    const volFAS = state.sampleVolume;
    
    const normalityFAS = (normalityK2Cr2O7 * eqPoint) / volFAS;

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <section className="glass" style={{ padding: '1rem', background: 'rgba(56, 189, 248, 0.05)' }}>
          <h3 style={{ fontSize: '0.85rem', color: 'var(--accent-primary)', marginBottom: '0.75rem' }}>Estimation of FAS</h3>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Equivalence Point (V):</span>
              <span style={{ color: 'var(--text-primary)' }}>{eqPoint.toFixed(2)} ml</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--glass-border)', paddingTop: '0.5rem' }}>
              <span>Normality (N_K2Cr2O7 × V / {volFAS}):</span>
              <span style={{ fontWeight: 'bold' }}>{isAuto ? normalityFAS.toFixed(4) : 'N1'} N</span>
            </div>
          </div>
        </section>
      </div>
    );
  };

  const renderGeneric = () => {
    return (
      <div className="glass" style={{ padding: '1rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
        Calculations for {state.type} are generated automatically upon experiment completion.
      </div>
    );
  }

  return (
    <div className="glass animate-fade-in" style={{ padding: '1.5rem', maxHeight: '500px', overflowY: 'auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '1.1rem', color: 'var(--accent-primary)', borderBottom: '2px solid' }}>Calculations</h2>
        <div className="glass" style={{ display: 'flex', padding: '0.2rem', borderRadius: '8px' }}>
          <button 
            onClick={() => setIsAuto(true)} 
            style={{ fontSize: '0.7rem', padding: '0.3rem 0.6rem', borderRadius: '6px', background: isAuto ? 'var(--accent-primary)' : 'transparent', color: isAuto ? '#000' : 'var(--text-primary)' }}>Auto</button>
          <button 
            onClick={() => setIsAuto(false)} 
            style={{ fontSize: '0.7rem', padding: '0.3rem 0.6rem', borderRadius: '6px', background: !isAuto ? 'var(--accent-primary)' : 'transparent', color: !isAuto ? '#000' : 'var(--text-primary)' }}>Manual Input</button>
        </div>
      </div>

      {state.type === 'MIXTURE' ? renderMixture() : (state.type === 'POTENTIOMETRY' ? renderPotentiometry() : renderGeneric())}

      {!isAuto && (
        <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'var(--bg-tertiary)', borderRadius: '8px', fontSize: '0.75rem', border: '1px solid var(--glass-border)' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem' }}>Validate Your Manual Calculations:</label>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
            <input type="number" placeholder="Enter N1" className="glass" style={{ padding: '0.4rem', width: '100%' }} />
            <input type="number" placeholder="Enter N2" className="glass" style={{ padding: '0.4rem', width: '100%' }} />
          </div>
        </div>
      )}
    </div>
  );
};
