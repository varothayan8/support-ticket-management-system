import { defineConfig } from 'cypress';

export default defineConfig({
  projectId: 'qq542q',
  video: true,
  e2e: {
    baseUrl: 'http://localhost:5173',
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});