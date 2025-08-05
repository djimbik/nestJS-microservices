/* eslint-disable */
import { readFileSync } from 'fs';
import { join } from 'path';


// Reading the SWC compilation config for the spec files
const swcJestConfig = JSON.parse(
  readFileSync(`${__dirname}/.spec.swcrc`, 'utf-8')
);

// Disable .swcrc look-up by SWC core because we're passing in swcJestConfig ourselves
swcJestConfig.swcrc = false;

export default {
  displayName: 'user-auth',
  preset: '../../../jest.preset.js',
  testEnvironment: 'node',
  rootDir: '.',
  globals: {
    'ts-jest': {
      tsconfig: join(__dirname, 'tsconfig.spec.json'),
    },
  },
  moduleFileExtensions: ['ts', 'js', 'json'],
  transform: {
    '^.+\\.[tj]s$': ['@swc/jest', swcJestConfig],
  },
  testMatch: ['**/__tests__/**/*.spec.ts', '**/*.spec.ts'],
  coverageDirectory: 'test-output/jest/coverage',
  haste: {
    enableSymlinks: false,
  },
};
