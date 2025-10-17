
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

const createRandomShape = (id: number, isMobile: boolean): Shape => {
  const baseSize = isMobile ? 30 + Math.random() * 20 : 40 + Math.random() * 30; // vw/vh
  return {
    id,
    style: {},
    animationParams: {
      clipPath: polygons[Math.floor(Math.random() * polygons.length)],
      color: colors[Math.floor(Math.random() * colors.length)],
      baseSize: baseSize,
      speedX: 0.05 + Math.random() * 0.1,
      speedY: 0.05 + Math.random() * 0.1,
      phaseX: Math.random() * 2 * Math.PI,
      phaseY: Math.random() * 2 * Math.PI,
      rotationSpeed: 1 + Math.random() * 4,
    },
  };
};


export function AnimatedShapes() {
  const [shapes, setShapes] = useState<Shape[]>([]);
  const [isMounted, setIsMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const randomizeShapes = useCallback(() => {
    // Determine the number of shapes based on screen size
    const shapeCount = isMobile ? 2 : 3;
    const newShapes = Array.from({ length: shapeCount }, (_, i) => createRandomShape(i + 1, isMobile));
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
    document.addEventListener('click', randomizeShapes);
    
    // Initial randomization is now tied to isMobile state change
    
    return () => {
      window.removeEventListener('resize', checkMobile);
      document.removeEventListener('click', randomizeShapes);
    };
  }, [randomizeShapes, isMobile]);
  
  useEffect(() => {
      randomizeShapes();
  }, [isMobile, randomizeShapes]);

  useEffect(() => {
    let animationFrameId: number;

    const animate = (time: number) => {
      setShapes(prevShapes => 
        prevShapes.map((shape) => {
            const t = time * 0.0001;
            const { baseSize, speedX, speedY, phaseX, phaseY, clipPath, color, rotationSpeed } = shape.animationParams;
            
            // Slower, more fluid size and position changes
            const sizeVariation = Math.sin(t * 0.2 + phaseY) * (baseSize * 0.1);
            const size = baseSize + sizeVariation;
            
            const newStyle: React.CSSProperties = {
                width: `${size}vmax`,
                height: `${size}vmax`,
                top: `${50 + Math.sin(t * speedY + phaseY) * 35}%`,
                left: `${50 + Math.cos(t * speedX + phaseX) * 35}%`,
                transform: `translate(-50%, -50%) rotate(${t * rotationSpeed}deg)`,
                clipPath: clipPath,
                backgroundColor: color,
                borderRadius: '2rem', // Add rounded corners to the div itself
            };
          
            return {
                ...shape,
                style: {
                    ...newStyle,
                    position: 'absolute',
                    transition: 'opacity 1.5s ease-in-out, clip-path 1s ease-in-out',
                    willChange: 'transform, top, left, width, height',
                    opacity: isMounted ? 1 : 0,
                }
            };
        })
      );

      animationFrameId = requestAnimationFrame(animate);
    };

    const startAnimation = () => {
        setIsMounted(true);
        animationFrameId = requestAnimationFrame(animate);
    }
    
    // Add a delay to ensure the page is ready before starting the animation (loader effect)
    const timeoutId = setTimeout(startAnimation, 100);

    return () => {
      cancelAnimationFrame(animationFrameId);
      clearTimeout(timeoutId);
      setIsMounted(false); // Reset mount state on cleanup
    };
  }, []); // Run animation loop only once

  return (
    <div className="fixed inset-0 w-full h-full -z-10 overflow-hidden bg-background">
      {shapes.map(shape => (
        <div key={shape.id} style={shape.style} />
      ))}
    </div>
  );
}
