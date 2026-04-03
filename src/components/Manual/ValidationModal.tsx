import React from 'react';

interface ValidationModalProps {
  message: string;
  onRestore: () => void;
  onReset: () => void;
}

export const ValidationModal: React.FC<ValidationModalProps> = ({ message, onRestore, onReset }) => {
  return (
    <div className="glass animate-fade-in" style={{ 
      position: 'absolute', 
      top: '50%', 
      left: '50%', 
      transform: 'translate(-50%, -50%)', 
      width: '450px', 
      padding: '2.5rem', 
      zIndex: 1000, 
      textAlign: 'center',
      border: '2px solid rgba(220, 38, 38, 0.4)',
      boxShadow: '0 0 50px rgba(0,0,0,0.5), 0 0 30px rgba(220, 38, 38, 0.2)',
      background: 'rgba(15, 23, 42, 0.95)'
    }}>
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
        <div style={{ padding: '0.5rem 1rem', background: 'rgba(220, 38, 38, 0.1)', borderRadius: '20px', fontSize: '0.7rem', color: 'var(--accent-crimson)', border: '1px solid var(--accent-crimson)', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ fontSize: '1.2rem' }}>⚠️</span> CHECKPOINT TRIGGERED
        </div>
      </div>

      <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '1rem', color: 'var(--text-primary)' }}>Procedure Violation Detected</h2>
      
      <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '2rem', lineHeight: '1.5' }}>
        {message}
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <button 
          onClick={onRestore}
          className="btn-primary" 
          style={{ width: '100%', padding: '1rem', background: 'var(--accent-primary)', color: '#000', fontWeight: '800', borderRadius: '8px' }}>
          RESTORE CHECKPOINT
        </button>
        <button 
          onClick={onReset}
          style={{ width: '100%', padding: '1rem', background: 'transparent', border: '1px solid var(--glass-border)', color: 'var(--text-secondary)', borderRadius: '8px' }}>
          RESET ENTIRE LAB
        </button>
      </div>
    </div>
  );
};
