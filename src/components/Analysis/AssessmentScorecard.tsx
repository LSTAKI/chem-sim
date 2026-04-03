import React from 'react';
import { type TitrationPoint } from '../../lib/SimulationEngine';

interface AssessmentScorecardProps {
  type: string;
  titrantAdded: number;
  expectedEndPoint: number;
  vivaScore: number;
  maxVivaScore: number;
  notebookRecords: TitrationPoint[];
  onReset: () => void;
  onHome: () => void;
}

export const AssessmentScorecard: React.FC<AssessmentScorecardProps> = ({ 
  type: _type, 
  titrantAdded, 
  expectedEndPoint, 
  vivaScore, 
  maxVivaScore,
  notebookRecords,
  onReset,
  onHome
}) => {
  // 1. Titration Accuracy (Physical Endpoint)
  const error = Math.abs(titrantAdded - expectedEndPoint);
  const physicalAccuracy = Math.max(0, 100 - (error / expectedEndPoint) * 100);
  
  // 2. Data Integrity (Notebook completion)
  // Reward students for recording at least 15 points
  const dataDensity = Math.min(100, (notebookRecords.length / 15) * 100);
  
  // 3. Viva Component
  const vivaAccuracy = (vivaScore / maxVivaScore) * 100;

  // Weighted Total Score
  // 50% physical accuracy, 30% notebook data density, 20% viva
  const totalScore = (physicalAccuracy * 0.5) + (dataDensity * 0.3) + (vivaAccuracy * 0.2);
  
  const getGrade = (score: number) => {
    if (score >= 90) return { label: 'O', text: 'Outstanding Performance', color: 'var(--accent-emerald)' };
    if (score >= 80) return { label: 'A+', text: 'Excellent Data Recording', color: 'var(--accent-primary)' };
    if (score >= 70) return { label: 'A', text: 'Good Lab Practice', color: 'var(--accent-primary)' };
    if (score >= 60) return { label: 'B', text: 'Satisfactory', color: 'var(--accent-amber)' };
    return { label: 'C', text: 'Need Improvement', color: 'var(--accent-crimson)' };
  };

  const grade = getGrade(totalScore);

  return (
    <div className="glass animate-fade-in" style={{ 
      position: 'absolute', 
      top: '50%', 
      left: '50%', 
      transform: 'translate(-50%, -50%)', 
      width: '450px', 
      padding: '2.5rem', 
      zIndex: 100, 
      textAlign: 'center',
      border: `2px solid ${grade.color}44`,
      boxShadow: `0 0 50px rgba(0,0,0,0.5), 0 0 30px ${grade.color}22`
    }}>
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
        <div style={{ padding: '0.5rem 1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '20px', fontSize: '0.7rem', color: 'var(--text-muted)', border: '1px solid var(--glass-border)' }}>
          OFFICIAL LAB REPORT
        </div>
      </div>

      <h2 style={{ fontSize: '1.4rem', fontWeight: 'bold', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>Assessment Results</h2>
      
      <div style={{ fontSize: '4rem', fontWeight: '900', color: grade.color, marginBottom: '0.25rem', textShadow: `0 0 15px ${grade.color}44` }}>{grade.label}</div>
      <div style={{ fontSize: '1.1rem', color: grade.color, fontWeight: '600', marginBottom: '2rem' }}>{grade.text}</div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '2rem' }}>
        <div className="glass" style={{ padding: '1rem', textAlign: 'left' }}>
          <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Titration Accuracy</div>
          <div style={{ fontSize: '1.1rem', fontWeight: 'bold', color: physicalAccuracy > 90 ? 'var(--accent-emerald)' : 'var(--text-primary)' }}>{physicalAccuracy.toFixed(1)}%</div>
        </div>
        <div className="glass" style={{ padding: '1rem', textAlign: 'left' }}>
          <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Notebook Entries</div>
          <div style={{ fontSize: '1.1rem', fontWeight: 'bold', color: 'var(--accent-primary)' }}>{notebookRecords.length} points</div>
        </div>
        <div className="glass" style={{ padding: '1rem', textAlign: 'left' }}>
          <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Data Density</div>
          <div style={{ fontSize: '1.1rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>{dataDensity.toFixed(0)}%</div>
        </div>
        <div className="glass" style={{ padding: '1rem', textAlign: 'left' }}>
          <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Viva Performance</div>
          <div style={{ fontSize: '1.1rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>{vivaScore}/7</div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <button 
          onClick={onReset}
          className="btn-primary" 
          style={{ width: '100%', padding: '1rem', background: 'var(--accent-primary)', color: '#000', fontWeight: '800', borderRadius: '8px' }}>
          RE-RUN EXPERIMENT
        </button>
        <button 
          onClick={onHome}
          style={{ width: '100%', padding: '1rem', background: 'transparent', border: '1px solid var(--glass-border)', color: 'var(--text-secondary)', borderRadius: '8px' }}>
          RETURN TO DASHBOARD
        </button>
      </div>
    </div>
  );
};
