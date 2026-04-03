import React from 'react';
import { type TitrationPoint } from '../../lib/SimulationEngine';

interface MixtureGraphProps {
  points: TitrationPoint[];
  maxVolume: number;
  maxReading: number;
  v1?: number;
  v2?: number;
}

export const MixtureGraph: React.FC<MixtureGraphProps> = ({ points, maxVolume, maxReading, v1 = 8.0, v2 = 18.0 }) => {
  if (points.length < 2) {
    return (
      <div className="glass flex-center" style={{ width: '100%', height: '200px', color: 'var(--text-muted)', fontSize: '0.9rem', fontStyle: 'italic' }}>
        Awaiting conductance data points...
      </div>
    );
  }

  const width = 300;
  const height = 150;
  const padding = 20;

  const pointsPath = points.map((p, i) => {
    const x = (p.volume / maxVolume) * (width - 2 * padding) + padding;
    const y = height - (p.reading / maxReading) * (height - 2 * padding) - padding;
    return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
  }).join(' ');

  const getX = (v: number) => (v / maxVolume) * (width - 2 * padding) + padding;

  return (
    <div className="glass" style={{ width: '100%', padding: '1rem', marginTop: '1rem' }}>
      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.5rem', textAlign: 'center' }}>
        Conductance (G) vs. Volume of NaOH (V)
      </div>
      <svg viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', height: '220px' }}>
        {/* Grid Lines */}
        <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="var(--bg-tertiary)" strokeWidth="1" />
        <line x1={padding} y1={padding} x2={padding} y2={height - padding} stroke="var(--bg-tertiary)" strokeWidth="1" />
        
        {/* Markers for V1 and V2 */}
        {points.some(p => p.volume >= v1) && (
          <g>
            <line x1={getX(v1)} y1={padding} x2={getX(v1)} y2={height - padding} stroke="var(--accent-primary)" strokeDasharray="4" strokeWidth="1" />
            <text x={getX(v1)} y={height - 5} fontSize="8" fill="var(--accent-primary)" textAnchor="middle">V1</text>
          </g>
        )}
        {points.some(p => p.volume >= v2) && (
          <g>
            <line x1={getX(v2)} y1={padding} x2={getX(v2)} y2={height - padding} stroke="var(--accent-emerald)" strokeDasharray="4" strokeWidth="1" />
            <text x={getX(v2)} y={height - 5} fontSize="8" fill="var(--accent-emerald)" textAnchor="middle">V2</text>
          </g>
        )}

        {/* Path */}
        <path d={pointsPath} fill="none" stroke="var(--accent-emerald)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        
        {/* Current Point */}
        {points.length > 0 && (
          <circle 
            cx={getX(points[points.length-1].volume)} 
            cy={height - (points[points.length-1].reading / maxReading) * (height - 2 * padding) - padding} 
            r="4" 
            fill="var(--accent-primary)" 
            className="animate-pulse"
          />
        )}
      </svg>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
        <span>0 ml</span>
        <span>{maxVolume} ml</span>
      </div>
    </div>
  );
};
