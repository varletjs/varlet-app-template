import { config } from '@vue/test-utils'
import { vi } from 'vitest'
import { RouterLink, RouterView } from 'vue-router/experimental'

config.global.mocks = {
  $t: (key: string) => key,
}

config.global.components = { RouterLink, RouterView }

// Node 22+ defines an empty localStorage global that hides the jsdom one
if (!globalThis.localStorage?.getItem) {
  const store = new Map<string, string>()
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => store.set(key, String(value)),
      removeItem: (key: string) => store.delete(key),
      clear: () => store.clear(),
      key: (index: number) => [...store.keys()][index] ?? null,
      get length() {
        return store.size
      },
    },
  })
}

vi.mock('vue-router', () => ({
  useRouter: () => ({
    router: {
      back: () => {},
      push: () => {},
      replace: () => {},
    },
  }),

  useRoute: () => ({
    query: {},
  }),
}))
