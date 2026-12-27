import { existsSync } from "node:fs"
import { resolve } from "node:path"

/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    NEXT_PUBLIC_INTRO_AUDIO_AVAILABLE: String(
      existsSync(resolve(process.cwd(), "public/audio/intro-voice.mp3"))
    ),
    NEXT_PUBLIC_FLUTE_AUDIO_AVAILABLE: String(
      existsSync(resolve(process.cwd(), "public/audio/flute-bg.mp3"))
    ),
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  devIndicators: {
    buildActivity: false,
  },
}

export default nextConfig
