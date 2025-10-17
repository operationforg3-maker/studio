
'use client';

import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

const initialShapes = [
  { id: 1, style: {} },
  { id: 2, style: {} },
  { id: 3, style: {} },
  { id: 4, style: {} },
];

// Simplified polygon clip-paths
const polygons = [
  'polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)', // Pentagon
  'polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%)', // Trapezoid
  'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)', // Diamond
  'polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)', // 'T' shape
  'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)', // Hexagon
];

export function AnimatedShapes() {
  const [shapes, setShapes] = useState(initialShapes);
  const [isMounted, setIsMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    let animationFrameId: number;

    const animate = (time: number) => {
      setShapes(prevShapes => 
        prevShapes.map((shape, i) => {
          if (isMobile && i > 1) { // Render only 2 shapes on mobile
             return {...shape, style: {...shape.style, opacity: 0}};
          }
            
          const t = time * 0.00005; // Slower animation
          const size = 15 + Math.sin(t * 0.5 + i) * 5; // Simpler size calculation
          const newStyle: React.CSSProperties = {
            width: `${size}rem`,
            height: `${size}rem`,
            top: `${50 + Math.sin(t * (0.3 + i * 0.1)) * 40}%`,
            left: `${50 + Math.cos(t * (0.4 + i * 0.1)) * 40}%`,
            transform: `translate(-50%, -50%) rotate(${t * (10 + i * 5)}deg)`,
            clipPath: polygons[i % polygons.length],
            backgroundColor: shape.id % 2 === 0 ? 'hsla(var(--primary) / 0.5)' : 'hsla(var(--secondary) / 0.5)',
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
    
    // Delay start to allow for better initial load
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
