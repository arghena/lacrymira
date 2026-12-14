import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
    experimental: {
        // turbopackDetectGlobalVirtualStore: true,
        agentUpgrade: false,
    },
    cacheComponents: true,
    partialPrefetching: true,
    reactCompiler: true,
    turbopack: {
        rules: {
            '*.css': {
                loaders: ['@tailwindcss/turbopack'],
                // https://github.com/tailwindlabs/tailwindcss/pull/20660
            },
        },
    },
    agentRules: false,
    poweredByHeader: false,
}

export default nextConfig
