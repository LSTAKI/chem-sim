import React, { useState } from 'react';

interface Question {
  id: number;
  text: string;
  options: string[];
  correct: number;
  explanation: string;
}

const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "What is conductance and its SI unit?",
    options: ["Resistance reciprocal, ohm", "Resistance reciprocal, Siemens (S)", "Voltage reciprocal, Volts", "Current reciprocal, Amperes"],
    correct: 1,
    explanation: "Conductance (G) is the reciprocal of resistance (1/R). Its unit is Siemens (S) or ohm⁻¹."
  },
  {
    id: 2,
    text: "Define Cell Constant.",
    options: ["Area / Length", "Length / Area", "Resistance × Conductance", "Voltage / Current"],
    correct: 1,
    explanation: "Cell constant (K) is the ratio of distance between electrodes (l) to the area of cross-section (a)."
  },
  {
    id: 3,
    text: "Why does conductance decrease initially when NaOH is added to HCl?",
    options: ["Formation of water", "Replacement of H+ by Na+", "Increase in temperature", "Decrease in volume"],
    correct: 1,
    explanation: "Highly mobile H+ ions (350 S.cm²/mol) are replaced by less mobile Na+ ions (50 S.cm²/mol)."
  },
  {
    id: 4,
    text: "What is the advantage of conductometric titration?",
    options: ["No indicator required", "Very fast", "Cheaper equipment", "Works only for strong acids"],
    correct: 0,
    explanation: "One major advantage is that it can be used for colored or turbid solutions where visual indicators fail."
  },
  {
    id: 5,
    text: "Nature of the graph for HCl + CH3COOH vs NaOH?",
    options: ["V-shaped", "Inverted V", "3-stage piecewise linear", "Straight line"],
    correct: 2,
    explanation: "The graph shows three distinct stages: a decrease (HCl), a slight increase (CH3COOH), and a sharp rise (excess NaOH)."
  },
  {
    id: 6,
    text: "What is a conductivity cell?",
    options: ["A battery", "A device to measure EMF", "A vessel with two electrodes to measure G", "A thermometer"],
    correct: 2,
    explanation: "A conductivity cell consists of two platinum electrodes coated with platinum black immersed in the electrolyte."
  },
  {
    id: 7,
    text: "What happens to equivalent conductance with dilution?",
    options: ["Decreases", "Increases", "Remains constant", "First increases then decreases"],
    correct: 1,
    explanation: "Equivalent conductance increases with dilution as the degree of ionization increases for weak electrolytes."
  }
];

interface VivaModuleProps {
  onScoreUpdate: (score: number) => void;
}

export const VivaModule: React.FC<VivaModuleProps> = ({ onScoreUpdate }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);

  const q = QUESTIONS[currentIdx];

  const handleSelect = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    if (idx === q.correct) {
      const newScore = score + 1;
      setScore(newScore);
      onScoreUpdate(newScore);
    }
    setShowExplanation(true);
  };

  const nextQuestion = () => {
    if (currentIdx < QUESTIONS.length - 1) {
      setCurrentIdx(i => i + 1);
      setSelected(null);
      setShowExplanation(false);
    }
  };

  return (
    <div className="glass animate-fade-in" style={{ padding: '1.5rem', maxHeight: '500px', overflowY: 'auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '1.1rem', color: 'var(--accent-amber)', borderBottom: '2px solid' }}>Viva Voce</h2>
        <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Score: {score}/{QUESTIONS.length}</span>
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '0.5rem', fontWeight: 'bold' }}>QUESTION {currentIdx + 1} OF {QUESTIONS.length}</div>
        <p style={{ fontSize: '0.95rem', fontWeight: '600', color: 'var(--text-primary)', lineHeight: '1.4' }}>{q.text}</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {q.options.map((opt, idx) => {
          let background = 'rgba(255, 255, 255, 0.05)';
          let border = '1px solid var(--glass-border)';
          
          if (selected !== null) {
            if (idx === q.correct) {
              background = 'rgba(16, 185, 129, 0.2)';
              border = '1px solid var(--accent-emerald)';
            } else if (idx === selected) {
              background = 'rgba(239, 68, 68, 0.2)';
              border = '1px solid var(--accent-crimson)';
            }
          }

          return (
            <button 
              key={idx}
              onClick={() => handleSelect(idx)}
              className="card-hover"
              style={{ 
                textAlign: 'left', 
                padding: '0.8rem 1rem', 
                borderRadius: '8px', 
                fontSize: '0.85rem', 
                background, 
                border,
                cursor: selected === null ? 'pointer' : 'default',
              }}>
              {opt}
            </button>
          );
        })}
      </div>

      {showExplanation && (
        <div className="animate-fade-in" style={{ marginTop: '1.5rem', padding: '1rem', background: 'rgba(56, 189, 248, 0.05)', borderRadius: '8px', borderLeft: '4px solid var(--accent-primary)' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--accent-primary)', marginBottom: '0.5rem' }}>EXPLANATION</div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{q.explanation}</p>
          {currentIdx < QUESTIONS.length - 1 && (
            <button 
              onClick={nextQuestion}
              style={{ marginTop: '1rem', padding: '0.4rem 1rem', background: 'var(--accent-primary)', color: '#000', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 'bold' }}>
              Next Question
            </button>
          )}
        </div>
      )}
    </div>
  );
};
