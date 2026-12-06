const nextJest = require('next/jest')

// next/jest compiles the tests with the Next.js compiler (SWC) and maps CSS imports to mocks.
const createJestConfig = nextJest({ dir: './' })

module.exports = createJestConfig({
    verbose: true,
    collectCoverage: true,
    collectCoverageFrom: [
        '**/*.{js,jsx}',
        '!jest.config.js',
        '!next.config.js',
        '!pages/_*.js',
        '!**/.next/**',
        '!**/coverage/**',
        '!**/node_modules/**',
        '!**/vendor/**'
    ],
    coverageReporters: [
        'lcov',
        'cobertura'
    ],
    reporters: [
        'default',
        'jest-junit'
    ],
    testEnvironment: 'jsdom'
})
