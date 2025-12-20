import { Realtime, InferRealtimeEvents } from "@upstash/realtime"
import { redis } from "./redis"
import z from "zod/v4"
//user sends a meessage
//event 2 :destroy event every one needs to disconnect from the room
const message=z.object({
    id:z.string(),
    sender:z.string(),
    text:z.string(),
    timestamp:z.number(),
    roomId:z.string(),
    token:z.string().optional(),
})
const schema = {
chat:{
    message,
    destroy:z.object({
        isDestroyed:z.literal(true)
    }),
},
}

export const realtime = new Realtime({ schema, redis })
export type RealtimeEvents = InferRealtimeEvents<typeof realtime>
export type Message=z.infer<typeof message>