import { describe, expect, it, vi } from 'vitest'
import { createMemoryHistory } from 'vue-router'
import { resolver } from 'vue-router/auto-resolver'
import { experimental_createRouter } from 'vue-router/experimental'

vi.unmock('vue-router')

function createTestRouter() {
  return experimental_createRouter({ history: createMemoryHistory(), resolver })
}

describe('routes', () => {
  it.each([
    ['/home', '/(default)/home'],
    ['/topic', '/(default)/topic'],
    ['/message', '/(default)/message'],
    ['/profile', '/(default)/profile'],
    ['/home/detail', '/(default)/home/detail'],
    ['/home/sign-in/forgot-password', '/(default)/home/sign-in/forgot-password'],
    ['/profile/settings', '/(default)/profile/settings'],
    ['/stacks/detail', '/(default)/stacks/detail'],
  ])('matches %s', (path, name) => {
    expect(createTestRouter().resolve(path).name).toBe(name)
  })

  it('renders the stack pages inside the page and the default layout', async () => {
    const router = createTestRouter()
    await router.push('/home/detail')
    // components are loaded after the navigation
    const files = router.currentRoute.value.matched.map((record) =>
      (record.components!.default as { __file: string }).__file.replace(/^.*\/src\//, ''),
    )
    expect(files).toEqual(['pages/(default)/_parent.vue', 'pages/(default)/home.vue', 'stacks/detail.vue'])
  })

  it('ignores case and a trailing slash', () => {
    const router = createTestRouter()
    expect(router.resolve('/HOME').name).toBe('/(default)/home')
    expect(router.resolve('/home/').name).toBe('/(default)/home')
  })

  it('does not match an unknown path', () => {
    expect(createTestRouter().resolve('/does-not-exist').matched).toHaveLength(0)
  })

  it('redirects / to /home', async () => {
    const router = createTestRouter()
    await router.push('/')
    expect(router.currentRoute.value.path).toBe('/home')
  })

  it('keeps the current query in a relative query location', async () => {
    const router = createTestRouter()
    await router.push('/home?tab=a')
    await router.push({ query: { page: ['2'] } })
    expect(router.currentRoute.value.fullPath).toBe('/home?tab=a&page=2')
  })
})
