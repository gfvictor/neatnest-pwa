import type { NextConfig } from 'next'
import { version } from './package.json'

const nextConfig: NextConfig = {
  output: 'export',
  images: { unoptimized: true },
  env: {
    NEXT_PUBLIC_VERSION: version,
    NEXT_PUBLIC_BUILD: process.env.COMMIT_REF ?? version,
  },
  allowedDevOrigins: (process.env.ALLOWED_DEV_ORIGINS ?? '').split(','),
}

export default nextConfig
