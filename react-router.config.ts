import type { Config } from '@react-router/dev/config'

export default {
  ssr: false,
  prerender: ['/', '/privacy-policy', '/terms-of-use', '/contacts'],
  appDirectory: 'src/app',
} satisfies Config
