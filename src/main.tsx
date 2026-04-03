import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { SimulationProvider } from './lib/SimulationContext.tsx'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SimulationProvider>
      <App />
    </SimulationProvider>
  </StrictMode>,
)
