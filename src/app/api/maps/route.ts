
import { NextResponse } from 'next/server';
import { SecretManagerServiceClient } from '@google-cloud/secret-manager';

const secretManagerClient = new SecretManagerServiceClient();
const projectId = 'agierczykv5-66011036-58c5f';

async function getGoogleMapsApiKey(): Promise<string> {
  try {
    const name = `projects/${projectId}/secrets/NEXT_PUBLIC_GOOGLE_MAPS_API_KEY/versions/latest`;
    const [version] = await secretManagerClient.accessSecretVersion({ name });
    const payload = version.payload?.data?.toString();
    if (!payload) {
      throw new Error('Secret payload is empty.');
    }
    return payload;
  } catch (error) {
    console.error('Error accessing secret:', error);
    throw new Error('Could not access Google Maps API Key.');
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const address = searchParams.get('address');

    if (!address) {
      return NextResponse.json({ error: 'Address parameter is missing' }, { status: 400 });
    }

    const apiKey = await getGoogleMapsApiKey();
    const geocodingUrl = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(address)}&key=${apiKey}`;

    const geocodingResponse = await fetch(geocodingUrl);
    const geocodingData = await geocodingResponse.json();

    if (geocodingData.status !== 'OK') {
      return NextResponse.json({ error: 'Geocoding API error', details: geocodingData.error_message || geocodingData.status }, { status: 500 });
    }

    return NextResponse.json(geocodingData);

  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    return NextResponse.json({ error: 'Internal Server Error', details: errorMessage }, { status: 500 });
  }
}
