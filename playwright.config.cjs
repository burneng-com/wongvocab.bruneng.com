module.exports = {
  testDir: './e2e',
  timeout: 30000,
  use: {
    baseURL: 'https://fe09b95d.wongvocab.pages.dev',
    headless: true,
  },
  projects: [
    { name: 'chromium', use: { browserName: 'chromium' } }
  ],
};
