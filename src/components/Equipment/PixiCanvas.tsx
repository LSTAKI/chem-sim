import React, { useEffect, useRef } from 'react';
import { Application, Graphics, Container, Assets, Sprite } from 'pixi.js';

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
  
  const colorRef = useRef(color);
  const volumeRef = useRef(volume);
  const isStirringRef = useRef(isStirring);
  const dropRateRef = useRef(dropRate);

  useEffect(() => {
    colorRef.current = color;
    volumeRef.current = volume;
    isStirringRef.current = isStirring;
    dropRateRef.current = dropRate;
  }, [color, volume, isStirring, dropRate]);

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

      // --- Draw Liquid (Rendered BEFORE flask to sit inside/behind glass reflections) ---
      const liquid = new Graphics();
      app.stage.addChild(liquid);
      liquidRef.current = liquid;

      // --- Draw Flask ---
      try {
        const texture = await Assets.load('/assets/flask.svg');
        const flaskSprite = new Sprite(texture);
        app.stage.addChild(flaskSprite);
      } catch (e) {
        console.warn('Could not load flask SVG, using fallback graphics', e);
        const flask = new Graphics();
        flask.stroke({ width: 4, color: 0xffffff, alpha: 0.4 });
        flask.moveTo(100, 50);
        flask.lineTo(200, 50);
        flask.lineTo(220, 150);
        flask.lineTo(280, 350);
        flask.lineTo(20, 350);
        flask.lineTo(80, 150);
        flask.lineTo(100, 50);
        flask.stroke();
        app.stage.addChild(flask);
      }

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
        const tickTime = performance.now() / 1000;

        // 1. Handle Liquid Surface Animation
        if (liquidRef.current) {
          liquidRef.current.clear();
          
          const v = volumeRef.current;
          let c = colorRef.current;
          
          const volumeRatio = Math.min((v / 80), 1.0); 
          const baseHeightPct = Math.pow(volumeRatio, 0.7); 
          const baseTopY = 350 - (200 * baseHeightPct); 
          liquidTopYRef.current = baseTopY;

          const topWidthOffset = (350 - baseTopY) * 0.45; 
          const leftX = 20 + topWidthOffset;
          const rightX = 280 - topWidthOffset;

          const amplitude = isStirringRef.current ? 4.0 : 0.5;
          const frequency = 0.05;
          const speed = isStirringRef.current ? 12.0 : 2.0;

          // Start left point of liquid
          liquidRef.current.moveTo(leftX, baseTopY + Math.sin(tickTime * speed + leftX * frequency) * amplitude);
          
          // Draw wave across the surface
          const wavePoints = 20;
          const stepX = (rightX - leftX) / wavePoints;
          for (let i = 1; i <= wavePoints; i++) {
             const cx = leftX + (stepX * i);
             const cy = baseTopY + Math.sin(tickTime * speed + cx * frequency) * amplitude;
             liquidRef.current.lineTo(cx, cy);
          }
          
          // Close the polygon
          liquidRef.current.lineTo(280, 350);
          liquidRef.current.lineTo(20, 350);
          
          // Fill
          try {
             // In case of invalid CSS strings, try-catch gracefully ignores
             liquidRef.current.fill({ color: c, alpha: 0.85 });
          } catch(e) {
             liquidRef.current.fill({ color: '#ffffff', alpha: 0.1 });
          }
        }

        // 2. Handle Stirrer Animation
        if (stirrerRef.current && isStirringRef.current) {
           stirrerRef.current.rotation += 0.2 * ticker.deltaTime;
        }

        // 3. Handle Drops
        if (dropsContainerRef.current && dropRateRef.current > 0) {
          if (Math.random() < dropRateRef.current * 0.1) {
            const drop = new Graphics();
            drop.fill({ color: 0xbae6fd, alpha: 0.8 });
            drop.drawCircle(0, 0, 3);
            drop.fill();
            drop.position.set(150 + (Math.random() * 10 - 5), 50);
            dropsContainerRef.current.addChild(drop);
          }

          for (let i = dropsContainerRef.current.children.length - 1; i >= 0; i--) {
            const drop = dropsContainerRef.current.children[i];
            drop.y += 10 * ticker.deltaTime;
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
