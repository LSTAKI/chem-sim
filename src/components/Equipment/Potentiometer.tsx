import React from 'react';

interface PotentiometerProps {
  emf: number;
}

export const Potentiometer: React.FC<PotentiometerProps> = ({ emf }) => {
  return (
    <div className="glass" style={{ 
      width: '220px', 
      padding: '1.5rem', 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      gap: '1rem',
      boxShadow: '0 0 20px rgba(56, 189, 248, 0.2)'
    }}>
      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
        Potentiometer (mV)
      </div>
      <div style={{ 
        background: '#000', 
        width: '100%', 
        padding: '1rem', 
        borderRadius: '8px', 
        textAlign: 'right', 
        fontFamily: 'monospace', 
        fontSize: '2rem', 
        color: 'var(--accent-primary)',
        border: '2px solid var(--bg-tertiary)',
        boxShadow: 'inset 0 0 10px rgba(56, 189, 248, 0.4)'
      }}>
        {emf.toFixed(3)}
      </div>
      <div style={{ width: '100%', height: '4px', background: 'var(--bg-tertiary)', borderRadius: '2px', overflow: 'hidden' }}>
        <div style={{ 
          width: `${Math.min((emf/1.5)*100, 100)}%`, 
          height: '100%', 
          background: 'var(--accent-primary)', 
          transition: 'width 0.3s ease' 
        }}></div>
      </div>
    </div>
  );
};
