const nextJest = require('next/jest')

const createJestConfig = nextJest({
  dir: './',
})

const customJestConfig = {
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  testEnvironment: 'jsdom',
  testMatch: [
    '**/__tests__/**/*.test.{js,jsx,ts,tsx}',
    '**/?(*.)+(spec|test).{js,jsx,ts,tsx}'
  ],
  testPathIgnorePatterns: [
    '<rootDir>/.next/',
    '<rootDir>/node_modules/',
    '<rootDir>/src/__tests__/utils/'
  ],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
  collectCoverage: true,
  coverageDirectory: 'coverage',
  coverageReporters: ['text', 'lcov', 'html'],
  collectCoverageFrom: [
    'src/**/*.{js,jsx,ts,tsx}',
    '!src/**/*.d.ts',
    '!src/**/*.stories.{js,jsx,ts,tsx}',
    '!src/__tests__/**',
    '!src/__mocks__/**',
    '!src/app/layout.tsx',
    '!src/app/page.tsx',
    '!src/app/**/loading.tsx',
    '!src/components/GoogleAnalytics.tsx',
    '!src/components/PerformanceMonitor.tsx',
    '!src/components/WebVitals.tsx',
    '!src/lib/analytics.ts',
    '!src/lib/web-vitals.ts',
    '!src/**/*.styles.ts',
    '!src/**/index.ts',
  ],
  reporters: [
    'default',
    [
      'jest-html-reporters',
      {
        publicPath: './test-report',
        filename: 'report.html',
        openReport: false,
        pageTitle: 'Localiza Store - Relatório de Testes',
        logoImgPath: undefined,
        hideIcon: false,
        expand: true,
        testCommand: 'npm test',
      },
    ],
  ],
}

module.exports = createJestConfig(customJestConfig)