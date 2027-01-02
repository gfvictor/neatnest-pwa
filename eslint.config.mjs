import codifylabConfig from 'codifylab-config'

const config = [
  ...codifylabConfig,
  {
    ignores: [
      '.next/**',
      'out/**',
      'dist/**',
      'node_modules/**',
      'test-results/**',
      'playwright-report/**',
    ],
  },
]

export default config
