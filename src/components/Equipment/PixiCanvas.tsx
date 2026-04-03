import React, { useEffect, useRef } from 'react';
import { Application, Graphics, Container } from 'pixi.js';

interface PixiCanvasProps {
  color: string;
  volume: number; // Determine liquid height
  isStirring: boolean;
  dropRate: number; // Determine drop animation speed
  type: string; // 'HARDNESS' | 'POTENTIOMETRY' | 'MIXTURE'
}

export const PixiCanvas: React.FC<PixiCanvasProps> = ({ color, volume, isStirring, dropRate }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const appRef = useRef<Application | null>(null);
  const liquidRef = useRef<Graphics | null>(null);
  const stirrerRef = useRef<Graphics | null>(null);
  const dropsContainerRef = useRef<Container | null>(null);
  const liquidTopYRef = useRef(330);

  useEffect(() => {
    let isDestroyed = false;

    // 1. Initialize PixiJS Application
    const initPixi = async () => {
      const app = new Application();
      await app.init({ 
        backgroundAlpha: 0, // Transparent background to blend with CSS
        width: 300, 
        height: 400,
        antialias: true 
      });

      if (isDestroyed) {
         app.destroy(true); // destroy app and canvas
         return;
      }
      
      if (containerRef.current) {
        // Clear any existing children before appending (Strict Mode safeguard)
        while (containerRef.current.firstChild) {
          containerRef.current.removeChild(containerRef.current.firstChild);
        }
        containerRef.current.appendChild(app.canvas);
      }
      appRef.current = app;

      // --- Draw Flask ---
      const flask = new Graphics();
      flask.stroke({ width: 4, color: 0xffffff, alpha: 0.4 });
      // Simple trapezoid beaker/flask shape
      flask.moveTo(100, 50); // Top left opening
      flask.lineTo(200, 50); // Top right opening
      flask.lineTo(220, 150); // Neck right
      flask.lineTo(280, 350); // Bottom right
      flask.lineTo(20, 350);  // Bottom left
      flask.lineTo(80, 150);  // Neck left
      flask.lineTo(100, 50);  // Close
      
      // Bottom curve and opening curve
      flask.stroke();
      app.stage.addChild(flask);

      // --- Draw Liquid ---
      const liquid = new Graphics();
      app.stage.addChild(liquid);
      liquidRef.current = liquid;

      // --- Draw Stirrer ---
      const stirrer = new Graphics();
      stirrer.fill({ color: 0xffffff });
      stirrer.drawRoundedRect(0, 0, 40, 10, 5);
      stirrer.fill();
      stirrer.pivot.set(20, 5); // Center pivot for rotation
      stirrer.position.set(150, 340); // Bottom center of flask
      app.stage.addChild(stirrer);
      stirrerRef.current = stirrer;

      // --- Drops Container ---
      const drops = new Container();
      app.stage.addChild(drops);
      dropsContainerRef.current = drops;

      // --- App Ticker Loop ---
      app.ticker.add((ticker) => {
        // Handle Stirrer Animation
        if (stirrerRef.current && isStirringRef.current) {
           stirrerRef.current.rotation += 0.2 * ticker.deltaTime;
        }

        // Handle Drops
        if (dropsContainerRef.current && dropRateRef.current > 0) {
          // Add new drops based on probability influenced by dropRate
          if (Math.random() < dropRateRef.current * 0.1) {
            const drop = new Graphics();
            drop.fill({ color: 0xbae6fd, alpha: 0.8 }); // Light blueish droplet
            drop.drawCircle(0, 0, 3);
            drop.fill();
            drop.position.set(150 + (Math.random() * 10 - 5), 50); // Drop near opening
            dropsContainerRef.current.addChild(drop);
          }

          // Move existing drops down
          for (let i = dropsContainerRef.current.children.length - 1; i >= 0; i--) {
            const drop = dropsContainerRef.current.children[i];
            drop.y += 10 * ticker.deltaTime;
            // Remove if they hit the dynamically rising fluid surface!
            if (drop.y > liquidTopYRef.current) { 
              dropsContainerRef.current.removeChild(drop);
              drop.destroy();
            }
          }
        }
      });
    };

    initPixi();

    return () => {
      isDestroyed = true;
      if (appRef.current) {
        appRef.current.destroy(true);
        appRef.current = null;
      }
    };
  }, []);

  // 2. React to prop changes (Color and Volume)
  useEffect(() => {
    if (!liquidRef.current) return;
    
    // Clear old liquid
    liquidRef.current.clear();
    
    // Calculate liquid height based on non-linear volume representation
    // Flask is wider at the bottom = height rises slower initially.
    const volumeRatio = Math.min((volume / 80), 1.0); 
    const baseHeightPct = Math.pow(volumeRatio, 0.7); 
    const liquidTopY = 350 - (200 * baseHeightPct); // from 350 up to 150
    liquidTopYRef.current = liquidTopY;

    // Interpolate width of liquid top based on trapezoid slope
    const topWidthOffset = (350 - liquidTopY) * 0.45; // Approx slope for realistic boundaries
    const leftX = 20 + topWidthOffset;
    const rightX = 280 - topWidthOffset;

    // Draw liquid polygon
    liquidRef.current.moveTo(leftX, liquidTopY);
    liquidRef.current.lineTo(rightX, liquidTopY);
    liquidRef.current.lineTo(280, 350);
    liquidRef.current.lineTo(20, 350);
    liquidRef.current.lineTo(leftX, liquidTopY);
    liquidRef.current.fill({ color: color, alpha: 0.85 });

  }, [color, volume]);

  // 3. React to Stirrer changes
  // Stirrer logic is handled in the ticker hook via a ref check in real Pixi apps, 
  // or we can just let React update the closure. To ensure closure is updated,
  // we could store isStirring in a ref. 
  const isStirringRef = useRef(isStirring);
  const dropRateRef = useRef(dropRate);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/exhaustive-deps, react-hooks/immutability
    isStirringRef.current = isStirring;
    // eslint-disable-next-line react-hooks/exhaustive-deps, react-hooks/immutability
    dropRateRef.current = dropRate;
  }, [isStirring, dropRate]);

  // We already attach the ticker during init Pixi.

  return (
    <div 
       ref={containerRef} 
       style={{ 
         width: '300px', 
         height: '400px',
         filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.5))' 
       }} 
    />
  );
};
