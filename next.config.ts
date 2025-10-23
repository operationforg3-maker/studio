
import type { NextConfig } from 'next';
import { SecretManagerServiceClient } from '@google-cloud/secret-manager';

// Instantiate the client
const secretManagerClient = new SecretManagerServiceClient();

// The name of the project to get secrets from.
const projectId = 'agierczykv5-66011036-58c5f';

// Define the secrets to fetch
const secretsToFetch = [
  'EMAIL_PASS',
  'NEXT_PUBLIC_GOOGLE_MAPS_API_KEY',
];

// Helper function to access a secret
async function accessSecret(secretName: string): Promise<string> {
  try {
    const name = `projects/${projectId}/secrets/${secretName}/versions/latest`;
    const [version] = await secretManagerClient.accessSecretVersion({ name });
    const payload = version.payload?.data?.toString();
    if (!payload) {
      console.warn(`Secret ${secretName} has no payload. Ensure it is set in Google Secret Manager.`);
      return '';
    }
    return payload;
  } catch (error) {
    console.error(`Error accessing secret ${secretName}. Please ensure the secret exists and the app has correct permissions.`);
    // Return an empty string so the build doesn't fail.
    return '';
  }
}

// Main async function to build and export the config
async function buildNextConfig(): Promise<NextConfig> {
  const env: { [key: string]: string } = {};

  // For production, fetch secrets from Secret Manager
  if (process.env.NODE_ENV === 'production') {
      const fetchedSecrets = await Promise.all(
        secretsToFetch.map(async (secretName) => {
          const secretValue = await accessSecret(secretName);
          return { key: secretName, value: secretValue };
        })
      );

      for (const secret of fetchedSecrets) {
        if (secret.value) {
          env[secret.key] = secret.value;
        }
      }
  } else {
    // For development, Next.js automatically loads from .env.
    // We just need to ensure the variable is passed through if it exists.
    if(process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY) {
        env['NEXT_PUBLIC_GOOGLE_MAPS_API_KEY'] = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
    }
  }

  const nextConfig: NextConfig = {
    typescript: {
      ignoreBuildErrors: true,
    },
    eslint: {
      ignoreDuringBuilds: true,
    },
    images: {
      remotePatterns: [
        {
          protocol: 'https',
          hostname: 'placehold.co',
          port: '',
          pathname: '/**',
        },
        {
          protocol: 'https',
          hostname: 'images.unsplash.com',
          port: '',
          pathname: '/**',
        },
        {
          protocol: 'https',
          hostname: 'picsum.photos',
          port: '',
          pathname: '/**',
        },
        {
          protocol: 'https',
          hostname: 'firebasestorage.googleapis.com',
          port: '',
          pathname: '/**',
        }
      ],
    },
    // Add the fetched secrets to the environment
    env,
  };

  return nextConfig;
}

export default buildNextConfig;
