import neostandard from 'neostandard'

export default [
  ...neostandard({
    ignores: [
      'node_modules/**',
      'public/**',
      'source/**',
      'tests/backstop_data/**'
    ]
  })
]
