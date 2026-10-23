module.exports = {
  preset: 'jest-expo',
  testMatch: ['<rootDir>/__tests__/**/*.test.ts'],
  moduleNameMapper: { '^@/(.*)$': '<rootDir>/src/$1' },
  testPathIgnorePatterns: ['/node_modules/', '/.local-setup/'],
  collectCoverageFrom: ['src/utils/**/*.ts', 'src/services/places.service.ts'],
};
