
'use client';

import { useState, useEffect, useCallback } from 'react';
import { cn } from '@/lib/utils';

const polygons = [
  'polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)', // Pentagon
  'polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%)', // Trapezoid
  'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)', // Diamond
  'polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)', // 'T' shape
  'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)', // Hexagon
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

const createRandomShape = (id: number): Shape => {
  return {
    id,
    style: {},
    animationParams: {
      clipPath: polygons[Math.floor(Math.random() * polygons.length)],
      color: colors[Math.floor(Math.random() * colors.length)],
      baseSize: 10 + Math.random() * 10,
      speedX: 0.1 + Math.random() * 0.4,
      speedY: 0.1 + Math.random() * 0.4,
      phaseX: Math.random() * 2 * Math.PI,
      phaseY: Math.random() * 2 * Math.PI,
      rotationSpeed: 5 + Math.random() * 15,
    },
  };
};


export function AnimatedShapes() {
  const [shapes, setShapes] = useState<Shape[]>([]);
  const [isMounted, setIsMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const randomizeShapes = useCallback(() => {
    const newShapes = Array.from({ length: 4 }, (_, i) => createRandomShape(i + 1));
    setShapes(newShapes);
  }, []);

  useEffect(() => {
    randomizeShapes();
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);

    document.addEventListener('click', randomizeShapes);
    
    return () => {
      window.removeEventListener('resize', checkMobile);
      document.removeEventListener('click', randomizeShapes);
    };
  }, [randomizeShapes]);

  useEffect(() => {
    let animationFrameId: number;

    const animate = (time: number) => {
      setShapes(prevShapes => 
        prevShapes.map((shape) => {
            if (isMobile && shape.id > 2) {
                return {...shape, style: {...shape.style, opacity: 0}};
            }

            const t = time * 0.0001;
            const { baseSize, speedX, speedY, phaseX, phaseY, clipPath, color, rotationSpeed } = shape.animationParams;
            
            const size = baseSize + Math.sin(t * 0.5 + phaseY) * (baseSize * 0.5); // Varies size more
            
            const newStyle: React.CSSProperties = {
                width: `${size}rem`,
                height: `${size}rem`,
                top: `${50 + Math.sin(t * speedY + phaseY) * 45}%`,
                left: `${50 + Math.cos(t * speedX + phaseX) * 45}%`,
                transform: `translate(-50%, -50%) rotate(${t * rotationSpeed}deg)`,
                clipPath: clipPath,
                backgroundColor: color,
            };
          
            return {
                ...shape,
                style: {
                    ...newStyle,
                    position: 'absolute',
                    transition: 'all 4s linear, opacity 1s ease-in-out',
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
    
    const timeoutId = setTimeout(startAnimation, 100);

    return () => {
      cancelAnimationFrame(animationFrameId);
      clearTimeout(timeoutId);
    };
  }, [isMounted, isMobile]);

  return (
    <div className="fixed inset-0 w-full h-full -z-10 overflow-hidden bg-background">
      {shapes.map(shape => (
        <div key={shape.id} style={shape.style} />
      ))}
    </div>
  );
}
