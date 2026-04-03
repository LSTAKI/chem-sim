import React from 'react';

interface PhotoelectricColorimeterProps {
  absorbance: number;
  currentColor: string;
}

export const PhotoelectricColorimeter: React.FC<PhotoelectricColorimeterProps> = ({ absorbance, currentColor }) => {
  return (
    <div className="glass card-hover" style={{ padding: '1rem', width: '220px', borderRadius: '12px', display: 'flex', flexDirection: 'column', gap: '0.8rem', position: 'relative' }}>
      <div style={{ position: 'absolute', top: '-10px', left: '10px', background: 'var(--accent-amber)', color: '#000', fontSize: '0.65rem', padding: '0.2rem 0.5rem', borderRadius: '4px', fontWeight: 'bold', textTransform: 'uppercase' }}>
        620 nm Filter
      </div>
      <h3 style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', justifyContent: 'space-between' }}>
        <span>Colorimeter</span>
        <span style={{ color: 'var(--accent-emerald)', fontSize: '1.2rem' }}>●</span>
      </h3>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        {/* Sample Cuvette Visual */}
        <div style={{
          width: '30px', 
          height: '45px', 
          borderRadius: '4px',
          border: '2px solid rgba(255,255,255,0.2)',
          background: 'rgba(255,255,255,0.05)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{ 
            position: 'absolute', 
            bottom: 0, left: 0, right: 0, top: '10px', 
            background: currentColor,
            boxShadow: `0 0 10px ${currentColor}`
          }} />
        </div>

        <div className="flex-center" style={{ 
          background: '#0a0f1a', 
          padding: '0.8rem', 
          borderRadius: '8px',
          border: '1px solid #1e293b',
          boxShadow: 'inset 0 0 15px rgba(0,0,0,0.8)',
          flex: 1
        }}>
          <span style={{ 
            fontFamily: 'monospace', 
            fontSize: '2rem', 
            color: 'var(--accent-amber)', 
            textShadow: '0 0 10px rgba(245, 158, 11, 0.5)',
            fontWeight: 'bold',
            letterSpacing: '1px'
          }}>
            {absorbance.toFixed(3)}
          </span>
        </div>
      </div>
      
      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textAlign: 'right' }}>
        Opt. Density (Abs)
      </div>
    </div>
  );
};
