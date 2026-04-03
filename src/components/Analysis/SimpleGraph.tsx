import React from 'react';
import { type TitrationPoint } from '../../lib/SimulationEngine';

interface SimpleGraphProps {
  points: TitrationPoint[];
  maxVolume: number;
  maxReading: number;
  title: string;
  color?: string;
}

export const SimpleGraph: React.FC<SimpleGraphProps> = ({ points, maxVolume, maxReading, title, color = 'var(--accent-primary)' }) => {
  if (points.length < 2) {
    return (
      <div className="glass flex-center" style={{ width: '100%', height: '200px', color: 'var(--text-muted)', fontSize: '0.9rem', fontStyle: 'italic' }}>
        Awaiting experimental data points...
      </div>
    );
  }

  const width = 300;
  const height = 150;
  const padding = 15;

  const pointsPath = points.map((p, i) => {
    const x = (p.volume / maxVolume) * (width - 2 * padding) + padding;
    const y = height - (p.reading / maxReading) * (height - 2 * padding) - padding;
    return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
  }).join(' ');

  const getX = (v: number) => (v / maxVolume) * (width - 2 * padding) + padding;

  return (
    <div className="glass" style={{ width: '100%', padding: '1rem', marginTop: '1rem' }}>
      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.5rem', textAlign: 'center' }}>
        {title}
      </div>
      <svg viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', height: '220px' }}>
        {/* Axes */}
        <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="var(--bg-tertiary)" strokeWidth="1" />
        <line x1={padding} y1={padding} x2={padding} y2={height - padding} stroke="var(--bg-tertiary)" strokeWidth="1" />
        
        {/* Path */}
        <path d={pointsPath} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        
        {/* Points */}
        {points.map((p, i) => {
          const x = getX(p.volume);
          const y = height - (p.reading / maxReading) * (height - 2 * padding) - padding;
          return <circle key={i} cx={x} cy={y} r="3" fill="var(--accent-emerald)" />;
        })}
      </svg>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
        <span>0 ml</span>
        <span>{maxVolume} ml</span>
      </div>
    </div>
  );
};
