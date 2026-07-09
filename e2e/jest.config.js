module.exports = {
  maxWorkers: 1,
  testTimeout: 120000,
  testEnvironment: './environment',
  reporters: ['detox/runners/jest/reporter'],
  globalSetup: 'detox/runners/jest/globalSetup',
  globalTeardown: 'detox/runners/jest/globalTeardown',
  verbose: true,
};