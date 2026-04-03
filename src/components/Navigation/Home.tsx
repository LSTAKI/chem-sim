import React from 'react';

interface ExperimentCardProps {
  title: string;
  description: string;
  icon: string;
  status: 'Ready' | 'In Progress' | 'Completed' | 'New';
  onClick: () => void;
}

const ExperimentCard: React.FC<ExperimentCardProps> = ({ title, description, icon, status, onClick }) => {
  const statusColor = {
    Ready: 'var(--accent-emerald)',
    'In Progress': 'var(--accent-amber)',
    Completed: 'var(--accent-primary)',
    New: 'var(--accent-crimson)',
  }[status];

  return (
    <div className="glass card-hover" onClick={onClick} style={{ 
      padding: '2rem', 
      cursor: 'pointer', 
      display: 'flex', 
      flexDirection: 'column', 
      gap: '1rem',
      transition: 'transform 0.3s ease, border-color 0.3s ease',
      border: '1px solid var(--glass-border)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div style={{ position: 'absolute', top: '1rem', right: '1rem', fontSize: '0.7rem', padding: '0.2rem 0.6rem', background: `${statusColor}22`, color: statusColor, borderRadius: '20px', border: `1px solid ${statusColor}44`, fontWeight: 'bold' }}>
        {status}
      </div>
      <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>{icon}</div>
      <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)' }}>{title}</h3>
      <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>{description}</p>
      <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-primary)', fontSize: '0.9rem', fontWeight: '600' }}>
        Start Lab <span>→</span>
      </div>
    </div>
  );
};

interface HomeProps {
  onSelectExperiment: (type: 'HARDNESS' | 'POTENTIOMETRY' | 'MIXTURE' | 'CONDUCTOMETRY' | 'PKA' | 'COLORIMETRY') => void;
}

export const Home: React.FC<HomeProps> = ({ onSelectExperiment }) => {
  return (
    <div className="animate-fade-in" style={{ width: '100%', maxWidth: '1200px', margin: '0 auto', padding: '4rem 2rem' }}>
      <header style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h1 style={{ fontSize: '3.5rem', fontWeight: '800', marginBottom: '1rem', background: 'linear-gradient(135deg, var(--text-primary) 0%, var(--accent-primary) 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          VTU Virtual Chemistry Lab
        </h1>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', maxWidth: '700px', margin: '0 auto' }}>
          High-fidelity simulations for B.Tech 1st Year Engineering Chemistry. Experience realistic experiments with real-time analytics and data visualization.
        </p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
        <ExperimentCard 
          title="Water Hardness (EDTA)" 
          description="Determine total hardness of water using EDTA titration with Eriochrome Black-T indicator."
          icon="💧"
          status="Ready"
          onClick={() => onSelectExperiment('HARDNESS')}
        />
        <ExperimentCard 
          title="FAS Potentiometry" 
          description="Estimate Ferrous Ammonium Sulfate using standard Potassium Dichromate by potentiometric titration."
          icon="⚡"
          status="Ready"
          onClick={() => onSelectExperiment('POTENTIOMETRY')}
        />
        <ExperimentCard 
          title="Acid Mixture Estimation" 
          description="Conductometric estimation of a mixture of strong (HCl) and weak (CH3COOH) acids using NaOH."
          icon="🔬"
          status="New"
          onClick={() => onSelectExperiment('MIXTURE')}
        />
        <ExperimentCard 
          title="Conductometry (SABS)" 
          description="Titration of a strong acid vs strong base using a conductivity sensor."
          icon="📈"
          status="Ready"
          onClick={() => onSelectExperiment('CONDUCTOMETRY')} 
        />
        <ExperimentCard 
          title="pKa of Vinegar" 
          description="Determine the pKa of acetic acid using a glass electrode pH meter."
          icon="🧪"
          status="New"
          onClick={() => onSelectExperiment('PKA')} 
        />
        <ExperimentCard 
          title="Colorimetry (Copper)" 
          description="Estimate Copper concentration using a photoelectric colorimeter."
          icon="🌈"
          status="New"
          onClick={() => onSelectExperiment('COLORIMETRY')} 
        />
      </div>

      <section style={{ marginTop: '6rem', padding: '3rem', background: 'rgba(56, 189, 248, 0.03)', borderRadius: '24px', border: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-around', alignItems: 'center', textAlign: 'center' }}>
        <div>
          <div style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--accent-primary)' }}>100%</div>
          <p style={{ color: 'var(--text-secondary)' }}>VTU Syllabus Compliant</p>
        </div>
        <div style={{ width: '1px', height: '40px', background: 'var(--glass-border)' }}></div>
        <div>
          <div style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--accent-emerald)' }}>Real-time</div>
          <p style={{ color: 'var(--text-secondary)' }}>Sensor Data Simulation</p>
        </div>
        <div style={{ width: '1px', height: '40px', background: 'var(--glass-border)' }}></div>
        <div>
          <div style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--accent-amber)' }}>Interactive</div>
          <p style={{ color: 'var(--text-secondary)' }}>Viva & Assessments</p>
        </div>
      </section>
    </div>
  );
};
