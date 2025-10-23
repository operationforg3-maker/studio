
'use client';

import { APIProvider, Map, AdvancedMarker } from '@vis.gl/react-google-maps';
import { useEffect, useState } from 'react';
import { mapStyles } from './map-styles';

interface GeocodeResult {
  lat: number;
  lng: number;
}

// This is a simplified version of the Geocoding API response
interface GeocodingResponse {
  results: {
    geometry: {
      location: {
        lat: number;
        lng: number;
      };
    };
  }[];
  status: 'OK' | 'ZERO_RESULTS' | 'OVER_QUERY_LIMIT' | 'REQUEST_DENIED' | 'INVALID_REQUEST' | 'UNKNOWN_ERROR';
}

async function geocodeAddress(address: string): Promise<GeocodeResult | null> {
  try {
    const response = await fetch(`/api/maps?address=${encodeURIComponent(address)}`);
    const data: GeocodingResponse = await response.json();

    if (data.status === 'OK' && data.results.length > 0) {
      return data.results[0].geometry.location;
    } else {
      console.error('Geocoding failed:', data.status);
      return null;
    }
  } catch (error) {
    console.error('Error fetching geocode data:', error);
    return null;
  }
}

export function MapComponent() {
  const [position, setPosition] = useState<GeocodeResult | null>(null);
  const [currentTheme, setCurrentTheme] = useState<'light' | 'dark'>('light');
  const [apiKey, setApiKey] = useState<string | null>(null);

  useEffect(() => {
    // Theme detection logic remains the same
    const getTheme = () => (document.documentElement.classList.contains('dark') ? 'dark' : 'light');
    setCurrentTheme(getTheme());
    const observer = new MutationObserver(() => setCurrentTheme(getTheme()));
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    // Fetch the geocoded address and the API key
    const loadMapData = async () => {
      // Geocode the address using our API route
      const geocodedPosition = await geocodeAddress('Plac Wolności 6, Poznań');
      setPosition(geocodedPosition);

      // We still need the API key for the provider, but we get it from the env
      // This will now be correctly populated by the next.config.ts on the server and client
      setApiKey(process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || null);
    };

    loadMapData();

    return () => observer.disconnect();
  }, []);

  const mapId = 'c23f27a6a427f300';
  const styles = mapStyles[currentTheme];

  if (!apiKey) {
    return <div className="flex items-center justify-center h-full bg-muted text-muted-foreground">Wczytywanie mapy...</div>;
  }

  if (!position) {
    return <div className="flex items-center justify-center h-full bg-muted text-muted-foreground">Nie można załadować lokalizacji.</div>;
  }

  return (
    <APIProvider apiKey={apiKey}>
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
