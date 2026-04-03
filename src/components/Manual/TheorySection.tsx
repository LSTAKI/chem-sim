import React from 'react';

export const TheorySection: React.FC = () => {
  return (
    <div className="glass animate-fade-in" style={{ padding: '1.5rem', maxHeight: '500px', overflowY: 'auto' }}>
      <h2 style={{ fontSize: '1.1rem', color: 'var(--accent-emerald)', borderBottom: '2px solid', marginBottom: '1rem' }}>Theory</h2>
      
      <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <section>
          <h3 style={{ textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '0.1em', color: 'var(--text-muted)' }}>Principle</h3>
          <p style={{ marginTop: '0.5rem' }}>
            Conductometric titration is based on the change in electrolytic conductivity with the addition of titrant. 
            The conductivity depends on the concentrations and ionic mobilities of all ions present.
          </p>
        </section>

        <section>
          <h3 style={{ textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '0.1em', color: 'var(--text-muted)' }}>Reactions</h3>
          <div className="glass" style={{ margin: '0.5rem 0', padding: '0.75rem', background: 'rgba(56, 189, 248, 0.05)' }}>
            <div style={{ fontFamily: 'serif' }}>HCl + NaOH → NaCl + H₂O</div>
            <div style={{ fontFamily: 'serif', marginTop: '0.5rem' }}>CH₃COOH + NaOH → CH₃COONa + H₂O</div>
          </div>
        </section>

        <section>
          <h3 style={{ textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '0.1em', color: 'var(--text-muted)' }}>Mechanism</h3>
          <ul style={{ paddingLeft: '1.2rem', marginTop: '0.5rem' }}>
            <li><strong>Stage 1</strong>: Strong acid (HCl) is neutralized first. Highly mobile H⁺ ions are replaced by less mobile Na⁺ ions, causing a sharp drop in conductance.</li>
            <li><strong>Stage 2</strong>: Weak acid (CH₃COOH) is neutralized next. Conductance increases slightly due to the formation of CH₃COONa (salt).</li>
            <li><strong>Stage 3</strong>: Post-equivalence point. Addition of excess NaOH introduces highly mobile OH⁻ ions, causing a sharp rise in conductance.</li>
          </ul>
        </section>

        <section>
          <h3 style={{ textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '0.1em', color: 'var(--text-muted)' }}>End Points</h3>
          <p style={{ marginTop: '0.5rem' }}>
            <strong>V1</strong>: Volume at the first break point (HCl endpoint).<br/>
            <strong>V2</strong>: Volume at the second break point (CH₃COOH endpoint).
          </p>
        </section>
      </div>
    </div>
  );
};
