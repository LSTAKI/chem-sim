import React from 'react';

interface ConicalFlaskProps {
  color: string;
  volume: number;
}

export const ConicalFlask: React.FC<ConicalFlaskProps> = ({ color, volume }) => {
  // Conical flask shape using CSS clip-path or SVG
  return (
    <div className="flask-container" style={{ 
      position: 'relative', 
      width: '180px', 
      height: '220px', 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'flex-end',
      marginTop: '60px' // Space for drops
    }}>
      {/* Flask Glass Body */}
      <div className="flask-glass" style={{ 
        position: 'absolute', 
        bottom: 0, 
        width: '100%', 
        height: '100%', 
        background: 'rgba(255, 255, 255, 0.05)', 
        border: '2px solid var(--glass-border)',
        clipPath: 'polygon(35% 0%, 65% 0%, 65% 35%, 100% 100%, 0% 100%, 35% 35%)',
        borderBottom: 'none'
      }}></div>

      {/* Liquid Contents */}
      <div className="flask-liquid" style={{ 
        position: 'absolute', 
        bottom: '4px', 
        width: '160px', 
        height: '80px', 
        background: color, 
        opacity: 0.8,
        transition: 'background-color 0.8s ease',
        clipPath: 'polygon(45% -100%, 55% -100%, 55% 10%, 100% 100%, 0% 100%, 45% 10%)',
        boxShadow: `0 0 20px ${color}`
      }}></div>

      {/* Volume Label */}
      <div style={{ position: 'absolute', bottom: '15px', color: 'var(--text-secondary)', fontSize: '12px', fontWeight: 'bold' }}>
        {volume}ml
      </div>
    </div>
  );
};
