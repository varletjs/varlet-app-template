import { createWebHashHistory } from 'vue-router'
import { handleHotUpdate, resolver } from 'vue-router/auto-resolver'
import { experimental_createRouter } from 'vue-router/experimental'
import { setupDesktopChannel } from './desktopChannel'

const router = experimental_createRouter({
  history: createWebHashHistory(),
  resolver,
})

if (import.meta.hot) {
  handleHotUpdate(router)
}

router.isReady().then(() => {
  setupDesktopChannel(router)
})

export default router

declare module 'vue-router' {
  interface TypesConfig {
    Router: typeof router
  }
}
