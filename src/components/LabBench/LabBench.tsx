import React from 'react';
import { useSimulationContext } from '../../lib/SimulationContext';
import { SimulationEngine } from '../../lib/SimulationEngine';
import { Burette } from '../Equipment/Burette';
import { PixiCanvas } from '../Equipment/PixiCanvas';
import { Potentiometer } from '../Equipment/Potentiometer';
import { TitrationGraph } from '../Analysis/TitrationGraph';
import { ConductivityMeter } from '../Equipment/ConductivityMeter';
import { PHMeter } from '../Equipment/PHMeter';
import { PhotoelectricColorimeter } from '../Equipment/PhotoelectricColorimeter';
import { MixtureGraph } from '../Analysis/MixtureGraph';
import { SimpleGraph } from '../Analysis/SimpleGraph';
import { TheorySection } from '../Manual/TheorySection';
import { CalculationsPanel } from '../Analysis/CalculationsPanel';
import { VivaModule } from '../Quiz/VivaModule';
import { HintBox } from '../Manual/HintBox';
import { AssessmentScorecard } from '../Analysis/AssessmentScorecard';
import { Notebook } from '../Manual/Notebook';
import { ValidationModal } from '../Manual/ValidationModal';

type TabType = 'PROCEDURE' | 'THEORY' | 'CALCULATIONS' | 'VIVA' | 'NOTEBOOK';

export const LabBench: React.FC = () => {
  const { 
    state, 
    setDropRate, 
    addIndicator, 
    addBuffer, 
    addAcid,
    resetExperiment, 
    hintMode, 
    vivaScore, 
    setVivaScore,
    navigateTo,
    restoreCheckpoint,
    toggleStirrer
  } = useSimulationContext();
  
  const [activeTab, setActiveTab] = React.useState<TabType>('PROCEDURE');

  return (
    <div className="container glass animate-fade-in" style={{ flex: 1, width: '100%', display: 'grid', gridTemplateColumns: '250px 1fr 280px', gap: '1.5rem', minHeight: '650px', position: 'relative' }}>
      
      {/* Validation Modal Overlay */}
      {state.mistakeMessage && (
        <ValidationModal 
          message={state.mistakeMessage}
          onRestore={restoreCheckpoint}
          onReset={resetExperiment}
        />
      )}

      {/* Assessment Overlay */}
      {state.isCompleted && !state.mistakeMessage && (
        <AssessmentScorecard 
          type={state.type}
          titrantAdded={state.titrantAdded}
          expectedEndPoint={state.endPoint}
          vivaScore={vivaScore}
          maxVivaScore={7}
          notebookRecords={state.notebookRecords}
          onReset={resetExperiment}
          onHome={() => navigateTo('HOME')}
        />
      )}

      {/* Hint Mode Overlay */}
      {hintMode && <HintBox state={state} />}

      {/* Sidebar: Tabs Wrapper */}
      <aside style={{ borderRight: '1px solid var(--glass-border)', display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
        {/* Tab Navigation */}
        <div style={{ display: 'flex', background: 'rgba(0,0,0,0.2)', padding: '0.4rem', gap: '0.2rem', overflowX: 'auto' }}>
          {(['PROCEDURE', 'THEORY', 'CALCULATIONS', 'VIVA', 'NOTEBOOK'] as TabType[]).map(tab => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{ 
                padding: '0.4rem 0.5rem', 
                fontSize: '0.6rem', 
                borderRadius: '4px', 
                background: activeTab === tab ? 'var(--accent-primary)' : 'transparent',
                color: activeTab === tab ? '#000' : 'var(--text-muted)',
                fontWeight: 'bold',
                whiteSpace: 'nowrap'
              }}>
              {tab}
            </button>
          ))}
        </div>

        <div style={{ padding: '1.5rem', flex: 1, overflowY: 'auto' }}>
          {activeTab === 'PROCEDURE' && (
            <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <h2 style={{ fontSize: '1.1rem', color: 'var(--accent-emerald)', borderBottom: '2px solid' }}>Procedure</h2>
              
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {state.type === 'HARDNESS' ? (
                  <>
                    <div style={{ opacity: state.bufferAdded ? 0.5 : 1 }}>
                      <strong>1. Add Buffer</strong>: Stabilize pH to 10.
                      <button 
                        onClick={addBuffer} 
                        disabled={state.bufferAdded}
                        className="btn-primary" 
                        style={{ width: '100%', marginTop: '0.5rem', padding: '0.5rem', fontSize: '0.8rem', background: state.bufferAdded ? 'var(--bg-tertiary)' : 'var(--accent-emerald)' }}>
                        {state.bufferAdded ? 'Done ✓' : 'Add Ammonia Buffer'}
                      </button>
                    </div>

                    <div style={{ opacity: state.indicatorAdded ? 0.5 : 1 }}>
                      <strong>2. Add Indicator</strong>: Use EBT for Hardness.
                      <button 
                        onClick={addIndicator} 
                        disabled={state.indicatorAdded || !state.bufferAdded}
                        className="btn-primary" 
                        style={{ width: '100%', marginTop: '0.5rem', padding: '0.5rem', fontSize: '0.8rem', background: state.indicatorAdded ? 'var(--bg-tertiary)' : 'var(--accent-amber)' }}>
                        {state.indicatorAdded ? 'Done ✓' : 'Add EBT Indicator'}
                      </button>
                    </div>
                  </>
                ) : state.type === 'POTENTIOMETRY' ? (
                  <>
                    <div style={{ opacity: state.acidAdded ? 0.5 : 1 }}>
                      <strong>1. Add Acid</strong>: Add 25mL H₂SO₄ to FAS.
                      <button 
                        onClick={addAcid} 
                        disabled={state.acidAdded}
                        className="btn-primary" 
                        style={{ width: '100%', marginTop: '0.5rem', padding: '0.5rem', fontSize: '0.8rem', background: state.acidAdded ? 'var(--bg-tertiary)' : 'var(--accent-primary)' }}>
                        {state.acidAdded ? 'Done ✓' : 'Add Dilute H₂SO₄'}
                      </button>
                    </div>
                    <div>
                      <strong>2. Setup Complete</strong>:
                      <p style={{ marginTop: '0.5rem' }}>Electrodes immersed in FAS. Magnetic stirrer active. K₂Cr₂O₇ in Burette.</p>
                    </div>
                  </>
                ) : state.type === 'COLORIMETRY' ? (
                  <div>
                    <strong>Experiment Setup</strong>:
                    <p style={{ marginTop: '0.5rem' }}>CuSO₄ solution in burette. Ammonia mixture in flask. Photoelectric colorimeter prepared.</p>
                  </div>
                ) : state.type === 'PKA' ? (
                  <div>
                    <strong>Experiment Setup</strong>:
                    <p style={{ marginTop: '0.5rem' }}>Glass electrode pH meter immersed in Acetic Acid. NaOH in burette.</p>
                  </div>
                ) : (
                  <div>
                    <strong>Experiment Setup</strong>:
                    <p style={{ marginTop: '0.5rem' }}>
                      {state.type === 'MIXTURE' ? 'Conductivity probe immersed in HCl/CH3COOH mixture. NaOH in burette.' : 'Conductivity probe immersed in HCl solution. NaOH in burette.'}
                    </p>
                  </div>
                )}

                <div>
                  <strong>Titration Process</strong>: 
                  <p style={{ marginTop: '0.5rem', fontSize: '0.75rem' }}>Adjust tap in the right panel to start titration with {state.type === 'HARDNESS' ? 'EDTA' : 'NaOH/K2Cr2O7'}.</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'THEORY' && <TheorySection />}
          {activeTab === 'CALCULATIONS' && <CalculationsPanel state={state} />}
          {activeTab === 'VIVA' && <VivaModule onScoreUpdate={setVivaScore} />}
          {activeTab === 'NOTEBOOK' && <Notebook />}
        </div>

        <button 
          onClick={resetExperiment} 
          style={{ 
            marginTop: 'auto', 
            padding: '1rem', 
            background: 'var(--accent-crimson)11', 
            borderTop: '1px solid var(--glass-border)',
            color: 'var(--accent-crimson)',
            fontSize: '0.8rem',
            fontWeight: 'bold',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem'
          }}>
          <span style={{ fontSize: '1.1rem' }}>🔄</span> RESET LAB BENCH
        </button>
      </aside>

      {/* Main Bench: Equipment & Blender Animation Placeholder */}
      <section className="experiment-canvas" style={{ background: 'radial-gradient(circle at center, #1e293b 0%, #0f172a 100%)', borderRadius: '12px', margin: '1rem 0', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '4rem' }}>
          
          <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Burette reading={state.buretteCurrentReading} isDropping={state.isDropInProgress && !state.mistakeMessage} />
            <div style={{ position: 'absolute', top: '150px', left: '100%', marginLeft: '10px' }}>
               {hintMode && state.titrantAdded === 0 && (
                 <div className="animate-pulse" style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--accent-primary)33', border: '2px solid var(--accent-primary)' }}></div>
               )}
            </div>
            <PixiCanvas 
              type={state.type}
              color={(state.type === 'MIXTURE' || state.type === 'CONDUCTOMETRY') ? '#e2e8f0' : (state.type === 'POTENTIOMETRY' ? '#d1d5db' : state.conicalFlaskColor)} 
              volume={state.sampleVolume + state.titrantAdded}
              dropRate={state.isDropInProgress && !state.mistakeMessage ? state.dropRate : 0}
              isStirring={state.isStirring}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {state.type === 'POTENTIOMETRY' && <Potentiometer emf={state.reading} />}
            {(state.type === 'MIXTURE' || state.type === 'CONDUCTOMETRY') && <ConductivityMeter conductance={state.reading || (state.type === 'CONDUCTOMETRY' ? 25.0 : 15.0)} />}
            {state.type === 'PKA' && <PHMeter ph={state.reading || 2.8} />}
            {state.type === 'COLORIMETRY' && <PhotoelectricColorimeter absorbance={state.reading} currentColor={SimulationEngine.getColorimetryColor(state)} />}
            
            <button 
              onClick={toggleStirrer}
              className="card-hover"
              disabled={state.isCompleted}
              style={{ 
                width: '140px', 
                height: '45px', 
                background: state.isStirring ? 'var(--accent-emerald)' : 'var(--bg-tertiary)', 
                color: state.isStirring ? '#000' : 'var(--text-primary)',
                border: `1px solid ${state.isStirring ? 'transparent' : 'var(--glass-border)'}`,
                borderRadius: '8px', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                cursor: state.isCompleted ? 'not-allowed' : 'pointer',
                fontWeight: 'bold',
                transition: 'all 0.3s ease',
                boxShadow: state.isStirring ? '0 0 15px rgba(16, 185, 129, 0.4)' : 'none'
              }}>
              <span style={{ fontSize: '0.8rem' }}>{state.isStirring ? 'STOP STIRRER' : 'START STIRRER'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Control Panel & Results */}
      <aside style={{ padding: '1.5rem', borderLeft: '1px solid var(--glass-border)', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <h2 style={{ fontSize: '1.1rem', color: 'var(--accent-primary)', borderBottom: '2px solid' }}>Analytics</h2>
        
        <div className="glass" style={{ padding: '1rem' }}>
          <h3 style={{ fontSize: '0.9rem', marginBottom: '1rem' }}>Stopcock Control</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
             <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Drop Rate: {state.dropRate.toFixed(1)} d/s</label>
             <input 
               type="range" 
               min="0" 
               max="2" 
               step="0.1" 
               value={state.dropRate} 
               onChange={(e) => setDropRate(parseFloat(e.target.value))}
               style={{ 
                 width: '100%', 
                 cursor: 'pointer',
                 accentColor: 'var(--accent-primary)',
                 height: '24px',
                 transform: 'scaleY(1.5)',
                 transformOrigin: 'center'
               }}
             />
             <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
               <span>Closed</span>
               <span>Flowing</span>
             </div>
          </div>
        </div>

        <div className="glass" style={{ padding: '1rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <h3 style={{ fontSize: '0.9rem', color: 'var(--accent-emerald)' }}>Live Readings</h3>
          <div style={{ fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {state.type === 'HARDNESS' ? (
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Color:</span>
                <span style={{ color: state.conicalFlaskColor, fontWeight: 'bold' }}>
                  {!state.indicatorAdded ? 'Clear' : (state.isCompleted ? 'Steel Blue' : 'Wine Red')}
                </span>
              </div>
            ) : state.type === 'POTENTIOMETRY' ? (
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-secondary)' }}>EMF:</span>
                <span style={{ color: 'var(--accent-primary)', fontWeight: 'bold' }}>{state.reading.toFixed(3)} V</span>
              </div>
            ) : state.type === 'PKA' ? (
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-secondary)' }}>pH:</span>
                <span style={{ color: 'var(--accent-primary)', fontWeight: 'bold' }}>{state.reading.toFixed(2)}</span>
              </div>
            ) : state.type === 'COLORIMETRY' ? (
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Absorbance:</span>
                <span style={{ color: 'var(--accent-amber)', fontWeight: 'bold' }}>{state.reading.toFixed(3)}</span>
              </div>
            ) : (
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Conductance:</span>
                <span style={{ color: 'var(--accent-emerald)', fontWeight: 'bold' }}>{(state.reading || (state.type === 'CONDUCTOMETRY' ? SimulationEngine.getSABSConductance(state) : SimulationEngine.getMixtureConductance(state))).toFixed(2)} mS</span>
              </div>
            )}
          </div>

          {state.type === 'POTENTIOMETRY' && (
            <TitrationGraph points={state.titrationPoints} maxVolume={20} maxReading={1.5} />
          )}
          {state.type === 'PKA' && (
            <TitrationGraph points={state.titrationPoints} maxVolume={25} maxReading={14.0} />
          )}
          {state.type === 'COLORIMETRY' && (
            <SimpleGraph points={state.titrationPoints} maxVolume={30} maxReading={0.8} title="Calibration Curve (Absorbance vs Volume)" color="var(--accent-amber)" />
          )}
          {state.type === 'MIXTURE' && (
            <MixtureGraph points={state.titrationPoints} maxVolume={25} maxReading={20} />
          )}
          {state.type === 'CONDUCTOMETRY' && (
            <MixtureGraph points={state.titrationPoints} maxVolume={25} maxReading={30} />
          )}

          {state.isCompleted && (
            <div className="animate-fade-in" style={{ marginTop: 'auto', padding: '1rem', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '8px', border: '1px solid var(--accent-emerald)' }}>
              <h4 style={{ fontSize: '0.85rem', color: 'var(--accent-emerald)', marginBottom: '0.5rem' }}>Trial Complete!</h4>
              <p style={{ fontSize: '0.75rem', marginBottom: '0.5rem' }}>Final Titre: {state.titrantAdded.toFixed(2)} ml</p>
              <button 
                onClick={resetExperiment}
                style={{ width: '100%', padding: '0.4rem', marginTop: '0.5rem', background: 'var(--accent-emerald)', color: '#000', fontSize: '0.7rem', fontWeight: 'bold', borderRadius: '4px' }}>
                START NEW TRIAL
              </button>
            </div>
          )}
        </div>
      </aside>

    </div>
  );
};
