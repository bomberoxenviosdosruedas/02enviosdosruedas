import eslintConfigNext from 'eslint-config-next';

const config = [
  {
    ignores: [
      // Agentes IA y tooling local
      '.agent/**',
      '.agents/**',
      '.claude/**',
      '.cortex/**',
      '.gemini/**',
      '.hermes/**',
      '.impeccable/**',
      '.omc/**',
      '.opencode/**',
      '.qwen/**',
      // Builds y caches
      '.next/**',
      '.vercel/**',
      '.vitest/**',
      'generated/**',
      'graphify-out/**',
      'src/graphify-out/**',
      'node_modules/**',
      'coverage/**',
      'test-results/**',
      'tsconfig.tsbuildinfo',
      // Artefactos de diseño, prototipado y scratch (no son código del producto)
      '.design-sync/**',
      '.scratch/**',
      '.stitch/**',
      'design-system/**',
      'exports/**',
      'prompts/**',
      'replicacion/**',
      'replicas/**',
      'scratch/**',
      'scrapes/**',
      'source/**',
      'state/**',
      // Docs: se validan por markdown, no por el linter de React
      'docs/**',
    ],
  },
  ...eslintConfigNext,
];

export default config;
