module.exports = {
  testDir: 'tests/e2e',
  use: { baseURL: 'http://localhost:3000', screenshot: 'only-on-failure' },
  webServer: { command: 'npm start', url: 'http://localhost:3000' },
  reporter: [['list'], ['html', { open: 'never' }]],
};
