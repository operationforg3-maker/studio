
'use client';

import { useState, useEffect, useCallback } from 'react';
import { cn } from '@/lib/utils';

// Irregular quadrilaterals with rounded corners effect via clip-path
const polygons = [
  'polygon(0% 15%, 100% 0%, 85% 100%, 15% 85%)',
  'polygon(10% 0%, 90% 10%, 100% 90%, 0% 80%)',
  'polygon(20% 20%, 80% 0%, 100% 80%, 0% 100%)',
  'polygon(0% 0%, 80% 10%, 90% 90%, 20% 80%)',
  'polygon(15% 0%, 100% 15%, 85% 100%, 0% 85%)',
];

const colors = [
  'hsla(var(--primary) / 0.5)',
  'hsla(var(--secondary) / 0.5)',
  'hsla(var(--accent) / 0.5)',
  'hsla(var(--chart-1) / 0.5)'
];

type ShapeAnimationParams = {
  clipPath: string;
  color: string;
  baseSize: number;
  speedX: number;
  speedY: number;
  phaseX: number;
  phaseY: number;
  rotationSpeed: number;
};

type Shape = {
  id: number;
  style: React.CSSProperties;
  animationParams: ShapeAnimationParams;
};

const createRandomShape = (id: number, isMobile: boolean, color: string): Shape => {
  const baseSize = isMobile ? 50 + Math.random() * 30 : 60 + Math.random() * 40; // vw/vh
  return {
    id,
    style: {},
    animationParams: {
      clipPath: polygons[Math.floor(Math.random() * polygons.length)],
      color: color,
      baseSize: baseSize,
      speedX: 0.05 + Math.random() * 0.1,
      speedY: 0.05 + Math.random() * 0.1,
      phaseX: Math.random() * 2 * Math.PI,
      phaseY: Math.random() * 2 * Math.PI,
      rotationSpeed: 0.5 + Math.random() * 2,
    },
  };
};

interface AnimatedShapesProps {
  isPaused: boolean;
}

export function AnimatedShapes({ isPaused }: AnimatedShapesProps) {
  const [shapes, setShapes] = useState<Shape[]>([]);
  const [isMobile, setIsMobile] = useState(false);

  const randomizeShapes = useCallback(() => {
    const shapeCount = isMobile ? 3 : 4;
    const shuffledColors = [...colors].sort(() => 0.5 - Math.random());
    const newShapes = Array.from({ length: shapeCount }, (_, i) => createRandomShape(i + 1, isMobile, shuffledColors[i]));
    setShapes(newShapes);
  }, [isMobile]);

  useEffect(() => {
    const checkMobile = () => {
        const mobileState = window.innerWidth < 768;
        if (mobileState !== isMobile) {
            setIsMobile(mobileState);
        }
    }
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => {
      window.removeEventListener('resize', checkMobile);
    };
  }, [isMobile]);
  
  useEffect(() => {
      randomizeShapes();
  }, [isMobile, randomizeShapes]);

  useEffect(() => {
    let animationFrameId: number;

    const animate = (time: number) => {
      if (!isPaused) {
        setShapes(prevShapes => 
          prevShapes.map((shape) => {
              const t = time * 0.0001;
              const { baseSize, speedX, speedY, phaseX, phaseY, clipPath, color, rotationSpeed } = shape.animationParams;
              
              const sizeVariation = Math.sin(t * 0.2 + phaseY) * (baseSize * 0.25);
              const size = baseSize + sizeVariation;

              const x = 50 + Math.cos(t * speedX + phaseX) * 50;
              const y = 50 + Math.sin(t * speedY + phaseY) * 50;
              const rotation = t * rotationSpeed;
              
              const newStyle: React.CSSProperties = {
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: `${size}vmax`,
                  height: `${size}vmax`,
                  transform: `translate(${x}vw, ${y}vh) translate(-50%, -50%) rotate(${rotation}deg)`,
                  clipPath: clipPath,
                  backgroundColor: color,
                  borderRadius: '3rem', 
                  willChange: 'transform, width, height',
                  opacity: 1,
              };
            
              return {
                  ...shape,
                  style: newStyle
              };
          })
        );
      }
      animationFrameId = requestAnimationFrame(animate);
    };
    
    animationFrameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [isPaused]);

  return (
    <div className="fixed inset-0 w-full h-full z-0 overflow-hidden bg-background" onClick={randomizeShapes}>
      {shapes.map(shape => (
        <div key={shape.id} style={shape.style} />
      ))}
    </div>
  );
}
