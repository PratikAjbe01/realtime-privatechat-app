import { treaty } from '@elysiajs/eden'
import type { App } from '@/app/api/[[...slugs]]/route'

// CLIENT SIDE → use URL, not App value
export const client = treaty<typeof App>('http://localhost:3000').api
