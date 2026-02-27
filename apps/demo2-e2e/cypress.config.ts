import { nxE2EPreset } from '@nx/cypress/plugins/cypress-preset';
import { defineConfig } from 'cypress';
export default defineConfig({
  e2e: {
    ...nxE2EPreset(__filename, {
      cypressDir: 'src',
      bundler: 'vite',
      webServerCommands: {
        default: 'npx nx run demo2:dev',
        production: 'npx nx run demo2:preview',
      },
      ciWebServerCommand: 'npx nx run demo2:preview',
      ciBaseUrl: 'http://localhost:9011',
    }),
    baseUrl: 'http://localhost:9011',
  },
});
