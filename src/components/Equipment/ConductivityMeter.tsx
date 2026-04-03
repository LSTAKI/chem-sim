import React from 'react';

interface ConductivityMeterProps {
  conductance: number;
}

export const ConductivityMeter: React.FC<ConductivityMeterProps> = ({ conductance }) => {
  return (
    <div className="glass" style={{ 
      width: '220px', 
      padding: '1.5rem', 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      gap: '1rem',
      boxShadow: '0 0 20px rgba(16, 185, 129, 0.2)'
    }}>
      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
        Conductivity (mS)
      </div>
      <div style={{ 
        background: '#000', 
        width: '100%', 
        padding: '1rem', 
        borderRadius: '8px', 
        textAlign: 'right', 
        fontFamily: 'monospace', 
        fontSize: '2rem', 
        color: 'var(--accent-emerald)',
        border: '2px solid var(--bg-tertiary)',
        boxShadow: 'inset 0 0 10px rgba(16, 185, 129, 0.4)'
      }}>
        {conductance.toFixed(2)}
      </div>
      <div style={{ width: '100%', height: '4px', background: 'var(--bg-tertiary)', borderRadius: '2px', overflow: 'hidden' }}>
        <div style={{ 
          width: `${Math.min((conductance/20)*100, 100)}%`, 
          height: '100%', 
          background: 'var(--accent-emerald)', 
          transition: 'width 0.3s ease' 
        }}></div>
      </div>
    </div>
  );
};
