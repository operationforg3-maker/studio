
'use client';

import { useState, useEffect } from 'react';

const initialShapes = [
  { id: 1, style: {} },
  { id: 2, style: {} },
  { id: 3, style: {} },
  { id: 4, style: {} },
];

export function AnimatedShapes() {
  const [shapes, setShapes] = useState(initialShapes);

  useEffect(() => {
    let animationFrameId: number;

    const animate = (time: number) => {
      setShapes(prevShapes => {
        return prevShapes.map(shape => {
          const t = time * 0.0001;
          let newStyle: React.CSSProperties = {};

          switch (shape.id) {
            case 1: {
              const scale = 0.8 + Math.sin(t) * 0.2;
              newStyle = {
                width: '12rem',
                height: '12rem',
                top: `${Math.sin(t * 0.7) * 40 + 50}%`,
                left: `${Math.cos(t * 0.5) * 40 + 50}%`,
                transform: `translate(-50%, -50%) rotate(${t * 20}deg) scale(${scale})`,
                borderRadius: `${Math.sin(t * 1.2) * 20 + 60}% ${Math.cos(t * 1.2) * 20 + 40}% ${Math.cos(t * 0.8) * 15 + 30}% ${Math.sin(t * 0.8) * 15 + 70}% / ${Math.sin(t) * 25 + 60}% ${Math.cos(t) * 25 + 30}% ${Math.cos(t * 1.5) * 20 + 70}% ${Math.sin(t * 1.5) * 20 + 40}%`,
                backgroundColor: 'hsla(var(--primary) / 0.15)',
              };
              break;
            }
            case 2: {
              const scale = 1.2 - Math.sin(t) * 0.2;
              newStyle = {
                width: '16rem',
                height: '16rem',
                top: `${Math.sin(t * 0.5 + 2) * 50 + 40}%`,
                left: `${Math.cos(t * 0.7 + 2) * 60 - 20}%`,
                transform: `translate(-50%, -50%) rotate(${-t * 25}deg) scale(${scale})`,
                borderRadius: `${Math.sin(t * 0.9) * 20 + 50}% ${Math.cos(t * 0.9) * 20 + 50}% ${Math.cos(t * 1.3) * 25 + 70}% ${Math.sin(t * 1.3) * 25 + 30}% / ${Math.sin(t * 1.1) * 15 + 30}% ${Math.cos(t * 1.1) * 15 + 70}% ${Math.cos(t * 0.7) * 30 + 70}% ${Math.sin(t * 0.7) * 30 + 30}%`,
                backgroundColor: 'hsla(var(--secondary) / 0.15)',
              };
              break;
            }
            case 3: {
              const scale = 1 + Math.cos(t * 1.1) * 0.3;
              newStyle = {
                width: '8rem',
                height: '8rem',
                top: `${Math.cos(t * 0.6) * 60 + 20}%`,
                left: `${Math.sin(t * 0.9) * 45 + 55}%`,
                transform: `translate(-50%, -50%) rotate(${t * 35}deg) scale(${scale})`,
                borderRadius: `${Math.sin(t * 1.5) * 30 + 70}% ${Math.cos(t * 1.5) * 30 + 30}% ${Math.cos(t * 1.1) * 25 + 50}% ${Math.sin(t * 1.1) * 25 + 50}% / ${Math.sin(t * 0.8) * 20 + 40}% ${Math.cos(t * 0.8) * 20 + 60}% ${Math.cos(t * 1.2) * 35 + 65}% ${Math.sin(t * 1.2) * 35 + 35}%`,
                backgroundColor: 'hsla(var(--accent) / 0.1)',
              };
              break;
            }
            case 4: {
              const scale = 1.1 - Math.cos(t * 1.1) * 0.3;
               newStyle = {
                width: '14rem',
                height: '14rem',
                top: `${Math.cos(t * 0.8 + 1) * 55 + 50}%`,
                left: `${Math.sin(t * 0.6 + 1) * 55 + 50}%`,
                transform: `translate(-50%, -50%) rotate(${-t * 15}deg) scale(${scale})`,
                borderRadius: `${Math.sin(t * 1.3) * 25 + 45}% ${Math.cos(t * 1.3) * 25 + 55}% ${Math.cos(t * 0.9) * 30 + 70}% ${Math.sin(t * 0.9) * 30 + 30}% / ${Math.sin(t * 1.2) * 20 + 60}% ${Math.cos(t * 1.2) * 20 + 40}% ${Math.cos(t * 1.4) * 28 + 38}% ${Math.sin(t * 1.4) * 28 + 62}%`,
                backgroundColor: 'hsla(var(--primary) / 0.1)',
              };
              break;
            }
          }
          
          return {
            ...shape,
            style: {
                ...shape.style,
                ...newStyle,
                position: 'absolute',
                transition: 'all 1s linear',
            }
          };
        });
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full -z-10 overflow-hidden">
      {shapes.map(shape => (
        <div key={shape.id} style={shape.style} />
      ))}
    </div>
  );
}
