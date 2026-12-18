import { defineConfig } from 'cypress'
import { build } from 'esbuild'

export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:10086',
    specPattern: 'e2e/**/*.spec.*',
    supportFile: false,
    chromeWebSecurity: false,
    viewportWidth: 375,
    viewportHeight: 812,
    userAgent:
      'Mozilla/5.0 (iPhone; CPU iPhone OS 13_2_3 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/13.0.3 Mobile/15E148 Safari/604.1',
    setupNodeEvents(on) {
      // cypress-vite 1.8 bundles UMD with `manualChunks: false`, which rolldown
      // rejects. The e2e specs are standalone, so esbuild is enough.
      on('file:preprocessor', async (file) => {
        await build({
          entryPoints: [file.filePath],
          outfile: file.outputPath,
          bundle: true,
          platform: 'browser',
          format: 'iife',
          target: 'es2017',
        })

        return file.outputPath
      })
    },
  },
})
