import { Elysia, t } from 'elysia'

const rooms=new Elysia({prefix:"/rooms"}).post("/create",()=>{
    console.log("CREATE A NEW ROOM!")
})
const app = new Elysia({ prefix: '/api' }).use(rooms)
    .get('/', 'Hello Nextjs')
    .post('/', ({ body }) => body, {
        body: t.Object({
            name: t.String()
        })
    })
export const App=typeof app
export const GET = app.fetch 
export const POST = app.fetch 