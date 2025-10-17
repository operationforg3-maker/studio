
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
    let totalSize = 100;

    const animate = (time: number) => {
      setShapes(prevShapes => {
        let sizes = prevShapes.map(s => Math.random() * 50);
        const currentTotal = sizes.reduce((acc, size) => acc + size, 0);
        const scaleFactor = totalSize / currentTotal;
        sizes = sizes.map(size => size * scaleFactor);

        return prevShapes.map((shape, i) => {
          const t = time * 0.0001;
          let newStyle: React.CSSProperties = {};
          const size = sizes[i] * 4;

          switch (shape.id) {
            case 1: {
              const scale = 0.8 + Math.sin(t * 1.2 + i) * 0.4;
              newStyle = {
                width: `${size}rem`,
                height: `${size}rem`,
                top: `${Math.sin(t * 0.7) * 60 + 50}%`,
                left: `${Math.cos(t * 0.5) * 60 + 50}%`,
                transform: `translate(-50%, -50%) rotate(${t * 20}deg) scale(${scale})`,
                borderRadius: `${Math.sin(t * 1.2) * 20 + 60}% ${Math.cos(t * 1.2) * 20 + 40}% ${Math.cos(t * 0.8) * 15 + 30}% ${Math.sin(t * 0.8) * 15 + 70}% / ${Math.sin(t) * 25 + 60}% ${Math.cos(t) * 25 + 30}% ${Math.cos(t * 1.5) * 20 + 70}% ${Math.sin(t * 1.5) * 20 + 40}%`,
                backgroundColor: 'hsla(var(--primary) / 0.7)',
              };
              break;
            }
            case 2: {
              const scale = 1.2 - Math.sin(t * 1.1 + i) * 0.5;
              newStyle = {
                width: `${size}rem`,
                height: `${size}rem`,
                top: `${Math.sin(t * 0.5 + 2) * 70 + 30}%`,
                left: `${Math.cos(t * 0.7 + 2) * 70 - 20}%`,
                transform: `translate(-50%, -50%) rotate(${-t * 25}deg) scale(${scale})`,
                borderRadius: `${Math.sin(t * 0.9) * 30 + 50}% ${Math.cos(t * 0.9) * 30 + 50}% ${Math.cos(t * 1.3) * 25 + 70}% ${Math.sin(t * 1.3) * 25 + 30}% / ${Math.sin(t * 1.1) * 15 + 30}% ${Math.cos(t * 1.1) * 15 + 70}% ${Math.cos(t * 0.7) * 30 + 70}% ${Math.sin(t * 0.7) * 30 + 30}%`,
                backgroundColor: 'hsla(var(--secondary) / 0.7)',
              };
              break;
            }
            case 3: {
              const scale = 1 + Math.cos(t * 1.3 + i) * 0.6;
              newStyle = {
                width: `${size}rem`,
                height: `${size}rem`,
                top: `${Math.cos(t * 0.6) * 70 + 10}%`,
                left: `${Math.sin(t * 0.9) * 65 + 45}%`,
                transform: `translate(-50%, -50%) rotate(${t * 35}deg) scale(${scale})`,
                borderRadius: `${Math.sin(t * 1.5) * 40 + 60}% ${Math.cos(t * 1.5) * 40 + 40}% ${Math.cos(t * 1.1) * 35 + 50}% ${Math.sin(t * 1.1) * 35 + 50}% / ${Math.sin(t * 0.8) * 30 + 40}% ${Math.cos(t * 0.8) * 30 + 60}% ${Math.cos(t * 1.2) * 35 + 65}% ${Math.sin(t * 1.2) * 35 + 35}%`,
                backgroundColor: 'hsla(var(--accent) / 0.5)',
              };
              break;
            }
            case 4: {
              const scale = 1.1 - Math.cos(t * 1.4 + i) * 0.5;
               newStyle = {
                width: `${size}rem`,
                height: `${size}rem`,
                top: `${Math.cos(t * 0.8 + 1) * 65 + 40}%`,
                left: `${Math.sin(t * 0.6 + 1) * 65 + 60}%`,
                transform: `translate(-50%, -50%) rotate(${-t * 15}deg) scale(${scale})`,
                borderRadius: `${Math.sin(t * 1.3) * 35 + 45}% ${Math.cos(t * 1.3) * 35 + 55}% ${Math.cos(t * 0.9) * 30 + 70}% ${Math.sin(t * 0.9) * 30 + 30}% / ${Math.sin(t * 1.2) * 20 + 60}% ${Math.cos(t * 1.2) * 20 + 40}% ${Math.cos(t * 1.4) * 28 + 38}% ${Math.sin(t * 1.4) * 28 + 62}%`,
                backgroundColor: 'hsla(var(--primary) / 0.5)',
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
                transition: 'all 2s linear',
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
