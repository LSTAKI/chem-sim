import React from 'react';
import { type TitrationPoint } from '../../lib/SimulationEngine';

interface TitrationGraphProps {
  points: TitrationPoint[];
  maxVolume: number;
  maxReading: number;
}

export const TitrationGraph: React.FC<TitrationGraphProps> = ({ points, maxVolume, maxReading }) => {
  if (points.length < 2) {
    return (
      <div className="glass flex-center" style={{ width: '100%', height: '200px', color: 'var(--text-muted)', fontSize: '0.9rem', fontStyle: 'italic' }}>
        Awaiting titration data points...
      </div>
    );
  }

  const width = 300;
  const height = 150;
  const padding = 10;

  const pointsPath = points.map((p, i) => {
    const x = (p.volume / maxVolume) * (width - 2 * padding) + padding;
    const y = height - (p.reading / maxReading) * (height - 2 * padding) - padding;
    return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
  }).join(' ');

  return (
    <div className="glass" style={{ width: '100%', padding: '1rem', marginTop: '1rem' }}>
      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.5rem', textAlign: 'center' }}>
        Titration Curve (EMF vs Volume)
      </div>
      <svg viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', height: '200px' }}>
        {/* Axes */}
        <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="var(--bg-tertiary)" strokeWidth="1" />
        <line x1={padding} y1={padding} x2={padding} y2={height - padding} stroke="var(--bg-tertiary)" strokeWidth="1" />
        
        {/* Path */}
        <path d={pointsPath} fill="none" stroke="var(--accent-primary)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        
        {/* Points */}
        {points.map((p, i) => {
          const x = (p.volume / maxVolume) * (width - 2 * padding) + padding;
          const y = height - (p.reading / maxReading) * (height - 2 * padding) - padding;
          return <circle key={i} cx={x} cy={y} r="3" fill="var(--accent-emerald)" />;
        })}
      </svg>
    </div>
  );
};
