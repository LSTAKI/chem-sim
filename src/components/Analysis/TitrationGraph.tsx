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

  // Calculate derivative points for Graph 2
  const derivativePoints: TitrationPoint[] = [];
  let maxDerivative = 0.1; // Default min max to avoid Infinity

  for (let i = 1; i < points.length; i++) {
    const dV = points[i].volume - points[i - 1].volume;
    if (dV > 0) {
      const dE = points[i].reading - points[i - 1].reading;
      const slope = dE / dV;
      if (slope > maxDerivative && points[i].volume < maxVolume) {
        maxDerivative = slope;
      }
      derivativePoints.push({
        volume: (points[i].volume + points[i - 1].volume) / 2, // mid-volume
        reading: slope
      });
    }
  }

  // Add 10% headroom to max derivative to keep graph scale clean
  maxDerivative *= 1.1;

  const width = 300;
  const height = 120;
  const padding = 10;

  const renderGraphPath = (pts: TitrationPoint[], mxVol: number, mxRead: number) => {
    return pts.map((p, i) => {
      const x = (p.volume / mxVol) * (width - 2 * padding) + padding;
      const y = height - (p.reading / mxRead) * (height - 2 * padding) - padding;
      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
    }).join(' ');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', width: '100%', marginTop: '1rem' }}>
      
      {/* GRAPH 1: E vs V */}
      <div className="glass" style={{ width: '100%', padding: '0.5rem' }}>
        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.2rem', textAlign: 'center' }}>
          Titration Curve (E vs V)
        </div>
        <svg viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', height: '120px' }}>
          <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="var(--bg-tertiary)" strokeWidth="1" />
          <line x1={padding} y1={padding} x2={padding} y2={height - padding} stroke="var(--bg-tertiary)" strokeWidth="1" />
          <path d={renderGraphPath(points, maxVolume, maxReading)} fill="none" stroke="var(--accent-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          {points.map((p, i) => {
            const x = (p.volume / maxVolume) * (width - 2 * padding) + padding;
            const y = height - (p.reading / maxReading) * (height - 2 * padding) - padding;
            return <circle key={i} cx={x} cy={y} r="2" fill="var(--accent-emerald)" />;
          })}
        </svg>
      </div>

      {/* GRAPH 2: dE/dV vs V */}
      <div className="glass" style={{ width: '100%', padding: '0.5rem' }}>
        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.2rem', textAlign: 'center' }}>
          Derivative Curve (ΔE/ΔV vs V)
        </div>
        <svg viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', height: '120px' }}>
          <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="var(--bg-tertiary)" strokeWidth="1" />
          <line x1={padding} y1={padding} x2={padding} y2={height - padding} stroke="var(--bg-tertiary)" strokeWidth="1" />
          <path d={renderGraphPath(derivativePoints, maxVolume, maxDerivative)} fill="none" stroke="var(--accent-crimson)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          {derivativePoints.map((p, i) => {
            const x = (p.volume / maxVolume) * (width - 2 * padding) + padding;
            const y = height - (p.reading / maxDerivative) * (height - 2 * padding) - padding;
            return <circle key={`deriv-${i}`} cx={x} cy={y} r="2" fill="var(--accent-amber)" />;
          })}
        </svg>
      </div>

    </div>
  );
};
