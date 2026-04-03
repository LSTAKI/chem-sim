import React from 'react';

interface BuretteProps {
  reading: number;
  isDropping: boolean;
}

export const Burette: React.FC<BuretteProps> = ({ reading, isDropping }) => {
  // 50ml burette, height ~400px
  const fillHeight = (reading / 50) * 100;

  return (
    <div className="burette-glass" style={{ 
      position: 'relative', 
      width: '30px', 
      height: '450px', 
      background: 'rgba(255,255,255,0.05)', 
      border: '2px solid var(--glass-border)',
      borderBottom: 'none',
      borderTopLeftRadius: '10px',
      borderTopRightRadius: '10px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    }}>
      {/* Liquid Layer */}
      <div className="burette-liquid" style={{ 
        position: 'absolute', 
        bottom: 0, 
        left: 0, 
        width: '100%', 
        height: `${100 - fillHeight}%`, 
        background: 'rgba(56, 189, 248, 0.3)', 
        transition: 'height 0.1s linear' 
      }}></div>
      
      {/* Graduation Marks */}
      <div style={{ position: 'absolute', top: 0, right: '5px', height: '100%', color: 'var(--text-muted)', fontSize: '8px', pointerEvents: 'none' }}>
        {[0, 10, 20, 30, 40, 50].map(m => (
          <div key={m} style={{ marginTop: '70px', borderTop: '1px solid currentColor', width: '10px' }}>{m}</div>
        ))}
      </div>

      {/* Stopcock (Tap) */}
      <div style={{ 
        position: 'absolute', 
        bottom: '-20px', 
        width: '40px', 
        height: '40px', 
        background: 'var(--bg-secondary)', 
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 10,
        border: '2px solid var(--glass-border)'
      }}>
        <div style={{ 
          width: '30px', 
          height: '10px', 
          background: 'var(--accent-amber)', 
          transform: isDropping ? 'rotate(90deg)' : 'rotate(0deg)',
          transition: 'transform 0.3s ease',
          borderRadius: '2px'
        }}></div>
      </div>

      {/* Drop Animation Placeholder */}
      {isDropping && (
        <div className="drop" style={{ 
          position: 'absolute', 
          bottom: '-60px', 
          width: '4px', 
          height: '10px', 
          background: 'var(--accent-primary)',
          borderRadius: '50%',
          animation: 'dropMove 0.5s infinite linear'
        }}></div>
      )}

      <style>{`
        @keyframes dropMove {
          0% { transform: translateY(0); opacity: 1; }
          100% { transform: translateY(40px); opacity: 0; }
        }
      `}</style>
    </div>
  );
};
