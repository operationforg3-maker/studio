
'use client';

import { APIProvider, Map, AdvancedMarker } from '@vis.gl/react-google-maps';
import { useEffect, useState } from 'react';
import { mapStyles } from './map-styles';

export function MapComponent() {
  const [currentTheme, setCurrentTheme] = useState('light');

  useEffect(() => {
    // Function to get computed style
    const getTheme = () => {
      const bg = getComputedStyle(document.body).getPropertyValue('--background').trim();
      // A simple heuristic to determine if dark or light.
      // HSL background is '210 20% 98%'. Lightness is 98.
      // Dark HSL is '209 39% 28%'. Lightness is 28.
      const lightness = parseFloat(bg.split(' ')[2]);
      return lightness > 50 ? 'light' : 'dark';
    };

    setCurrentTheme(getTheme());

    // Use a mutation observer to detect changes in body class (for theme switching)
    const observer = new MutationObserver(() => {
      setCurrentTheme(getTheme());
    });

    observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });

    return () => observer.disconnect();
  }, []);

  const position = { lat: 52.4082855, lng: 16.9231 }; // Plac Wolności 6, Poznań
  const mapId = currentTheme === 'dark' ? 'c23f27a6a427f300' : 'c23f27a6a427f300';
  const styles = currentTheme === 'dark' ? mapStyles.dark : mapStyles.light;

  if (!process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY) {
    return <div>Google Maps API Key is missing.</div>;
  }
  
  return (
    <APIProvider apiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}>
      <Map
        style={{ width: '100%', height: '100%' }}
        defaultCenter={position}
        defaultZoom={16}
        gestureHandling={'greedy'}
        disableDefaultUI={true}
        mapId={mapId}
        styles={styles}
      >
        <AdvancedMarker position={position} />
      </Map>
    </APIProvider>
  );
}
