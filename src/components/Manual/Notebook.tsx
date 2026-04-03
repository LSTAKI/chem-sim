import React from 'react';
import { useSimulationContext } from '../../lib/SimulationContext';

export const Notebook: React.FC = () => {
  const { state, addNotebookRecord } = useSimulationContext();

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ fontSize: '1.1rem', color: 'var(--accent-primary)', borderBottom: '2px solid' }}>Lab Notebook</h2>
        <button 
          onClick={addNotebookRecord}
          disabled={state.isCompleted}
          className="btn-primary" 
          style={{ padding: '0.4rem 0.8rem', fontSize: '0.75rem', borderRadius: '4px' }}>
          + Record Entry
        </button>
      </div>

      <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
        Manual data logging for titration analysis. Record reading at approximately 0.5ml intervals, and 0.1ml near the endpoint.
      </p>

      <div style={{ flex: 1, overflowY: 'auto', background: 'rgba(0,0,0,0.2)', borderRadius: '8px', border: '1px solid var(--glass-border)' }}>
        <table style={{ width: '100%', fontSize: '0.8rem', textAlign: 'center', borderCollapse: 'collapse' }}>
          <thead style={{ background: 'var(--bg-tertiary)', position: 'sticky', top: 0 }}>
            <tr>
              <th style={{ padding: '0.5rem', borderBottom: '1px solid var(--glass-border)' }}>Sl. No</th>
              <th style={{ padding: '0.5rem', borderBottom: '1px solid var(--glass-border)' }}>Volume (mL)</th>
              <th style={{ padding: '0.5rem', borderBottom: '1px solid var(--glass-border)' }}>{state.type === 'POTENTIOMETRY' ? 'EMF (V)' : 'Conductance (mS)'}</th>
            </tr>
          </thead>
          <tbody>
            {state.notebookRecords.length === 0 ? (
              <tr>
                <td colSpan={3} style={{ padding: '2rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>No records yet. Click 'Record Entry' during titration.</td>
              </tr>
            ) : (
              state.notebookRecords.map((record, index) => (
                <tr key={index} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <td style={{ padding: '0.5rem' }}>{index + 1}</td>
                  <td style={{ padding: '0.5rem', color: 'var(--accent-primary)' }}>{record.volume.toFixed(2)}</td>
                  <td style={{ padding: '0.5rem' }}>{record.reading.toFixed(3)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div style={{ padding: '1rem', background: 'var(--bg-tertiary)', borderRadius: '8px', fontSize: '0.7rem' }}>
        <strong>Observation:</strong> {state.notebookRecords.length} points logged.
      </div>
    </div>
  );
};
