const expoPreset = require('jest-expo/jest-preset');
const expoTransform = expoPreset.transform['\\.[jt]sx?$'];
const [babelJest, babelOptions] = Array.isArray(expoTransform) ? expoTransform : [expoTransform, {}];
const nodeTransform = [
  babelJest,
  {
    ...babelOptions,
    plugins: [...(babelOptions.plugins ?? []), require.resolve('./jest.msw-import-meta.cjs')],
  },
];

module.exports = {
  preset: 'jest-expo',
  testEnvironmentOptions: { customExportConditions: ['node', 'node-addons'] },
  setupFilesAfterEnv: ['<rootDir>/jest.polyfills.cjs', '<rootDir>/jest.setup.ts'],
  testMatch: ['<rootDir>/src/**/*.test.{ts,tsx}', '<rootDir>/scripts/**/*.test.cjs'],
  moduleNameMapper: {
    '^@styles$': '<rootDir>/src/test/style-mock.cjs',
    '^@/(.*)$': '<rootDir>/src/$1',
    '\\.css$': '<rootDir>/src/test/style-mock.cjs',
  },
  transform: { '\\.[jt]sx?$': nodeTransform, '\\.mjs$': nodeTransform },
  transformIgnorePatterns: expoPreset.transformIgnorePatterns.map((pattern) =>
    pattern.replace(
      'standard-navigation',
      'standard-navigation|@rn-primitives|sonner-native|msw|@msw|@open-draft|until-async|rettime|cookie'
    )
  ),
  testTimeout: 30000,
};
