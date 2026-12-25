import type { NextConfig } from 'next';

const config: NextConfig = {
    // The UI package ships TypeScript source; Next compiles it with the app.
    transpilePackages: ['@starter/ui'],
};

export default config;
