import { treaty } from '@elysiajs/eden'
import type { App } from '@/app/api/[[...slugs]]/route'

// CLIENT SIDE → use URL, not App value
export const client = treaty<App>('https://realtime-privatechat-app.vercel.app/').api
