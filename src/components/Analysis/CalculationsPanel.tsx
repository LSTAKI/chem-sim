import React, { useState } from 'react';

interface CalculationsPanelProps {
  v1: number;
  v2: number;
  normalityNaOH: number;
  totalVolume: number;
}

export const CalculationsPanel: React.FC<CalculationsPanelProps> = ({ v1, v2, normalityNaOH, totalVolume }) => {
  const [isAuto, setIsAuto] = useState(true);
  
  // HCl Calcs
  const normalityHCl = (normalityNaOH * v1) / totalVolume;
  const weightHCl = normalityHCl * 36.5;

  // CH3COOH Calcs
  const volCH3COOH = v2 - v1;
  const normalityCH3COOH = (normalityNaOH * volCH3COOH) / totalVolume;
  const weightCH3COOH = normalityCH3COOH * 60;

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
            style={{ fontSize: '0.7rem', padding: '0.3rem 0.6rem', borderRadius: '6px', background: !isAuto ? 'var(--accent-primary)' : 'transparent', color: !isAuto ? '#000' : 'var(--text-primary)' }}>Manual</button>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {/* HCl Section */}
        <section className="glass" style={{ padding: '1rem', background: 'rgba(239, 68, 68, 0.05)' }}>
          <h3 style={{ fontSize: '0.85rem', color: 'var(--accent-crimson)', marginBottom: '0.75rem' }}>I. Estimation of HCl (Strong Acid)</h3>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Volume (V1):</span>
              <span style={{ color: 'var(--text-primary)' }}>{v1.toFixed(2)} ml</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--glass-border)', paddingTop: '0.5rem' }}>
              <span>Normality:</span>
              <span style={{ fontWeight: 'bold' }}>{isAuto ? normalityHCl.toFixed(4) : 'N1'} N</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Weight (N × 36.5):</span>
              <span style={{ fontWeight: 'bold', color: 'var(--accent-primary)' }}>{isAuto ? weightHCl.toFixed(4) : 'W1'} g/dm³</span>
            </div>
          </div>
        </section>

        {/* CH3COOH Section */}
        <section className="glass" style={{ padding: '1rem', background: 'rgba(16, 185, 129, 0.05)' }}>
          <h3 style={{ fontSize: '0.85rem', color: 'var(--accent-emerald)', marginBottom: '0.75rem' }}>II. Estimation of CH₃COOH (Weak Acid)</h3>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Volume (V2 - V1):</span>
              <span style={{ color: 'var(--text-primary)' }}>{volCH3COOH.toFixed(2)} ml</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--glass-border)', paddingTop: '0.5rem' }}>
              <span>Normality:</span>
              <span style={{ fontWeight: 'bold' }}>{isAuto ? normalityCH3COOH.toFixed(4) : 'N2'} N</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Weight (N × 60.0):</span>
              <span style={{ fontWeight: 'bold', color: 'var(--accent-primary)' }}>{isAuto ? weightCH3COOH.toFixed(4) : 'W2'} g/dm³</span>
            </div>
          </div>
        </section>
      </div>

      {!isAuto && (
        <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'var(--bg-tertiary)', borderRadius: '8px', fontSize: '0.75rem', border: '1px solid var(--glass-border)' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem' }}>Formula Selection Result:</label>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
            <input type="number" placeholder="Normality (N1)" className="glass" style={{ padding: '0.4rem', width: '100%' }} />
            <input type="number" placeholder="Weight (W1)" className="glass" style={{ padding: '0.4rem', width: '100%' }} />
          </div>
        </div>
      )}
    </div>
  );
};
