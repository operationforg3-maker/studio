
'use client';

import { APIProvider, Map, AdvancedMarker } from '@vis.gl/react-google-maps';
import { useEffect, useState } from 'react';
import { mapStyles } from './map-styles';

export function MapComponent() {
  const [currentTheme, setCurrentTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const getTheme = () => {
      return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    };

    setCurrentTheme(getTheme());

    const observer = new MutationObserver(() => {
      setCurrentTheme(getTheme());
    });

    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    return () => observer.disconnect();
  }, []);

  const position = { lat: 52.4076611, lng: 16.9267539 }; // Plac Wolności 6, Poznań
  const mapId = 'c23f27a6a427f300';
  const styles = mapStyles[currentTheme];

  if (!process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY) {
    return <div className="flex items-center justify-center h-full bg-muted text-muted-foreground">Klucz API Google Maps jest brakujący.</div>;
  }
  
  return (
    <APIProvider apiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}>
      <Map
        mapId={mapId}
        style={{ width: '100%', height: '100%' }}
        defaultCenter={position}
        defaultZoom={16}
        gestureHandling={'greedy'}
        disableDefaultUI={true}
        styles={styles}
      >
        <AdvancedMarker position={position} />
      </Map>
    </APIProvider>
  );
}
