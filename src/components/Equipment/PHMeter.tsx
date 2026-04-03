import React from 'react';

interface PHMeterProps {
  ph: number;
}

export const PHMeter: React.FC<PHMeterProps> = ({ ph }) => {
  return (
    <div className="glass card-hover" style={{ padding: '1rem', width: '220px', borderRadius: '12px', display: 'flex', flexDirection: 'column', gap: '0.8rem', position: 'relative' }}>
      <div style={{ position: 'absolute', top: '-10px', left: '10px', background: 'var(--accent-primary)', color: '#000', fontSize: '0.65rem', padding: '0.2rem 0.5rem', borderRadius: '4px', fontWeight: 'bold', textTransform: 'uppercase' }}>
        Glass Electrode
      </div>
      <h3 style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', justifyContent: 'space-between' }}>
        <span>pH Meter</span>
        <span style={{ color: 'var(--accent-emerald)', fontSize: '1.2rem' }}>●</span>
      </h3>
      <div className="flex-center" style={{ 
        background: '#0a0f1a', 
        padding: '1rem', 
        borderRadius: '8px',
        border: '1px solid #1e293b',
        boxShadow: 'inset 0 0 15px rgba(0,0,0,0.8)'
      }}>
        <span style={{ 
          fontFamily: 'monospace', 
          fontSize: '2.5rem', 
          color: '#ec4899', 
          textShadow: '0 0 10px rgba(236, 72, 153, 0.5)',
          fontWeight: 'bold',
          letterSpacing: '2px'
        }}>
          {ph.toFixed(2)}
        </span>
      </div>
      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textAlign: 'right' }}>
        Resolution: 0.01 pH
      </div>
    </div>
  );
};
